import {
  Camera,
  Color,
  EventTouch,
  Input,
  Material,
  MeshRenderer,
  Node,
  Prefab,
  Vec3,
  geometry,
  input,
  instantiate,
  primitives,
  resources,
  tween,
  utils,
} from 'cc';
import { ITEM_CATALOG, getItemById } from '../assets/ItemCatalog';
import { SoundEngine } from '../audio/SoundEngine';
import { SortGameEngine, type SlotAddress } from '../gameplay/SortGameEngine';
import { SUPERMARKET_ZONES } from '../meta/SaveStore';
import { PlatformBridge } from '../platform/PlatformBridge';
import type { ShelfData } from '../types/GameTypes';

interface ShelfNodeEntry {
  shelfId: string;
  root: Node;
  itemsHolder: Node;
  lockNode?: Node;
}

interface FrontItemEntry {
  node: Node;
  shelfId: string;
  slotIndex: number;
}

interface DragContext {
  from: SlotAddress;
  node: Node;
  originWorld: Vec3;
  target: SlotAddress | null;
}

const SHELF_W = 2.08;
const SHELF_H = 1.16;
const GAP_X = 0.16;
const GAP_Y = 0.18;
const SLOT_X = [-0.62, 0, 0.62];

export class Supermarket3DView {
  private readonly boardRoot = new Node('BoardRoot');
  private readonly lobbyRoot = new Node('LobbyRoot');
  private readonly fxRoot = new Node('FxRoot');
  private readonly highlightRing: Node;

  private readonly prefabCache = new Map<string, Prefab>();
  private readonly shelfMap = new Map<string, ShelfNodeEntry>();
  private readonly frontItems = new Map<string, FrontItemEntry>();

  private engine: SortGameEngine | null = null;
  private drag: DragContext | null = null;
  private mode: 'lobby' | 'playing' = 'lobby';
  private lobbyTime = 0;

  private readonly ray = new geometry.Ray();
  private readonly tmpVec = new Vec3();
  private readonly boxMesh = utils.MeshUtils.createMesh(primitives.box({ width: 0.36, height: 0.48, length: 0.3 }));
  private readonly iceMesh = utils.MeshUtils.createMesh(primitives.box({ width: 0.56, height: 0.66, length: 0.5 }));
  private readonly starMesh = utils.MeshUtils.createMesh(primitives.sphere(0.08, { segments: 8 }));

  public uiBlocksTouch = false;

  constructor(
    private readonly sceneRoot: Node,
    private readonly camera: Camera,
    private readonly sound: SoundEngine,
    private readonly platform: PlatformBridge,
    private readonly onUserAction: () => void,
    private readonly onFloatingText: (worldPos: Vec3, text: string, colorHex: string) => void
  ) {
    this.sceneRoot.addChild(this.boardRoot);
    this.sceneRoot.addChild(this.lobbyRoot);
    this.sceneRoot.addChild(this.fxRoot);

    this.highlightRing = this.createHighlightRing();
    this.sceneRoot.addChild(this.highlightRing);
    this.highlightRing.active = false;

    this.bindInput();
  }

  /** 预加载 assets/resources/models 下全部真实 PBR .glb 预制体 */
  public preloadAllModels(): Promise<void> {
    return new Promise((resolve) => {
      resources.loadDir('models', Prefab, (err, assets) => {
        if (!err && assets) {
          for (const prefab of assets) {
            this.prefabCache.set(prefab.name, prefab);
          }
        }
        resolve();
      });
    });
  }

  private createHighlightRing(): Node {
    const n = new Node('HighlightRing');
    const mr = n.addComponent(MeshRenderer);
    mr.mesh = utils.MeshUtils.createMesh(primitives.cylinder(0.24, 0.24, 0.03, { radialSegments: 24 }));
    const mat = new Material();
    mat.initialize({ effectName: 'builtin-unlit' });
    mat.setProperty('mainColor', new Color(255, 213, 79, 220));
    mr.setMaterial(mat, 0);
    return n;
  }

  private createSimplePBRMaterial(hex: string, metallic = 0.08, roughness = 0.32, alpha = 255): Material {
    const mat = new Material();
    mat.initialize({
      effectName: 'builtin-standard',
      states: alpha < 255 ? { blendState: { targets: [{ blend: true }] } } : undefined,
    });
    const c = new Color().fromHEX(hex);
    c.a = alpha;
    mat.setProperty('albedo', c);
    mat.setProperty('metallic', metallic);
    mat.setProperty('roughness', roughness);
    return mat;
  }

