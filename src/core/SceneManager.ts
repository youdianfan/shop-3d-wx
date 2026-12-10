import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { AudioManager } from '../assets/AudioManager';
import { ITEM_CATALOG } from '../assets/itemCatalog';
import { ProceduralItemFactory } from '../assets/ProceduralItemFactory';
import type { GameEngine, SlotAddress } from '../gameplay/GameEngine';
import { SUPERMARKET_ZONES } from '../meta/SaveManager';
import type { PlatformAdapter } from '../platform';
import { createOffscreen2DCanvas } from '../platform/canvasFactory';
import type { ShelfData } from '../types/game';

interface Particle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface ShelfVisual {
  shelfId: string;
  group: THREE.Group;
  baseX: number;
  baseY: number;
  lockOverlay?: THREE.Group;
}

interface DragState {
  from: SlotAddress;
  itemId: string;
  mesh: THREE.Group;
  originPos: THREE.Vector3;
  targetSlot: SlotAddress | null;
  pointerStartX: number;
  pointerStartY: number;
  movedEnough: boolean;
}

interface SelectedState {
  from: SlotAddress;
  itemId: string;
  mesh: THREE.Group;
}

export interface GuidedMoveScreen {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  itemName: string;
}

export interface SceneHooks {
  onFloatingText: (screenX: number, screenY: number, text: string, color?: string) => void;
  onToast?: (message: string) => void;
  onUserAction: () => void;
  onPostRender?: (renderer: THREE.WebGLRenderer) => void;
}

export interface SceneOptions {
  externalInput?: boolean;
  backgroundColor?: number;
  viewportWidth?: number;
  viewportHeight?: number;
  pixelRatio?: number;
}

const SHELF_W = 2.04;
const SHELF_H = 1.38;
const SHELF_D = 0.98;
const GAP_X = 0.12;
const GAP_Y = 0.12;
const SLOT_OFFSETS = [-0.62, 0, 0.62];

export class SceneManager {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly factory = new ProceduralItemFactory();

  private readonly envRoot = new THREE.Group();
  private readonly boardRoot = new THREE.Group();
  private readonly lobbyRoot = new THREE.Group();
  private readonly fxRoot = new THREE.Group();

  private readonly shelfVisuals = new Map<string, ShelfVisual>();
  private readonly frontItemMeshes = new Map<string, THREE.Group>(); // 可拖拽前排
  private readonly blockedMeshes: THREE.Object3D[] = []; // 冰冻/后排/锁链（点击时给出明确原因提示）
  private readonly emptySlotPads = new Map<string, THREE.Mesh>(); // 空位绿色+可放指示器
  private readonly particles: Particle[] = [];
  private readonly motes: THREE.Mesh[] = [];