  private spawnModelNode(modelKey: string, fallbackHex: string, dimmed = false): Node {
    const prefab = this.prefabCache.get(modelKey);
    let node: Node;
    if (prefab) {
      node = instantiate(prefab);
    } else {
      node = new Node(modelKey);
      const mr = node.addComponent(MeshRenderer);
      mr.mesh = this.boxMesh;
      mr.setMaterial(this.createSimplePBRMaterial(fallbackHex), 0);
      node.setPosition(0, 0.24, 0);
    }

    if (dimmed) {
      this.applyDim(node);
    }
    return node;
  }

  private applyDim(root: Node): void {
    const renderers = root.getComponentsInChildren(MeshRenderer);
    for (const mr of renderers) {
      for (let i = 0; i < mr.materials.length; i++) {
        const inst = mr.getMaterialInstance(i);
        if (!inst) continue;
        const cur = inst.getProperty('albedo') as Color | null;
        const dimmed = cur
          ? new Color(Math.round(cur.r * 0.3), Math.round(cur.g * 0.3), Math.round(cur.b * 0.3), cur.a)
          : new Color(68, 68, 76, 255);
        inst.setProperty('albedo', dimmed);
        inst.setProperty('roughness', 0.9);
      }
    }
  }

  // ==================== 3D 大厅微缩超市 ====================

  public showLobby(unlockedZones: number[]): void {
    this.mode = 'lobby';
    this.engine = null;
    this.drag = null;
    this.highlightRing.active = false;
    this.boardRoot.active = false;
    this.lobbyRoot.active = true;
    this.lobbyRoot.removeAllChildren();

    const floor = new Node('LobbyFloor');
    const fmr = floor.addComponent(MeshRenderer);
    fmr.mesh = utils.MeshUtils.createMesh(primitives.cylinder(3.4, 3.6, 0.28, 32));
    fmr.setMaterial(this.createSimplePBRMaterial('#FFF3E0', 0.02, 0.65), 0);
    floor.setPosition(0, -0.18, 0);
    this.lobbyRoot.addChild(floor);

    const coords: Array<[number, number]> = [
      [-1.3, -1.0],
      [1.3, -1.0],
      [-1.3, 1.0],
      [1.3, 1.0],
    ];
    const unlockedSet = new Set(unlockedZones);

    SUPERMARKET_ZONES.forEach((zone, idx) => {
      const [px, pz] = coords[idx];
      const unlocked = unlockedSet.has(zone.index);
      const stall = new Node(`Zone_${zone.id}`);
      stall.setPosition(px, 0, pz);

      const tile = new Node('Tile');
      const tmr = tile.addComponent(MeshRenderer);
      tmr.mesh = utils.MeshUtils.createMesh(primitives.box({ width: 2.0, height: 0.14, length: 1.45 }));
      tmr.setMaterial(this.createSimplePBRMaterial(unlocked ? zone.accentColor : '#D7DFE6', 0.04, 0.6), 0);
      tile.setPosition(0, 0.06, 0);
      stall.addChild(tile);

      const awning = new Node('Awning');
      const amr = awning.addComponent(MeshRenderer);
      amr.mesh = utils.MeshUtils.createMesh(primitives.box({ width: 1.85, height: 0.16, length: 0.72 }));
      amr.setMaterial(this.createSimplePBRMaterial(unlocked ? zone.themeColor : '#90A4AE', 0.08, 0.35), 0);
      awning.setPosition(0, 1.24, -0.2);
      stall.addChild(awning);

      const shelf = this.spawnModelNode('shelf_cabinet', '#E5BC90', !unlocked);
      shelf.setScale(0.76, 0.76, 0.76);
      shelf.setPosition(0, 0.62, -0.25);
      stall.addChild(shelf);

      if (unlocked) {
        const samples = ITEM_CATALOG.filter((i) => i.unlockZone === zone.index).slice(0, 3);
        samples.forEach((item, sIdx) => {
          const itemNode = this.spawnModelNode(item.id, item.primaryColor, false);
          itemNode.setScale(0.76, 0.76, 0.76);
          itemNode.setPosition((sIdx - 1) * 0.48, 0.25, -0.1);
          stall.addChild(itemNode);
        });
      }

      this.lobbyRoot.addChild(stall);
    });

    this.camera.node.setPosition(0, 5.4, 7.6);
    this.camera.node.lookAt(new Vec3(0, 0.35, 0));
  }

  // ==================== 局内 3D 货架视口 ====================

  public bindEngine(engine: SortGameEngine): void {
    this.mode = 'playing';
    this.engine = engine;
    this.drag = null;
    this.highlightRing.active = false;
    this.lobbyRoot.active = false;
    this.boardRoot.active = true;
    this.rebuildBoard();
    this.fitCamera();
  }

  public fitCamera(): void {
    if (!this.engine) return;
    const rows = this.engine.config.rows + (this.engine.hasTempTray ? 1 : 0);
    const cols = this.engine.config.cols;
    const totalW = cols * (SHELF_W + GAP_X);
    const totalH = rows * (SHELF_H + GAP_Y);
    const dist = Math.max(totalH * 1.95, totalW * 1.55, 8.2);
    const centerY = this.engine.hasTempTray ? -0.35 : 0.15;
    this.camera.node.setPosition(0, centerY + 0.35, dist);
    this.camera.node.lookAt(new Vec3(0, centerY, 0));
  }

  public rebuildBoard(): void {
    if (!this.engine) return;
    this.boardRoot.removeAllChildren();
    this.shelfMap.clear();
    this.frontItems.clear();

    for (const shelf of this.engine.shelves) {
      const entry = this.createShelfNode(shelf);
      this.shelfMap.set(shelf.id, entry);
      this.boardRoot.addChild(entry.root);
    }
    this.syncItems(false);
  }

  private createShelfNode(shelf: ShelfData): ShelfNodeEntry {
    const rows = this.engine!.config.rows;
    const cols = this.engine!.config.cols;
    const x = shelf.isTempTray ? 0 : (shelf.col - (cols - 1) / 2) * (SHELF_W + GAP_X);
    const y = shelf.isTempTray
      ? -((rows / 2) * (SHELF_H + GAP_Y) + 0.48)
      : ((rows - 1) / 2 - shelf.row) * (SHELF_H + GAP_Y) + 0.15;

    const root = new Node(shelf.id);
    root.setPosition(x, y, 0);

    const cabinet = this.spawnModelNode(
      'shelf_cabinet',
      shelf.isTempTray ? '#26C6DA' : shelf.isConveyor ? '#455A64' : '#E5BC90',
      false
    );
    root.addChild(cabinet);

    const itemsHolder = new Node('ItemsHolder');
    root.addChild(itemsHolder);

    const entry: ShelfNodeEntry = { shelfId: shelf.id, root, itemsHolder };

    if (shelf.isLocked) {
      const lock = new Node('LockChain');
      const lmr = lock.addComponent(MeshRenderer);
      lmr.mesh = utils.MeshUtils.createMesh(primitives.box({ width: SHELF_W * 0.88, height: 0.1, length: 0.08 }));
      lmr.setMaterial(this.createSimplePBRMaterial('#455A64', 0.8, 0.25), 0);
      lock.setPosition(0, 0, 0.48);
      lock.setRotationFromEuler(0, 0, 22);
      root.addChild(lock);
      entry.lockNode = lock;
    }

    return entry;
  }