  private readonly highlightGroup = new THREE.Group();
  private readonly hoverRing: THREE.Mesh;
  private readonly raycaster = new THREE.Raycaster();
  private readonly dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.45);
  private readonly pointerNdc = new THREE.Vector2();
  private readonly tempVec = new THREE.Vector3();

  private engine: GameEngine | null = null;
  private dragState: DragState | null = null;
  private selectedState: SelectedState | null = null;
  private hoveredKey: string | null = null;
  private mode: 'lobby' | 'playing' = 'lobby';
  private rafId = 0;
  private lastTime = performance.now();
  private lobbyAngle = 0;
  private baseCamPos = new THREE.Vector3(0, 0.2, 8.5);
  private baseCamTarget = new THREE.Vector3(0, 0.1, 0);

  // 高对比暖胡桃木 + 黄金橡木 + 深焦糖背板 + LED 暖光带材质
  private readonly oakDeckMat: THREE.MeshStandardMaterial;
  private readonly walnutFrameMat: THREE.MeshStandardMaterial;
  private readonly darkCubbyBackMat: THREE.MeshStandardMaterial;
  private readonly depthScrimMat = new THREE.MeshBasicMaterial({
    color: 0x1a0c06,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  private readonly ledStripMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
  private readonly priceRailMat: THREE.MeshStandardMaterial;
  private readonly emptyPadIdleMat: THREE.MeshBasicMaterial;
  private readonly emptyPadActiveMat: THREE.MeshBasicMaterial;

  private readonly awningRedMat = new THREE.MeshPhysicalMaterial({
    color: 0xf05a50,
    roughness: 0.34,
    clearcoat: 0.38,
  });
  private readonly awningCreamMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff8ee,
    roughness: 0.38,
    clearcoat: 0.3,
  });
  private readonly goldTrimMat = new THREE.MeshPhysicalMaterial({
    color: 0xffc107,
    metalness: 0.72,
    roughness: 0.22,
    clearcoat: 0.6,
  });
  private readonly conveyorMat = new THREE.MeshStandardMaterial({
    color: 0x2c3e50,
    roughness: 0.26,
    metalness: 0.65,
  });
  private readonly trayMat = new THREE.MeshPhysicalMaterial({
    color: 0x00acc1,
    roughness: 0.2,
    metalness: 0.16,
    clearcoat: 0.75,
  });
  private readonly chainMat = new THREE.MeshStandardMaterial({
    color: 0x37474f,
    roughness: 0.24,
    metalness: 0.88,
  });

  private readonly particleGeo = new THREE.OctahedronGeometry(0.095, 0);
  private readonly hitBoxGeo = new THREE.BoxGeometry(0.64, 0.84, 0.52);
  private readonly hitBoxMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  private readonly emptyPadGeo = new THREE.PlaneGeometry(0.46, 0.46);

  private viewportW = 375;
  private viewportH = 667;
  private readonly externalInput: boolean;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly audio: AudioManager,
    private readonly platform: PlatformAdapter,
    private readonly hooks: SceneHooks,
    options: SceneOptions = {}
  ) {
    this.externalInput = Boolean(options.externalInput);
    if (options.backgroundColor !== undefined) {
      this.scene.background = new THREE.Color(options.backgroundColor);
    }

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: options.backgroundColor === undefined,
      powerPreference: 'high-performance',
    });
    const dpr = options.pixelRatio ?? Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.9;
    if (hooks.onPostRender) {
      this.renderer.autoClear = false;
    }

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = envTex;
    this.scene.environmentIntensity = 0.48;
    pmrem.dispose();

    this.oakDeckMat = new THREE.MeshStandardMaterial({
      map: this.createWoodGrainTexture('#ECC291', '#CFA06B'),
      roughness: 0.46,
      metalness: 0.04,
    });
    this.walnutFrameMat = new THREE.MeshStandardMaterial({
      map: this.createWoodGrainTexture('#BA7C4E', '#965E35'),
      roughness: 0.44,
      metalness: 0.05,
    });
    this.darkCubbyBackMat = new THREE.MeshStandardMaterial({
      map: this.createRichCubbyBackTexture(),
      roughness: 0.72,
    });
    this.priceRailMat = new THREE.MeshStandardMaterial({
      map: this.createPriceRailTexture(),
      roughness: 0.28,
      metalness: 0.14,
    });

    this.emptyPadIdleMat = new THREE.MeshBasicMaterial({
      map: this.createEmptySlotTexture(false),
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    this.emptyPadActiveMat = new THREE.MeshBasicMaterial({
      map: this.createEmptySlotTexture(true),
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
    });

    this.hoverRing = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.3, 28),
      new THREE.MeshBasicMaterial({
        color: 0xffe066,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92,
      })
    );
    this.hoverRing.rotation.x = -Math.PI / 2;
    this.hoverRing.visible = false;

    this.camera = new THREE.PerspectiveCamera(38, 9 / 16, 0.1, 90);
    this.camera.position.set(0, 0.3, 9.5);

    this.setupLights();
    this.buildCozyStoreBackdrop();
    this.buildHighlightIndicator();

    this.scene.add(
      this.envRoot,
      this.boardRoot,
      this.lobbyRoot,
      this.fxRoot,
      this.highlightGroup,
      this.hoverRing
    );

    if (options.viewportWidth && options.viewportHeight) {
      this.resize(options.viewportWidth, options.viewportHeight);
    } else {
      this.handleResize();
    }
    if (!this.externalInput) {
      window.addEventListener('resize', this.handleResize);
      this.bindPointerEvents();
    }
    this.startLoop();
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xfff1dc, 0x4a291a, 0.78);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff5e4, 1.45);
    key.position.set(4.5, 9.0, 10.0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 28;
    const d = 7;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0008;
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xc4dcff, 0.52);
    rim.position.set(-6, 3.5, 5.5);
    this.scene.add(rim);
  }

  private buildCozyStoreBackdrop(): void {
    const moteGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xffe8a3,
      transparent: true,
      opacity: 0.45,
    });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(moteGeo, moteMat);
      m.position.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 9,
        -2.2 - Math.random() * 2.5
      );
      m.userData.phase = Math.random() * Math.PI * 2;
      m.userData.baseY = m.position.y;
      this.envRoot.add(m);
      this.motes.push(m);
    }
  }

  private buildHighlightIndicator(): void {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.2, 0.31, 28),
      new THREE.MeshBasicMaterial({
        color: 0x69f0ae,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.96,
      })
    );
    ring.rotation.x = -Math.PI / 2;

    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.24, 4),
      new THREE.MeshBasicMaterial({ color: 0x69f0ae })
    );
    arrow.rotation.x = Math.PI;
    arrow.position.y = 0.72;
    arrow.name = 'drop_arrow';

    this.highlightGroup.add(ring, arrow);
    this.highlightGroup.visible = false;
  }

  /** 绘制正朝镜头的「绿色虚线 + 可放空位」立牌贴图（彻底一眼分清前排空位与暗色后排！） */
  private createEmptySlotTexture(active: boolean): THREE.CanvasTexture {
    const c = createOffscreen2DCanvas(192, 192);
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, 192, 192);

    const cx = 96;
    const cy = 96;
    const r = 68;

    ctx.fillStyle = active ? 'rgba(0, 230, 118, 0.36)' : 'rgba(105, 240, 174, 0.18)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = active ? '#69F0AE' : '#A5F8CE';
    ctx.lineWidth = active ? 9 : 7;
    ctx.setLineDash([18, 12]);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = active ? 13 : 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy);
    ctx.lineTo(cx + 26, cy);
    ctx.moveTo(cx, cy - 26);
    ctx.lineTo(cx, cy + 26);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  public resize(w: number, h: number): void {
    if (w <= 0 || h <= 0) return;
    this.viewportW = w;
    this.viewportH = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.mode === 'playing' && this.engine) {
      this.fitBoardCamera();
    } else {
      this.fitLobbyCamera();
    }
  }

  public handleResize = (): void => {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.resize(w, h);
  };

  // ==================== 3D 精品超市大厅 ====================

  public showLobby(unlockedZones: number[]): void {
    this.mode = 'lobby';
    this.engine = null;
    this.dragState = null;
    this.selectedState = null;
    this.hoveredKey = null;
    this.highlightGroup.visible = false;
    this.hoverRing.visible = false;
    this.boardRoot.visible = false;
    this.lobbyRoot.visible = true;
    this.canvas.style.cursor = 'default';

    this.clearGroup(this.lobbyRoot);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(3.75, 3.95, 0.34, 40),
      this.oakDeckMat
    );
    base.position.y = -0.22;
    base.receiveShadow = true;
    this.lobbyRoot.add(base);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(3.78, 0.06, 12, 48),
      this.goldTrimMat
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.05;
    this.lobbyRoot.add(rim);

    const centerPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 1.85, 16),
      this.walnutFrameMat
    );
    centerPillar.position.y = 0.85;
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0xffe082 })
    );
    lantern.position.y = 1.82;
    this.lobbyRoot.add(centerPillar, lantern);

    const positions: Array<[number, number]> = [
      [-1.4, -1.1],
      [1.4, -1.1],
      [-1.4, 1.1],
      [1.4, 1.1],
    ];
    const unlockedSet = new Set(unlockedZones);

    SUPERMARKET_ZONES.forEach((zone, idx) => {
      const [px, pz] = positions[idx];
      const unlocked = unlockedSet.has(zone.index);
      const stall = new THREE.Group();
      stall.position.set(px, 0, pz);

      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(2.25, 0.14, 1.6),
        new THREE.MeshStandardMaterial({
          color: unlocked ? zone.accentColor : 0xb0a398,
          roughness: 0.55,
        })
      );
      tile.position.y = 0.04;
      tile.receiveShadow = true;
      stall.add(tile);

      const stand = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 1.05, 0.62),
        unlocked ? this.walnutFrameMat : new THREE.MeshStandardMaterial({ color: 0x8d837a, roughness: 0.8 })
      );
      stand.position.set(0, 0.62, -0.32);
      stand.castShadow = true;
      stand.receiveShadow = true;
      stall.add(stand);

      for (let s = 0; s < 5; s++) {
        const stripe = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.14, 0.86),
          unlocked
            ? s % 2 === 0
              ? new THREE.MeshPhysicalMaterial({ color: zone.themeColor, roughness: 0.3, clearcoat: 0.4 })
              : this.awningCreamMat
            : new THREE.MeshStandardMaterial({ color: 0x7a746e, roughness: 0.8 })
        );
        stripe.position.set((s - 2) * 0.39, 1.32, -0.18);
        stripe.rotation.x = 0.22;
        stripe.castShadow = true;
        stall.add(stripe);
      }

      if (unlocked) {
        const zoneItems = ITEM_CATALOG.filter((i) => i.unlockZone === zone.index).slice(0, 3);
        zoneItems.forEach((item, iIdx) => {
          const mesh = this.factory.createItemMesh(item.id, false);
          mesh.scale.setScalar(0.95);
          mesh.position.set((iIdx - 1) * 0.54, 0.58, -0.04);
          stall.add(mesh);
        });
      }

      this.lobbyRoot.add(stall);
    });

    this.fitLobbyCamera();
  }

  private fitLobbyCamera(): void {
    const aspect = Math.max(0.45, this.camera.aspect);
    const dist = aspect < 0.75 ? 9.8 : 7.8;
    this.baseCamPos.set(0, 4.9, dist);
    this.baseCamTarget.set(0, 0.2, 0);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseCamTarget);
  }

  // ==================== 局内 3D 超市大货柜 ====================

  public bindEngine(engine: GameEngine): void {
    this.mode = 'playing';
    this.engine = engine;
    this.dragState = null;
    this.selectedState = null;
    this.hoveredKey = null;
    this.highlightGroup.visible = false;
    this.hoverRing.visible = false;
    this.lobbyRoot.visible = false;
    this.boardRoot.visible = true;

    this.rebuildBoard();
    this.fitBoardCamera();
  }

  public fitBoardCamera(): void {
    if (!this.engine) return;
    const rows = this.engine.config.rows + (this.engine.hasTempTray ? 1 : 0);
    const cols = this.engine.config.cols;

    const totalW = cols * (SHELF_W + GAP_X) + 0.4;
    const totalH = rows * (SHELF_H + GAP_Y) + 1.1;

    const vFovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const aspect = Math.max(0.42, this.camera.aspect);

    // 竖屏下让加长后的 4~5 层货架上下饱满撑满屏幕约 78% 高度、95% 宽度
    const distForH = (totalH / 0.78) / (2 * Math.tan(vFovRad / 2));
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
    const distForW = (totalW / 0.95) / (2 * Math.tan(hFovRad / 2));

    const dist = Math.max(distForH, distForW, 5.4);
    const centerY = this.engine.hasTempTray ? -0.2 : 0.18;

    this.baseCamPos.set(0, centerY + 0.14, dist);
    this.baseCamTarget.set(0, centerY, 0);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseCamTarget);
  }

  public rebuildBoard(): void {
    if (!this.engine) return;
    this.clearGroup(this.boardRoot);
    this.shelfVisuals.clear();
    this.frontItemMeshes.clear();
    this.emptySlotPads.clear();

    const rows = this.engine.config.rows;
    const cols = this.engine.config.cols;

    const gridW = cols * SHELF_W + (cols - 1) * GAP_X;
    const gridH = rows * SHELF_H + (rows - 1) * GAP_Y;
    const cabinetCenterY = 0.15;
    const topY = cabinetCenterY + gridH / 2;
    const botY = cabinetCenterY - gridH / 2;

    const cabinetBack = new THREE.Mesh(
      new THREE.BoxGeometry(gridW + 0.46, gridH + 0.44, 0.22),
      this.walnutFrameMat
    );
    cabinetBack.position.set(0, cabinetCenterY, -0.64);
    cabinetBack.receiveShadow = true;
    this.boardRoot.add(cabinetBack);

    const pillarGeo = new THREE.BoxGeometry(0.22, gridH + 0.56, SHELF_D + 0.14);
    const leftPillar = new THREE.Mesh(pillarGeo, this.walnutFrameMat);
    leftPillar.position.set(-gridW / 2 - 0.14, cabinetCenterY, -0.02);
    const rightPillar = new THREE.Mesh(pillarGeo, this.walnutFrameMat);
    rightPillar.position.set(gridW / 2 + 0.14, cabinetCenterY, -0.02);
    this.boardRoot.add(leftPillar, rightPillar);

    // 顶部经典红白条纹 3D 精品超市雨棚
    const awningGroup = new THREE.Group();
    awningGroup.position.set(0, topY + 0.34, 0.18);
    const stripeCount = Math.max(9, cols * 3 + 2);
    const stripeW = (gridW + 0.62) / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      const mat = i % 2 === 0 ? this.awningRedMat : this.awningCreamMat;
      const sx = -((stripeCount - 1) / 2) * stripeW + i * stripeW;
      const roofSlope = new THREE.Mesh(new THREE.BoxGeometry(stripeW - 0.008, 0.14, 0.96), mat);
      roofSlope.position.set(sx, 0.14, 0.02);
      roofSlope.rotation.x = 0.42;
      roofSlope.castShadow = true;
      const valanceRect = new THREE.Mesh(new THREE.BoxGeometry(stripeW - 0.008, 0.12, 0.07), mat);
      valanceRect.position.set(sx, -0.05, 0.45);
      const scallopShape = new THREE.Shape();
      scallopShape.moveTo(-stripeW * 0.48, 0);
      scallopShape.absarc(0, 0, stripeW * 0.48, Math.PI, Math.PI * 2, false);
      scallopShape.closePath();
      const scallop = new THREE.Mesh(
        new THREE.ExtrudeGeometry(scallopShape, { depth: 0.07, bevelEnabled: false }),
        mat
      );
      scallop.scale.set(1, 0.55, 1);
      scallop.position.set(sx, -0.11, 0.415);
      awningGroup.add(roofSlope, valanceRect, scallop);
    }
    const goldBar = new THREE.Mesh(
      new THREE.BoxGeometry(gridW + 0.64, 0.09, 0.14),
      this.goldTrimMat
    );
    goldBar.position.set(0, 0.36, -0.34);
    awningGroup.add(goldBar);
    this.boardRoot.add(awningGroup);

    const counterBase = new THREE.Mesh(
      new THREE.BoxGeometry(gridW + 0.58, 1.4, SHELF_D + 0.2),
      this.walnutFrameMat
    );
    counterBase.position.set(0, botY - 0.82, -0.04);
    counterBase.receiveShadow = true;
    const baseGoldTrim = new THREE.Mesh(
      new THREE.BoxGeometry(gridW + 0.6, 0.07, 0.08),
      this.goldTrimMat
    );
    baseGoldTrim.position.set(0, botY - 0.16, SHELF_D / 2 + 0.08);
    this.boardRoot.add(counterBase, baseGoldTrim);

    for (const shelf of this.engine.shelves) {
      const visual = this.createShelfVisual(shelf, rows, cols);
      this.shelfVisuals.set(shelf.id, visual);
      this.boardRoot.add(visual.group);
    }

    this.syncItemsFromEngine(false);
  }

  private createWoodGrainTexture(baseHex: string, grainHex: string): THREE.CanvasTexture {
    const canvas = createOffscreen2DCanvas(256, 128);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = grainHex;
    ctx.globalAlpha = 0.36;
    for (let y = 3; y < 128; y += 6) {
      ctx.lineWidth = 1.8 + (y % 3);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + Math.sin(y) * 3.5, 170, y - Math.cos(y) * 3.5, 256, y);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  private createRichCubbyBackTexture(): THREE.CanvasTexture {
    const canvas = createOffscreen2DCanvas(256, 256);
    const ctx = canvas.getContext('2d')!;
    // 柔和暖焦糖肉桂木背板（温馨不压抑，同时保持高对比度让彩色商品清晰跳脱）
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#B57F58');
    grad.addColorStop(0.32, '#8F5B3C');
    grad.addColorStop(0.76, '#71432A');
    grad.addColorStop(1, '#58311D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(60, 28, 12, 0.16)';
    ctx.lineWidth = 3;
    for (let x = 42; x < 256; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createPriceRailTexture(): THREE.CanvasTexture {
    const canvas = createOffscreen2DCanvas(512, 52);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#B71C1C';
    ctx.fillRect(0, 0, 512, 52);
    ctx.fillStyle = '#FF8A65';
    ctx.fillRect(0, 0, 512, 5);
    const tags = ['¥3.9', '爆款', '¥6.5'];
    tags.forEach((txt, idx) => {
      const tx = 54 + idx * 172;
      ctx.fillStyle = idx === 1 ? '#FFD54F' : '#FFFDF5';
      ctx.fillRect(tx, 8, 80, 36);
      ctx.fillStyle = idx === 1 ? '#B71C1C' : '#3E2723';
      ctx.font = '900 22px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, tx + 40, 27);
    });
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createShelfVisual(shelf: ShelfData, rows: number, cols: number): ShelfVisual {
    const group = new THREE.Group();
    const x = shelf.isTempTray
      ? 0
      : (shelf.col - (cols - 1) / 2) * (SHELF_W + GAP_X);
    const y = shelf.isTempTray
      ? -((rows / 2) * (SHELF_H + GAP_Y) + 0.56)
      : ((rows - 1) / 2 - shelf.row) * (SHELF_H + GAP_Y) + 0.15;

    group.position.set(x, y, 0);

    const baseMat = shelf.isTempTray
      ? this.trayMat
      : shelf.isConveyor
        ? this.conveyorMat
        : this.oakDeckMat;

    const floor = new THREE.Mesh(new THREE.BoxGeometry(SHELF_W, 0.12, SHELF_D), baseMat);
    floor.position.set(0, -SHELF_H / 2 + 0.06, 0);
    floor.receiveShadow = true;
    group.add(floor);

    if (!shelf.isTempTray) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(SHELF_W - 0.04, 0.075, 0.04), this.priceRailMat);
      rail.position.set(0, -SHELF_H / 2 + 0.06, SHELF_D / 2 + 0.015);
      group.add(rail);

      const back = new THREE.Mesh(
        new THREE.BoxGeometry(SHELF_W - 0.06, SHELF_H - 0.08, 0.05),
        this.darkCubbyBackMat
      );
      back.position.set(0, 0, -SHELF_D / 2 + 0.04);
      back.receiveShadow = true;
      group.add(back);

      // 前排与后排之间的柔和暗影分隔纱幕，一眼分清前后排层次！
      const scrim = new THREE.Mesh(
        new THREE.PlaneGeometry(SHELF_W - 0.16, SHELF_H - 0.2),
        this.depthScrimMat
      );
      scrim.position.set(0, 0.02, -0.05);
      group.add(scrim);

      const sideGeo = new THREE.BoxGeometry(0.09, SHELF_H, SHELF_D);
      const leftWall = new THREE.Mesh(sideGeo, this.walnutFrameMat);
      leftWall.position.set(-SHELF_W / 2 + 0.045, 0, 0);
      const rightWall = new THREE.Mesh(sideGeo, this.walnutFrameMat);
      rightWall.position.set(SHELF_W / 2 - 0.045, 0, 0);
      const topBoard = new THREE.Mesh(new THREE.BoxGeometry(SHELF_W, 0.085, SHELF_D), this.walnutFrameMat);
      topBoard.position.set(0, SHELF_H / 2 - 0.042, 0);

      const led = new THREE.Mesh(new THREE.BoxGeometry(SHELF_W - 0.24, 0.028, 0.08), this.ledStripMat);
      led.position.set(0, SHELF_H / 2 - 0.092, 0.34);
      group.add(leftWall, rightWall, topBoard, led);
    }

    const visual: ShelfVisual = {
      shelfId: shelf.id,
      group,
      baseX: x,
      baseY: y,
    };

    if (shelf.isLocked) {
      const lockOverlay = this.createLockOverlay(shelf.unlockRequirement ?? 2);
      group.add(lockOverlay);
      visual.lockOverlay = lockOverlay;
    }

    return visual;
  }

  private createLockOverlay(count: number): THREE.Group {
    const overlay = new THREE.Group();
    overlay.position.set(0, 0, 0.5);

    const barGeo = new THREE.BoxGeometry(SHELF_W * 0.94, 0.095, 0.07);
    const bar1 = new THREE.Mesh(barGeo, this.chainMat);
    bar1.rotation.z = 0.42;
    const bar2 = new THREE.Mesh(barGeo, this.chainMat);
    bar2.rotation.z = -0.42;
    overlay.add(bar1, bar2);

    const badgeTex = this.createLockBadgeTexture(count);
    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.62),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badge.position.z = 0.06;
    badge.name = 'lock_badge';
    overlay.add(badge);

    // 隐形点击面板：点击铁链货架时反馈解锁提示
    const blocker = new THREE.Mesh(new THREE.PlaneGeometry(SHELF_W, SHELF_H), this.hitBoxMat);
    blocker.position.z = 0.08;
    blocker.userData.blockedReason = 'locked';
    overlay.add(blocker);

    return overlay;
  }

  private createLockBadgeTexture(count: number): THREE.CanvasTexture {
    const canvas = createOffscreen2DCanvas(128, 128);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFD54F';
    ctx.beginPath();
    ctx.arc(64, 64, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#5D4037';
    ctx.stroke();

    ctx.fillStyle = '#3E2723';
    ctx.font = '900 48px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`🔒${count}`, 64, 66);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  public syncItemsFromEngine(animateAdvance = false, advancedShelfId?: string): void {
    if (!this.engine) return;
    this.frontItemMeshes.clear();
    this.blockedMeshes.length = 0;
    this.emptySlotPads.clear();
    this.selectedState = null;

    for (const shelf of this.engine.shelves) {
      let visual = this.shelfVisuals.get(shelf.id);
      if (!visual) {
        visual = this.createShelfVisual(shelf, this.engine.config.rows, this.engine.config.cols);
        this.shelfVisuals.set(shelf.id, visual);
        this.boardRoot.add(visual.group);
        this.fitBoardCamera();
      }

      const oldItems = visual.group.getObjectByName('items_container');
      if (oldItems) visual.group.remove(oldItems);

      if (visual.lockOverlay) {
        if (!shelf.isLocked) {
          visual.group.remove(visual.lockOverlay);
          visual.lockOverlay = undefined;
        } else {
          const badge = visual.lockOverlay.getObjectByName('lock_badge') as THREE.Mesh | undefined;
          if (badge) {
            const mat = badge.material as THREE.MeshBasicMaterial;
            mat.map?.dispose();
            mat.map = this.createLockBadgeTexture(shelf.unlockRequirement ?? 0);
            mat.needsUpdate = true;
          }
          visual.lockOverlay.userData.unlockRequirement = shelf.unlockRequirement ?? 0;
          this.blockedMeshes.push(visual.lockOverlay);
        }
      }

      const itemsContainer = new THREE.Group();
      itemsContainer.name = 'items_container';
      visual.group.add(itemsContainer);

      // 1. 先给未锁定货架的前排「空槽位」放置正朝镜头的发光绿色「+」空位环！
      if (!shelf.isLocked && shelf.layers.length > 0) {
        for (let s = 0; s < 3; s++) {
          if (shelf.layers[0][s].itemId === null) {
            const pad = new THREE.Mesh(this.emptyPadGeo, this.emptyPadIdleMat);
            pad.position.set(SLOT_OFFSETS[s], -SHELF_H / 2 + 0.44, 0.32);
            pad.userData.emptyShelfId = shelf.id;
            pad.userData.emptySlotIndex = s;
            itemsContainer.add(pad);
            this.emptySlotPads.set(`${shelf.id}_${s}`, pad);
          }
        }
      }

      // 2. 渲染前后排商品
      const visibleLayers = Math.min(shelf.layers.length, 3);
      for (let l = visibleLayers - 1; l >= 0; l--) {
        const layer = shelf.layers[l];
        const isFront = l === 0;
        const zPos = isFront ? 0.26 : l === 1 ? -0.3 : -0.48;
        const scale = isFront ? 1.0 : l === 1 ? 0.78 : 0.66;

        for (let s = 0; s < 3; s++) {
          const slot = layer[s];
          if (!slot.itemId) continue;

          const mesh = slot.isMystery
            ? this.factory.createMysteryMesh(!isFront)
            : this.factory.createItemMesh(slot.itemId, !isFront);

          const baseY = -SHELF_H / 2 + 0.125;
          mesh.position.set(SLOT_OFFSETS[s], baseY, zPos);
          mesh.scale.multiplyScalar(scale);

          if (slot.isFrozen && isFront) {
            mesh.add(this.factory.createIceOverlay());
          }

          if (isFront && !shelf.isLocked) {
            const hitBox = new THREE.Mesh(this.hitBoxGeo, this.hitBoxMat);
            hitBox.position.y = 0.36;
            mesh.add(hitBox);

            mesh.userData.shelfId = shelf.id;
            mesh.userData.slotIndex = s;
            mesh.userData.itemId = slot.itemId;
            mesh.userData.baseY = baseY;
            mesh.userData.baseScale = mesh.scale.x;

            if (slot.isFrozen) {
              mesh.userData.blockedReason = 'frozen';
              this.blockedMeshes.push(mesh);
            } else {
              this.frontItemMeshes.set(`${shelf.id}_${s}`, mesh);
            }

            if (animateAdvance && advancedShelfId === shelf.id) {
              const targetScale = mesh.scale.x;
              mesh.position.z = -0.3;
              mesh.scale.setScalar(targetScale * 0.78);
              gsap.to(mesh.position, { z: zPos, duration: 0.36, ease: 'back.out(1.7)' });
              gsap.to(mesh.scale, {
                x: targetScale,
                y: targetScale,
                z: targetScale,
                duration: 0.36,
                ease: 'back.out(1.7)',
              });
            }
          } else if (!isFront && !shelf.isLocked && shelf.layers[0][s].itemId === null) {
            // 暴露在空槽位背后的后排商品：如果玩家误点，温柔提示“需清空本格前排才会滑出”
            const hitBox = new THREE.Mesh(this.hitBoxGeo, this.hitBoxMat);
            hitBox.position.y = 0.36;
            mesh.add(hitBox);
            mesh.userData.blockedReason = 'backRow';
            this.blockedMeshes.push(mesh);
          }

          itemsContainer.add(mesh);
        }
      }
    }

    this.setEmptyPadsActive(false);
  }

  /** 当玩家抓起/选中某个商品时，所有绿色「+」空位亮起，方便一眼知道能放到哪里 */
  private setEmptyPadsActive(active: boolean): void {
    const mat = active ? this.emptyPadActiveMat : this.emptyPadIdleMat;
    for (const pad of this.emptySlotPads.values()) {
      pad.material = mat;
    }
  }

  /** 智能寻找一步“最直观可凑齐三消或二连”的推荐操作，供新手指引手势 & 提示按钮使用 */
  public getSuggestedMoveScreen(): GuidedMoveScreen | null {
    if (!this.engine || this.engine.finished) return null;

    // 统计每个未锁定货架前排已有的商品与空位
    const unlocked = this.engine.shelves.filter((s) => !s.isLocked && s.layers.length > 0);
    const emptySlots: Array<{ shelf: ShelfData; slotIdx: number }> = [];
    const movableByItem = new Map<string, Array<{ shelf: ShelfData; slotIdx: number }>>();

    for (const shelf of unlocked) {
      shelf.layers[0].forEach((slot, idx) => {
        if (slot.itemId === null) {
          emptySlots.push({ shelf, slotIdx: idx });
        } else if (!slot.isFrozen && !slot.isMystery) {
          const list = movableByItem.get(slot.itemId) ?? [];
          list.push({ shelf, slotIdx: idx });
          movableByItem.set(slot.itemId, list);
        }
      });
    }

    if (emptySlots.length === 0) return null;

    // 优先级 1：找一个已经摆了 2 个同款商品且有 1 个空位的货架 -> 一步直接三消！
    for (const shelf of unlocked) {
      const front = shelf.layers[0];
      const emptyIdx = front.findIndex((s) => s.itemId === null);
      if (emptyIdx === -1) continue;
      const counts = new Map<string, number>();
      front.forEach((s) => {
        if (s.itemId && !s.isFrozen && !s.isMystery) {
          counts.set(s.itemId, (counts.get(s.itemId) ?? 0) + 1);
        }
      });
      for (const [itemId, cnt] of counts.entries()) {
        if (cnt === 2) {
          const donors = (movableByItem.get(itemId) ?? []).filter((d) => d.shelf.id !== shelf.id);
          if (donors.length > 0) {
            return this.buildGuidedMove(donors[0].shelf.id, donors[0].slotIdx, shelf.id, emptyIdx, itemId);
          }
        }
      }
    }

    // 优先级 2：找任意一个含有同款商品 + 空位的货架 -> 凑成 2 连！
    for (const shelf of unlocked) {
      const front = shelf.layers[0];
      const emptyIdx = front.findIndex((s) => s.itemId === null);
      if (emptyIdx === -1) continue;
      for (const slot of front) {
        if (slot.itemId && !slot.isFrozen && !slot.isMystery) {
          const donors = (movableByItem.get(slot.itemId) ?? []).filter((d) => d.shelf.id !== shelf.id);
          if (donors.length > 0) {
            return this.buildGuidedMove(donors[0].shelf.id, donors[0].slotIdx, shelf.id, emptyIdx, slot.itemId);
          }
        }
      }
    }

    // 优先级 3：任意一个可拖动商品 -> 任意一个空位
    for (const [itemId, list] of movableByItem.entries()) {
      const target = emptySlots.find((e) => e.shelf.id !== list[0].shelf.id) ?? emptySlots[0];
      return this.buildGuidedMove(list[0].shelf.id, list[0].slotIdx, target.shelf.id, target.slotIdx, itemId);
    }

    return null;
  }

  private buildGuidedMove(
    fromShelfId: string,
    fromSlotIdx: number,
    toShelfId: string,
    toSlotIdx: number,
    itemId: string
  ): GuidedMoveScreen | null {
    const fromPos = this.getSlotWorldPosition(fromShelfId, fromSlotIdx);
    const toPos = this.getSlotWorldPosition(toShelfId, toSlotIdx);
    if (!fromPos || !toPos) return null;
    fromPos.y += 0.28;
    toPos.y += 0.22;
    const fromSc = this.worldToScreen(fromPos);
    const toSc = this.worldToScreen(toPos);
    const item = ITEM_CATALOG.find((i) => i.id === itemId);
    return {
      fromX: fromSc.x,
      fromY: fromSc.y,
      toX: toSc.x,
      toY: toSc.y,
      itemName: item?.name ?? '同款商品',
    };
  }

  // ==================== 消除特效 ====================

  public playMatchEffect(shelfId: string, combo: number, points: number): void {
    const visual = this.shelfVisuals.get(shelfId);
    if (!visual) return;

    const worldPos = new THREE.Vector3();
    visual.group.getWorldPosition(worldPos);
    worldPos.z += 0.42;

    this.spawnStarBurst(worldPos, combo >= 3 ? 28 : 18);
    this.spawnShockwaveRing(worldPos);
    this.punchCamera(combo >= 3 ? 0.14 : 0.08);

    const screen = this.worldToScreen(worldPos);
    const label = combo > 1 ? `🔥 COMBO x${combo}! +${points}` : `✨ +${points}`;
    const color = combo >= 4 ? '#FF3D00' : combo >= 2 ? '#FFAB00' : '#00E676';
    this.hooks.onFloatingText(screen.x, screen.y, label, color);
  }

  private spawnShockwaveRing(origin: THREE.Vector3): void {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffe066,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.32, 32), ringMat);
    ring.position.copy(origin);
    this.fxRoot.add(ring);

    gsap.to(ring.scale, { x: 4.2, y: 4.2, z: 1, duration: 0.38, ease: 'power2.out' });
    gsap.to(ringMat, {
      opacity: 0,
      duration: 0.38,
      onComplete: () => {
        this.fxRoot.remove(ring);
        ring.geometry.dispose();
        ringMat.dispose();
      },
    });
  }

  private punchCamera(strength: number): void {
    gsap.killTweensOf(this.camera.position);
    gsap.fromTo(
      this.camera.position,
      { z: this.baseCamPos.z - strength * 1.4, y: this.baseCamPos.y + strength * 0.4 },
      { z: this.baseCamPos.z, y: this.baseCamPos.y, duration: 0.28, ease: 'elastic.out(1.2, 0.5)' }
    );
  }

  public playIceBreakEffect(addrs: SlotAddress[]): void {
    for (const addr of addrs) {
      const visual = this.shelfVisuals.get(addr.shelfId);
      if (!visual) continue;
      const worldPos = new THREE.Vector3(SLOT_OFFSETS[addr.slotIndex], 0, 0.36);
      visual.group.localToWorld(worldPos);
      this.spawnStarBurst(worldPos, 14, [0xb3e5fc, 0x4fc3f7, 0xffffff]);
    }
  }

  public playShelfUnlockEffect(shelfId: string): void {
    const visual = this.shelfVisuals.get(shelfId);
    if (!visual) return;
    const worldPos = new THREE.Vector3();
    visual.group.getWorldPosition(worldPos);
    worldPos.z += 0.48;
    this.spawnStarBurst(worldPos, 22, [0xffd54f, 0xffab00, 0xffffff]);
    this.spawnShockwaveRing(worldPos);
    const screen = this.worldToScreen(worldPos);
    this.hooks.onFloatingText(screen.x, screen.y, '🔓 货架解锁!', '#FFD54F');
  }

  private spawnStarBurst(
    origin: THREE.Vector3,
    count: number,
    palette: number[] = [0xffe066, 0xff6e40, 0x69f0ae, 0x40c4ff, 0xff4081]
  ): void {
    for (let i = 0; i < count; i++) {
      const color = palette[i % palette.length];
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.55,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.copy(origin);
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 1.9 + Math.random() * 2.8;
      this.fxRoot.add(mesh);
      this.particles.push({
        mesh,
        vel: new THREE.Vector3(
          Math.cos(angle) * speed,
          Math.sin(angle) * speed + 1.4,
          (Math.random() - 0.15) * 2.2
        ),
        rotVel: new THREE.Vector3(Math.random() * 9, Math.random() * 9, Math.random() * 9),
        life: 0,
        maxLife: 0.58 + Math.random() * 0.25,
      });
    }
  }

  private worldToScreen(pos: THREE.Vector3): { x: number; y: number } {
    const projected = pos.clone().project(this.camera);
    if (this.externalInput) {
      return {
        x: (projected.x * 0.5 + 0.5) * this.viewportW,
        y: (-projected.y * 0.5 + 0.5) * this.viewportH,
      };
    }
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (projected.x * 0.5 + 0.5) * rect.width,
      y: (-projected.y * 0.5 + 0.5) * rect.height,
    };
  }

  // ==================== 丝滑拖拽 + 点选移位 + 悬停反馈 + 不可拖原因提示 ====================

  private bindPointerEvents(): void {
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerUp);
  }

  private updatePointerNdcFromXY(x: number, y: number, w: number, h: number): void {
    this.pointerNdc.x = (x / Math.max(1, w)) * 2 - 1;
    this.pointerNdc.y = -(y / Math.max(1, h)) * 2 + 1;
  }

  private updatePointerNdc(e: PointerEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    this.updatePointerNdcFromXY(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height);
  }

  public handlePointerDownXY(x: number, y: number): void {
    this.updatePointerNdcFromXY(x, y, this.viewportW, this.viewportH);
    this.beginInteractionFromNdc(x, y);
  }

  public handlePointerMoveXY(x: number, y: number): void {
    this.updatePointerNdcFromXY(x, y, this.viewportW, this.viewportH);
    if (this.dragState) {
      this.moveDragFromNdc(x, y);
    }
  }

  public handlePointerUp(): void {
    this.onPointerUp();
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.updatePointerNdc(e);
    this.beginInteractionFromNdc(e.clientX, e.clientY);
  };

  private beginInteractionFromNdc(clientX: number, clientY: number): void {
    if (this.mode !== 'playing' || !this.engine || this.engine.paused || this.engine.finished) {
      return;
    }
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // A. 如果已选中某商品，且玩家直接点击了一个绿色「+」空槽位 -> 直接飞过去落位！
    if (this.selectedState) {
      const padHits = this.raycaster.intersectObjects(Array.from(this.emptySlotPads.values()), false);
      if (padHits.length > 0) {
        const hitPad = padHits[0].object;
        const target: SlotAddress = {
          shelfId: hitPad.userData.emptyShelfId as string,
          slotIndex: hitPad.userData.emptySlotIndex as number,
        };
        const sel = this.selectedState;
        this.selectedState = null;
        this.setEmptyPadsActive(false);
        this.flySelectedToSlot(sel, target);
        return;
      }
    }

    // B. 射线检测可拖拽的前排商品
    const frontTargets = Array.from(this.frontItemMeshes.values());
    const hits = this.raycaster.intersectObjects(frontTargets, true);
    if (hits.length > 0) {
      let obj: THREE.Object3D | null = hits[0].object;
      while (obj && obj.userData.shelfId === undefined) obj = obj.parent;
      if (obj) {
        const shelfId = obj.userData.shelfId as string;
        const slotIndex = obj.userData.slotIndex as number;
        if (this.engine.canPickUp(shelfId, slotIndex)) {
          // 如果之前点选了别的商品，先取消旧点选
          if (this.selectedState) {
            this.clearSelection();
          }

          const mesh = obj as THREE.Group;
          const worldPos = new THREE.Vector3();
          mesh.getWorldPosition(worldPos);
          const shadow = mesh.getObjectByName('contact_shadow');
          if (shadow) shadow.visible = false;

          this.fxRoot.attach(mesh);
          this.dragState = {
            from: { shelfId, slotIndex },
            itemId: (mesh.userData.itemId as string) || '',
            mesh,
            originPos: worldPos.clone(),
            targetSlot: null,
            pointerStartX: clientX,
            pointerStartY: clientY,
            movedEnough: false,
          };

          const baseS = (mesh.userData.baseScale as number) || mesh.scale.x;
          gsap.killTweensOf(mesh.scale);
          gsap.killTweensOf(mesh.position);
          gsap.to(mesh.scale, {
            x: baseS * 1.16,
            y: baseS * 1.16,
            z: baseS * 1.16,
            duration: 0.14,
            ease: 'back.out(2.2)',
          });
          gsap.to(mesh.position, { z: worldPos.z + 0.46, y: worldPos.y + 0.16, duration: 0.12 });

          this.setEmptyPadsActive(true);
          this.hoverRing.visible = false;
          this.canvas.style.cursor = 'grabbing';
          this.audio.playPickup();
          this.platform.vibrateShort('light');
          this.hooks.onUserAction();
          return;
        }
      }
    }

    // C. 如果点到了不可移动的物体（冰块 / 铁链货架 / 暗色后排）-> 抖动 + 明确文字提示原因！
    const blockedHits = this.raycaster.intersectObjects(this.blockedMeshes, true);
    if (blockedHits.length > 0) {
      let obj: THREE.Object3D | null = blockedHits[0].object;
      while (obj && !obj.userData.blockedReason) obj = obj.parent;
      if (obj) {
        const reason = obj.userData.blockedReason as string;
        this.audio.playBounceBack();
        this.platform.vibrateShort('light');
        // 轻微拒绝摇头动画
        const ox = obj.position.x;
        gsap.killTweensOf(obj.position);
        gsap
          .timeline()
          .to(obj.position, { x: ox - 0.08, duration: 0.05 })
          .to(obj.position, { x: ox + 0.08, duration: 0.06 })
          .to(obj.position, { x: ox, duration: 0.06 });

        if (reason === 'frozen') {
          this.hooks.onToast?.('❄️ 已被冰冻，暂不可拖动！消除相邻货架即可破冰');
        } else if (reason === 'locked') {
          const req = (obj.userData.unlockRequirement as number) || 1;
          this.hooks.onToast?.(`🔒 铁链锁定中！再消除 ${req} 组商品即可解锁`);
        } else if (reason === 'backRow') {
          this.hooks.onToast?.('🌑 这是暗色后排商品！清空本格前排 3 个位置后会自动滑出');
        }
        return;
      }
    }

    // 点击空白处取消选中
    if (this.selectedState) {
      this.clearSelection();
    }
  }

  private clearSelection(): void {
    if (!this.selectedState) return;
    this.selectedState = null;
    this.setEmptyPadsActive(false);
    this.syncItemsFromEngine(false);
  }

  private flySelectedToSlot(sel: SelectedState, target: SlotAddress): void {
    if (!this.engine || !this.engine.canDropAt(target.shelfId, target.slotIndex)) {
      this.syncItemsFromEngine(false);
      return;
    }
    const worldPos = new THREE.Vector3();
    sel.mesh.getWorldPosition(worldPos);
    this.fxRoot.attach(sel.mesh);
    const destPos = this.getSlotWorldPosition(target.shelfId, target.slotIndex);
    if (!destPos) {
      this.fxRoot.remove(sel.mesh);
      this.syncItemsFromEngine(false);
      return;
    }
    const midY = Math.max(worldPos.y, destPos.y) + 0.32;
    const tl = gsap.timeline({
      onComplete: () => {
        this.fxRoot.remove(sel.mesh);
        const res = this.engine?.moveItem(sel.from, target);
        if (res?.moved && !res.matched) {
          this.audio.playPlace();
          this.platform.vibrateShort('light');
        }
      },
    });
    tl.to(sel.mesh.position, {
      x: (worldPos.x + destPos.x) / 2,
      y: midY,
      z: destPos.z + 0.28,
      duration: 0.09,
      ease: 'power1.out',
    });
    tl.to(sel.mesh.position, {
      x: destPos.x,
      y: destPos.y,
      z: destPos.z,
      duration: 0.1,
      ease: 'power2.in',
    });
    this.hooks.onUserAction();
  }

  private onPointerMove = (e: PointerEvent): void => {
    if (this.mode !== 'playing' || !this.engine || this.engine.paused || this.engine.finished) {
      return;
    }
    this.updatePointerNdc(e);

    if (this.dragState) {
      this.moveDragFromNdc(e.clientX, e.clientY);
      return;
    }

    // 桌面鼠标悬停提示：经过可拖拽的前排商品时，光标变手型 + 微微浮起 + 金环高亮！
    this.updateHoverHighlight();
  };

  private updateHoverHighlight(): void {
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // 若已点选商品，悬停空位时显示指针
    if (this.selectedState) {
      const padHits = this.raycaster.intersectObjects(Array.from(this.emptySlotPads.values()), false);
      if (padHits.length > 0) {
        this.canvas.style.cursor = 'pointer';
        return;
      }
    }

    const frontTargets = Array.from(this.frontItemMeshes.values());
    const hits = this.raycaster.intersectObjects(frontTargets, true);
    let nextKey: string | null = null;
    let hoveredMesh: THREE.Group | null = null;

    if (hits.length > 0) {
      let obj: THREE.Object3D | null = hits[0].object;
      while (obj && obj.userData.shelfId === undefined) obj = obj.parent;
      if (obj) {
        nextKey = `${obj.userData.shelfId}_${obj.userData.slotIndex}`;
        hoveredMesh = obj as THREE.Group;
      }
    }

    if (nextKey !== this.hoveredKey) {
      // 还原上一个悬停商品
      if (this.hoveredKey) {
        const prev = this.frontItemMeshes.get(this.hoveredKey);
        if (prev && prev !== this.selectedState?.mesh) {
          gsap.to(prev.position, { y: (prev.userData.baseY as number) ?? prev.position.y, duration: 0.15 });
        }
      }
      this.hoveredKey = nextKey;

      if (hoveredMesh) {
        this.canvas.style.cursor = 'grab';
        const baseY = (hoveredMesh.userData.baseY as number) ?? hoveredMesh.position.y;
        gsap.to(hoveredMesh.position, { y: baseY + 0.08, duration: 0.15, ease: 'back.out(2)' });
        const wp = new THREE.Vector3();
        hoveredMesh.getWorldPosition(wp);
        this.hoverRing.position.set(wp.x, wp.y - 0.06, wp.z);
        this.hoverRing.visible = true;
      } else {
        this.hoverRing.visible = false;
        // 检查是否悬停在不可拖动的冰块/锁链/后排上
        const blockedHits = this.raycaster.intersectObjects(this.blockedMeshes, true);
        this.canvas.style.cursor = blockedHits.length > 0 ? 'not-allowed' : 'default';
      }
    }
  }

  private moveDragFromNdc(clientX: number, clientY: number): void {
    if (!this.dragState || !this.engine) return;
    if (Math.hypot(clientX - this.dragState.pointerStartX, clientY - this.dragState.pointerStartY) > 10) {
      this.dragState.movedEnough = true;
    }

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.tempVec)) {
      this.dragState.mesh.position.x = this.tempVec.x;
      this.dragState.mesh.position.y = this.tempVec.y - 0.14;
      this.dragState.mesh.position.z = 0.72;
    }

    const best = this.findNearestEmptySlot(this.dragState.mesh.position);
    this.dragState.targetSlot = best ? best.addr : null;

    if (best) {
      this.highlightGroup.visible = true;
      this.highlightGroup.position.copy(best.worldPos);
      this.highlightGroup.position.y += 0.02;
    } else {
      this.highlightGroup.visible = false;
    }
  }

  private onPointerUp = (): void => {
    if (!this.dragState || !this.engine) return;
    const state = this.dragState;
    this.dragState = null;
    this.highlightGroup.visible = false;
    this.canvas.style.cursor = 'default';

    // 如果用户只是轻点了一下（没拖动），进入「点选模式」：商品悬浮亮起，直接点任意绿色「+」空位即可飞过去！
    if (!state.movedEnough) {
      const baseS = (state.mesh.userData.baseScale as number) || 1.16;
      gsap.to(state.mesh.position, {
        x: state.originPos.x,
        y: state.originPos.y + 0.14,
        z: state.originPos.z + 0.22,
        duration: 0.16,
        ease: 'back.out(2)',
      });
      gsap.to(state.mesh.scale, { x: baseS * 1.12, y: baseS * 1.12, z: baseS * 1.12, duration: 0.16 });
      this.selectedState = { from: state.from, itemId: state.itemId, mesh: state.mesh };
      this.setEmptyPadsActive(true);
      this.hooks.onToast?.('✨ 已选中！直接点击任意发光的绿色「+」空位即可放入');
      return;
    }

    this.setEmptyPadsActive(false);

    const target = state.targetSlot;
    if (
      target &&
      !(target.shelfId === state.from.shelfId && target.slotIndex === state.from.slotIndex) &&
      this.engine.canDropAt(target.shelfId, target.slotIndex)
    ) {
      const destPos = this.getSlotWorldPosition(target.shelfId, target.slotIndex);
      if (destPos) {
        const midY = Math.max(state.mesh.position.y, destPos.y) + 0.28;
        const tl = gsap.timeline({
          onComplete: () => {
            this.fxRoot.remove(state.mesh);
            const result = this.engine?.moveItem(state.from, target);
            if (result?.moved && !result.matched) {
              this.audio.playPlace();
              this.platform.vibrateShort('light');
              const landed = this.frontItemMeshes.get(`${target.shelfId}_${target.slotIndex}`);
              if (landed) {
                const s = landed.scale.x;
                gsap.fromTo(
                  landed.scale,
                  { x: s * 1.2, y: s * 0.82, z: s * 1.2 },
                  { x: s, y: s, z: s, duration: 0.3, ease: 'elastic.out(1.2, 0.42)' }
                );
              }
            }
          },
        });
        tl.to(state.mesh.position, {
          x: (state.mesh.position.x + destPos.x) / 2,
          y: midY,
          z: destPos.z + 0.25,
          duration: 0.07,
          ease: 'power1.out',
        });
        tl.to(state.mesh.position, {
          x: destPos.x,
          y: destPos.y,
          z: destPos.z,
          duration: 0.09,
          ease: 'power2.in',
        });
        return;
      }
    }

    this.audio.playBounceBack();
    gsap.to(state.mesh.position, {
      x: state.originPos.x,
      y: state.originPos.y,
      z: state.originPos.z,
      duration: 0.22,
      ease: 'back.out(1.6)',
      onComplete: () => {
        this.fxRoot.remove(state.mesh);
        this.syncItemsFromEngine(false);
      },
    });
  };

  private getSlotWorldPosition(shelfId: string, slotIndex: number): THREE.Vector3 | null {
    const visual = this.shelfVisuals.get(shelfId);
    if (!visual) return null;
    const local = new THREE.Vector3(SLOT_OFFSETS[slotIndex], -SHELF_H / 2 + 0.125, 0.26);
    return visual.group.localToWorld(local);
  }

  private findNearestEmptySlot(
    pos: THREE.Vector3
  ): { addr: SlotAddress; worldPos: THREE.Vector3 } | null {
    if (!this.engine) return null;
    let bestDist = 1.32;
    let best: { addr: SlotAddress; worldPos: THREE.Vector3 } | null = null;

    for (const shelf of this.engine.shelves) {
      if (shelf.isLocked || shelf.layers.length === 0) continue;
      for (let s = 0; s < 3; s++) {
        if (shelf.layers[0][s].itemId !== null) continue;
        const slotPos = this.getSlotWorldPosition(shelf.id, s);
        if (!slotPos) continue;
        const dist = Math.hypot(pos.x - slotPos.x, pos.y - slotPos.y);
        if (dist < bestDist) {
          bestDist = dist;
          best = { addr: { shelfId: shelf.id, slotIndex: s }, worldPos: slotPos };
        }
      }
    }
    return best;
  }

  // ==================== 渲染循环 ====================

  private startLoop(): void {
    const tick = (now: number) => {
      this.rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;

      const tSec = now * 0.001;
      for (const m of this.motes) {
        m.position.y = (m.userData.baseY as number) + Math.sin(tSec + (m.userData.phase as number)) * 0.28;
      }

      if (this.mode === 'lobby') {
        this.lobbyAngle += dt * 0.26;
        this.lobbyRoot.rotation.y = Math.sin(this.lobbyAngle) * 0.45;
      } else if (this.engine) {
        this.engine.tick(dt);
        this.updateConveyorShelves(dt);

        // 绿色「+」空槽位轻呼吸脉冲 + 同款前排商品呼吸提示（抓起/选中时）
        const activeId = this.dragState?.itemId || this.selectedState?.itemId || null;
        const padPulse = 1 + Math.sin(now * 0.007) * (activeId ? 0.1 : 0.04);
        for (const pad of this.emptySlotPads.values()) {
          pad.scale.set(padPulse, padPulse, 1);
        }

        if (activeId) {
          const matchBob = Math.abs(Math.sin(now * 0.01)) * 0.07;
          for (const mesh of this.frontItemMeshes.values()) {
            if (mesh === this.dragState?.mesh || mesh === this.selectedState?.mesh) continue;
            if (mesh.userData.itemId === activeId) {
              mesh.position.y = ((mesh.userData.baseY as number) ?? 0) + matchBob;
            }
          }
        }

        if (this.highlightGroup.visible) {
          const pulse = 1 + Math.sin(now * 0.012) * 0.1;
          this.highlightGroup.scale.set(pulse, 1, pulse);
          const arrow = this.highlightGroup.getObjectByName('drop_arrow');
          if (arrow) arrow.position.y = 0.72 + Math.sin(now * 0.012) * 0.09;
        }
      }

      this.updateParticles(dt);
      if (this.hooks.onPostRender) {
        this.renderer.clear();
        this.renderer.render(this.scene, this.camera);
        this.renderer.clearDepth();
        this.hooks.onPostRender(this.renderer);
      } else {
        this.renderer.render(this.scene, this.camera);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private updateConveyorShelves(dt: number): void {
    if (!this.engine || this.engine.paused || this.engine.finished) return;
    const cols = this.engine.config.cols;
    const span = cols * (SHELF_W + GAP_X);
    const halfSpan = span / 2;

    for (const shelf of this.engine.shelves) {
      if (!shelf.isConveyor) continue;
      const visual = this.shelfVisuals.get(shelf.id);
      if (!visual) continue;
      const dir = shelf.conveyorDir ?? 1;
      visual.group.position.x += dir * 0.42 * dt;
      if (visual.group.position.x > halfSpan) {
        visual.group.position.x -= span;
      } else if (visual.group.position.x < -halfSpan) {
        visual.group.position.x += span;
      }
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.fxRoot.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= 6.8 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      const t = 1 - p.life / p.maxLife;
      p.mesh.scale.setScalar(Math.max(0.01, t));
    }
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);
    this.renderer.dispose();
  }
}