  public syncItems(animateAdvance = false, advancedShelfId?: string): void {
    if (!this.engine) return;
    this.frontItems.clear();

    for (const shelf of this.engine.shelves) {
      let entry = this.shelfMap.get(shelf.id);
      if (!entry) {
        entry = this.createShelfNode(shelf);
        this.shelfMap.set(shelf.id, entry);
        this.boardRoot.addChild(entry.root);
        this.fitCamera();
      }

      if (entry.lockNode) {
        entry.lockNode.active = Boolean(shelf.isLocked);
      }

      entry.itemsHolder.removeAllChildren();
      const visibleLayers = Math.min(shelf.layers.length, 3);

      for (let l = visibleLayers - 1; l >= 0; l--) {
        const isFront = l === 0;
        const zPos = isFront ? 0.2 : l === 1 ? -0.24 : -0.44;
        const scale = isFront ? 1.0 : l === 1 ? 0.84 : 0.72;

        for (let s = 0; s < 3; s++) {
          const slot = shelf.layers[l][s];
          if (!slot.itemId) continue;

          const def = getItemById(slot.itemId);
          const itemNode = slot.isMystery
            ? this.createMysteryNode(!isFront)
            : this.spawnModelNode(def.id, def.primaryColor, !isFront);

          const baseY = -SHELF_H / 2 + 0.12;
          itemNode.setPosition(SLOT_X[s], baseY, zPos);
          itemNode.setScale(scale, scale, scale);

          if (slot.isFrozen && isFront) {
            const ice = new Node('Ice');
            const imr = ice.addComponent(MeshRenderer);
            imr.mesh = this.iceMesh;
            imr.setMaterial(this.createSimplePBRMaterial('#81D4FA', 0.05, 0.1, 130), 0);
            ice.setPosition(0, 0.34, 0);
            itemNode.addChild(ice);
          }

          if (isFront) {
            this.frontItems.set(`${shelf.id}_${s}`, { node: itemNode, shelfId: shelf.id, slotIndex: s });
            if (animateAdvance && advancedShelfId === shelf.id) {
              itemNode.setPosition(SLOT_X[s], baseY, -0.24);
              itemNode.setScale(0.84, 0.84, 0.84);
              tween(itemNode)
                .to(0.32, { position: new Vec3(SLOT_X[s], baseY, zPos), scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
                .start();
            }
          }

          entry.itemsHolder.addChild(itemNode);
        }
      }
    }
  }

  private createMysteryNode(dimmed: boolean): Node {
    const n = new Node('MysteryBox');
    const mr = n.addComponent(MeshRenderer);
    mr.mesh = utils.MeshUtils.createMesh(primitives.box({ width: 0.44, height: 0.5, length: 0.44 }));
    mr.setMaterial(this.createSimplePBRMaterial(dimmed ? '#3B2866' : '#7C4DFF', 0.12, 0.25), 0);
    n.setPosition(0, 0.25, 0);
    return n;
  }

  public playMatchFx(shelfId: string, combo: number, points: number): void {
    const entry = this.shelfMap.get(shelfId);
    if (!entry) return;
    const pos = entry.root.worldPosition.clone();
    pos.z += 0.4;
    this.spawnBurst(pos, combo >= 3 ? 16 : 10);
    this.onFloatingText(pos, combo > 1 ? `COMBO x${combo}! +${points}` : `+${points}`, combo >= 3 ? '#FF5252' : '#FF9800');
  }

  private spawnBurst(origin: Vec3, count: number): void {
    const colors = ['#FFD54F', '#FF7043', '#66BB6A', '#42A5F5', '#EC407A'];
    for (let i = 0; i < count; i++) {
      const star = new Node('Star');
      const mr = star.addComponent(MeshRenderer);
      mr.mesh = this.starMesh;
      mr.setMaterial(this.createSimplePBRMaterial(colors[i % colors.length], 0.2, 0.2), 0);
      star.setWorldPosition(origin);
      this.fxRoot.addChild(star);

      const angle = (i / count) * Math.PI * 2;
      const dist = 0.7 + Math.random() * 0.7;
      const target = new Vec3(origin.x + Math.cos(angle) * dist, origin.y + Math.sin(angle) * dist + 0.35, origin.z + 0.5);
      tween(star)
        .to(0.48, { worldPosition: target, scale: new Vec3(0.01, 0.01, 0.01) }, { easing: 'quadOut' })
        .call(() => star.destroy())
        .start();
    }
  }

  // ==================== Cocos 原生射线拖拽 ====================

  private bindInput(): void {
    input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
    input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
    input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
    input.on(Input.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
  }

  private onTouchStart(ev: EventTouch): void {
    if (this.uiBlocksTouch || this.mode !== 'playing' || !this.engine || this.engine.paused || this.engine.finished) {
      return;
    }
    const loc = ev.getLocation();
    this.camera.screenPointToRay(loc.x, loc.y, this.ray);

    let bestEntry: FrontItemEntry | null = null;
    let bestDist = Infinity;

    for (const entry of this.frontItems.values()) {
      if (!this.engine.canPickUp(entry.shelfId, entry.slotIndex)) continue;
      const wp = entry.node.worldPosition;
      const aabb = geometry.AABB.create(wp.x, wp.y + 0.32, wp.z, 0.28, 0.36, 0.26);
      const d = geometry.intersect.rayAABB(this.ray, aabb);
      if (d > 0 && d < bestDist) {
        bestDist = d;
        bestEntry = entry;
      }
    }

    if (!bestEntry) return;
    const originWorld = bestEntry.node.worldPosition.clone();
    this.fxRoot.addChild(bestEntry.node);
    bestEntry.node.setWorldPosition(originWorld);

    this.drag = {
      from: { shelfId: bestEntry.shelfId, slotIndex: bestEntry.slotIndex },
      node: bestEntry.node,
      originWorld,
      target: null,
    };

    tween(bestEntry.node)
      .to(0.12, {
        scale: new Vec3(1.16, 1.16, 1.16),
        worldPosition: new Vec3(originWorld.x, originWorld.y + 0.15, originWorld.z + 0.45),
      }, { easing: 'backOut' })
      .start();

    this.sound.playPickup();
    this.platform.vibrateShort('light');
    this.onUserAction();
  }

  private onTouchMove(ev: EventTouch): void {
    if (!this.drag || !this.engine) return;
    const loc = ev.getLocation();
    this.camera.screenPointToRay(loc.x, loc.y, this.ray);

    // 与 Z = 0.65 拖拽平面求交
    const t = (0.65 - this.ray.o.z) / (this.ray.d.z || -1);
    if (t > 0) {
      this.tmpVec.set(this.ray.o.x + this.ray.d.x * t, this.ray.o.y + this.ray.d.y * t - 0.12, 0.65);
      this.drag.node.setWorldPosition(this.tmpVec);
    }

    const nearest = this.findNearestEmptySlot(this.drag.node.worldPosition);
    this.drag.target = nearest ? nearest.addr : null;
    if (nearest) {
      this.highlightRing.active = true;
      this.highlightRing.setWorldPosition(nearest.worldPos.x, nearest.worldPos.y + 0.02, nearest.worldPos.z);
    } else {
      this.highlightRing.active = false;
    }
  }

  private onTouchEnd(): void {
    if (!this.drag || !this.engine) return;
    const state = this.drag;
    this.drag = null;
    this.highlightRing.active = false;

    const target = state.target;
    if (
      target &&
      !(target.shelfId === state.from.shelfId && target.slotIndex === state.from.slotIndex) &&
      this.engine.canDropAt(target.shelfId, target.slotIndex)
    ) {
      const dest = this.getSlotWorldPos(target.shelfId, target.slotIndex);
      if (dest) {
        tween(state.node)
          .to(0.12, { worldPosition: dest, scale: new Vec3(1, 1, 1) }, { easing: 'quadOut' })
          .call(() => {
            state.node.destroy();
            const res = this.engine?.moveItem(state.from, target);
            if (res?.moved && !res.matched) {
              this.sound.playPlace();
              this.platform.vibrateShort('light');
              const landed = this.frontItems.get(`${target.shelfId}_${target.slotIndex}`)?.node;
              if (landed) {
                landed.setScale(1.18, 0.84, 1.18);
                tween(landed).to(0.24, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' }).start();
              }
            }
          })
          .start();
        return;
      }
    }

    this.sound.playBounce();
    tween(state.node)
      .to(0.2, { worldPosition: state.originWorld, scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
      .call(() => {
        state.node.destroy();
        this.syncItems(false);
      })
      .start();
  }

  private getSlotWorldPos(shelfId: string, slotIdx: number): Vec3 | null {
    const entry = this.shelfMap.get(shelfId);
    if (!entry) return null;
    const base = entry.root.worldPosition;
    return new Vec3(base.x + SLOT_X[slotIdx], base.y - SHELF_H / 2 + 0.12, base.z + 0.2);
  }

  private findNearestEmptySlot(pos: Vec3): { addr: SlotAddress; worldPos: Vec3 } | null {
    if (!this.engine) return null;
    let bestDist = 1.2;
    let best: { addr: SlotAddress; worldPos: Vec3 } | null = null;
    for (const s of this.engine.shelves) {
      if (s.isLocked || s.layers.length === 0) continue;
      for (let i = 0; i < 3; i++) {
        if (s.layers[0][i].itemId !== null) continue;
        const wp = this.getSlotWorldPos(s.id, i);
        if (!wp) continue;
        const d = Math.hypot(pos.x - wp.x, pos.y - wp.y);
        if (d < bestDist) {
          bestDist = d;
          best = { addr: { shelfId: s.id, slotIndex: i }, worldPos: wp };
        }
      }
    }
    return best;
  }

  public update(dt: number): void {
    if (this.mode === 'lobby') {
      this.lobbyTime += dt * 0.28;
      this.lobbyRoot.setRotationFromEuler(0, Math.sin(this.lobbyTime) * 24, 0);
      return;
    }
    if (!this.engine || this.engine.paused || this.engine.finished) return;
    this.engine.tick(dt);

    // 传送带横向循环移动
    const span = this.engine.config.cols * (SHELF_W + GAP_X);
    const half = span / 2;
    for (const s of this.engine.shelves) {
      if (!s.isConveyor) continue;
      const entry = this.shelfMap.get(s.id);
      if (!entry) continue;
      const p = entry.root.position;
      let nx = p.x + (s.conveyorDir ?? 1) * 0.42 * dt;
      if (nx > half) nx -= span;
      else if (nx < -half) nx += span;
      entry.root.setPosition(nx, p.y, p.z);
    }
  }
}
