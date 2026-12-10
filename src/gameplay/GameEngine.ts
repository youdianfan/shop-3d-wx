import type { FailReason, LevelConfig, ShelfData, SlotData } from '../types/game';

export interface SlotAddress {
  shelfId: string;
  slotIndex: number;
}

export interface MatchEvent {
  shelfId: string;
  itemId: string;
  combo: number;
  pointsEarned: number;
  coinsEarned: number;
  slotIndices: [number, number, number];
}

export interface VictoryEvent {
  levelId: number;
  stars: number;
  coins: number;
  score: number;
  maxCombo: number;
  timeRemaining: number;
}

export interface GameEngineCallbacks {
  onStateChanged: () => void;
  onMatch: (ev: MatchEvent) => void;
  onLayerAdvanced: (shelfId: string) => void;
  onIceBroken: (addrs: SlotAddress[]) => void;
  onShelfUnlocked: (shelfId: string) => void;
  onMysteryRevealed: (addrs: SlotAddress[]) => void;
  onTimerTick: (timeLeft: number, timeLimit: number, frozenLeft: number) => void;
  onComboChanged: (combo: number, comboTimeRatio: number) => void;
  onVictory: (ev: VictoryEvent) => void;
  onFail: (reason: FailReason) => void;
  onTrayAdded: (shelf: ShelfData) => void;
}

const COMBO_WINDOW_SEC = 3.0;

/**
 * 纯玩法逻辑状态机（零 DOM / Three.js 耦合，可直接复用至微信小游戏与单元测试）
 */
export class GameEngine {
  public readonly config: LevelConfig;
  public shelves: ShelfData[];
  public timeLeft: number;
  public freezeTimeLeft = 0;
  public combo = 0;
  public maxCombo = 0;
  public comboTimer = 0;
  public score = 0;
  public coinsEarned = 0;
  public matchesCleared = 0;
  public paused = false;
  public finished = false;
  public hasTempTray = false;
  public idleSeconds = 0;

  private readonly callbacks: GameEngineCallbacks;

  constructor(
    config: LevelConfig,
    shelves: ShelfData[],
    callbacks: GameEngineCallbacks
  ) {
    this.config = config;
    this.shelves = shelves;
    this.timeLeft = config.timeLimitSec;
    this.callbacks = callbacks;
  }

  public getShelf(shelfId: string): ShelfData | undefined {
    return this.shelves.find((s) => s.id === shelfId);
  }

  public canPickUp(shelfId: string, slotIndex: number): boolean {
    if (this.paused || this.finished) return false;
    const shelf = this.getShelf(shelfId);
    if (!shelf || shelf.isLocked || shelf.layers.length === 0) return false;
    const slot = shelf.layers[0][slotIndex];
    if (!slot || !slot.itemId || slot.isFrozen) return false;
    return true;
  }

  public canDropAt(shelfId: string, slotIndex: number): boolean {
    if (this.paused || this.finished) return false;
    const shelf = this.getShelf(shelfId);
    if (!shelf || shelf.isLocked || shelf.layers.length === 0) return false;
    const slot = shelf.layers[0][slotIndex];
    return Boolean(slot && slot.itemId === null);
  }

  public moveItem(from: SlotAddress, to: SlotAddress): {
    moved: boolean;
    matched: boolean;
    revealedMystery: boolean;
  } {
    if (from.shelfId === to.shelfId && from.slotIndex === to.slotIndex) {
      return { moved: false, matched: false, revealedMystery: false };
    }
    if (!this.canPickUp(from.shelfId, from.slotIndex) || !this.canDropAt(to.shelfId, to.slotIndex)) {
      return { moved: false, matched: false, revealedMystery: false };
    }

    const fromShelf = this.getShelf(from.shelfId)!;
    const toShelf = this.getShelf(to.shelfId)!;
    const sourceSlot = fromShelf.layers[0][from.slotIndex];
    const targetSlot = toShelf.layers[0][to.slotIndex];

    const wasMystery = Boolean(sourceSlot.isMystery);

    // Move item
    targetSlot.itemId = sourceSlot.itemId;
    targetSlot.isFrozen = false;
    targetSlot.isMystery = false; // 拖拽至空位后盲盒立即揭晓真身

    sourceSlot.itemId = null;
    sourceSlot.isFrozen = false;
    sourceSlot.isMystery = false;

    this.idleSeconds = 0;

    if (wasMystery) {
      this.callbacks.onMysteryRevealed([{ shelfId: to.shelfId, slotIndex: to.slotIndex }]);
    }

    // 检查原货架前排是否已全空 -> 自动补位
    this.checkAndAdvanceShelf(fromShelf);

    // 检查目标货架是否达成三消
    const matched = this.checkShelfMatch(toShelf);

    this.callbacks.onStateChanged();
    this.checkEndConditions();

    return { moved: true, matched, revealedMystery: wasMystery };
  }

  private checkShelfMatch(shelf: ShelfData): boolean {
    if (shelf.layers.length === 0) return false;
    const front = shelf.layers[0];
    const id = front[0].itemId;
    if (!id) return false;
    if (front[1].itemId !== id || front[2].itemId !== id) return false;
    // 冰冻或未揭晓盲盒不能在未解封前误消（但若相邻揭晓/拖拽后已为 false）
    if (front.some((s) => s.isFrozen || s.isMystery)) return false;

    // 触发消除
    front[0].itemId = null;
    front[1].itemId = null;
    front[2].itemId = null;

    this.combo = this.comboTimer > 0 ? this.combo + 1 : 1;
    this.comboTimer = COMBO_WINDOW_SEC;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;

    const points = 100 * this.combo;
    const coins = 5 * this.combo;
    this.score += points;
    this.coinsEarned += coins;
    this.matchesCleared += 1;

    this.callbacks.onMatch({
      shelfId: shelf.id,
      itemId: id,
      combo: this.combo,
      pointsEarned: points,
      coinsEarned: coins,
      slotIndices: [0, 1, 2],
    });
    this.callbacks.onComboChanged(this.combo, 1);

    // 解冻相邻货架上的冰冻商品 & 揭晓相邻货架的盲盒
    this.triggerNeighborEffects(shelf);

    // 检查锁链货架解锁进度
    this.checkLockedShelves();

    // 若本货架清空则后排补位
    this.checkAndAdvanceShelf(shelf);

    return true;
  }

  private triggerNeighborEffects(sourceShelf: ShelfData): void {
    const brokenIce: SlotAddress[] = [];
    const revealedMysteries: SlotAddress[] = [];

    for (const shelf of this.shelves) {
      if (shelf.isTempTray || shelf.id === sourceShelf.id || shelf.layers.length === 0) continue;
      const dist = Math.abs(shelf.row - sourceShelf.row) + Math.abs(shelf.col - sourceShelf.col);
      if (dist <= 1) {
        shelf.layers[0].forEach((slot, slotIdx) => {
          if (slot.isFrozen) {
            slot.isFrozen = false;
            brokenIce.push({ shelfId: shelf.id, slotIndex: slotIdx });
          }
          if (slot.isMystery) {
            slot.isMystery = false;
            revealedMysteries.push({ shelfId: shelf.id, slotIndex: slotIdx });
          }
        });
      }
    }

    if (brokenIce.length > 0) {
      this.callbacks.onIceBroken(brokenIce);
    }
    if (revealedMysteries.length > 0) {
      this.callbacks.onMysteryRevealed(revealedMysteries);
    }
  }

  private checkLockedShelves(): void {
    for (const shelf of this.shelves) {
      if (shelf.isLocked && shelf.unlockRequirement !== undefined) {
        shelf.unlockRequirement = Math.max(0, shelf.unlockRequirement - 1);
        if (shelf.unlockRequirement === 0) {
          shelf.isLocked = false;
          this.callbacks.onShelfUnlocked(shelf.id);
        }
      }
    }
  }

  private checkAndAdvanceShelf(shelf: ShelfData): void {
    if (shelf.layers.length <= 1) return;
    const isFrontEmpty = shelf.layers[0].every((slot) => slot.itemId === null);
    if (isFrontEmpty) {
      shelf.layers.shift();
      this.callbacks.onLayerAdvanced(shelf.id);
    }
  }

  public tick(dt: number): void {
    if (this.paused || this.finished) return;

    this.idleSeconds += dt;

    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer === 0 && this.combo > 0) {
        this.combo = 0;
        this.callbacks.onComboChanged(0, 0);
      } else if (this.combo > 0) {
        this.callbacks.onComboChanged(this.combo, this.comboTimer / COMBO_WINDOW_SEC);
      }
    }

    if (this.freezeTimeLeft > 0) {
      this.freezeTimeLeft = Math.max(0, this.freezeTimeLeft - dt);
    } else {
      this.timeLeft = Math.max(0, this.timeLeft - dt);
    }

    this.callbacks.onTimerTick(this.timeLeft, this.config.timeLimitSec, this.freezeTimeLeft);

    if (this.timeLeft <= 0) {
      this.finished = true;
      this.callbacks.onFail('timeout');
    }
  }

  public getRemainingItemCount(): number {
    let count = 0;
    for (const shelf of this.shelves) {
      for (const layer of shelf.layers) {
        for (const slot of layer) {
          if (slot.itemId !== null) count += 1;
        }
      }
    }
    return count;
  }

  public checkEndConditions(): void {
    if (this.finished) return;

    // 1. 胜利检查：所有层全部清空
    if (this.getRemainingItemCount() === 0) {
      this.finished = true;
      const timeRatio = this.timeLeft / Math.max(1, this.config.timeLimitSec);
      const stars = timeRatio >= 0.45 ? 3 : timeRatio >= 0.2 ? 2 : 1;
      const finalCoins = Math.max(20, this.coinsEarned + stars * 15);
      this.callbacks.onVictory({
        levelId: this.config.levelId,
        stars,
        coins: finalCoins,
        score: this.score,
        maxCombo: this.maxCombo,
        timeRemaining: Math.ceil(this.timeLeft),
      });
      return;
    }

    // 2. 空间死局检查：所有未锁定货架前排无任何空槽位
    const unlockedEmptySlots = this.countUnlockedEmptyFrontSlots();
    if (unlockedEmptySlots === 0) {
      this.finished = true;
      this.callbacks.onFail('deadlock');
    }
  }

  public countUnlockedEmptyFrontSlots(): number {
    let empty = 0;
    for (const shelf of this.shelves) {
      if (shelf.isLocked || shelf.layers.length === 0) continue;
      for (const slot of shelf.layers[0]) {
        if (slot.itemId === null) empty += 1;
      }
    }
    return empty;
  }

  // ==================== 道具系统 ====================

  /** 强力磁铁：自动吸走 1 组同款商品（优先清理深层/障碍） */
  public applyMagnet(): { clearedItemId: string; clearedCoords: SlotAddress[] } | null {
    if (this.finished) return null;

    // 统计各 itemId 的所有实例（优先包含冰冻/后排的商品）
    interface ItemLoc {
      shelf: ShelfData;
      layerIdx: number;
      slotIdx: number;
      slot: SlotData;
      priority: number;
    }
    const byId = new Map<string, ItemLoc[]>();

    for (const shelf of this.shelves) {
      shelf.layers.forEach((layer, layerIdx) => {
        layer.forEach((slot, slotIdx) => {
          if (!slot.itemId) return;
          let priority = 0;
          if (slot.isFrozen) priority += 5;
          if (slot.isMystery) priority += 4;
          if (shelf.isLocked) priority += 3;
          if (layerIdx > 0) priority += 2;
          const list = byId.get(slot.itemId) ?? [];
          list.push({ shelf, layerIdx, slotIdx, slot, priority });
          byId.set(slot.itemId, list);
        });
      });
    }

    let bestId: string | null = null;
    let bestScore = -1;
    for (const [id, locs] of byId.entries()) {
      if (locs.length < 3) continue;
      const top3 = [...locs].sort((a, b) => b.priority - a.priority).slice(0, 3);
      const totalPriority = top3.reduce((acc, l) => acc + l.priority, 0);
      if (totalPriority > bestScore) {
        bestScore = totalPriority;
        bestId = id;
      }
    }

    if (!bestId) return null;
    const chosen = byId
      .get(bestId)!
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 3);

    const clearedCoords: SlotAddress[] = [];
    for (const loc of chosen) {
      loc.slot.itemId = null;
      loc.slot.isFrozen = false;
      loc.slot.isMystery = false;
      clearedCoords.push({ shelfId: loc.shelf.id, slotIndex: loc.slotIdx });
    }

    this.combo = this.comboTimer > 0 ? this.combo + 1 : 1;
    this.comboTimer = COMBO_WINDOW_SEC;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    this.score += 100 * this.combo;
    this.coinsEarned += 5 * this.combo;
    this.matchesCleared += 1;
    this.idleSeconds = 0;

    this.checkLockedShelves();
    for (const shelf of this.shelves) {
      this.checkAndAdvanceShelf(shelf);
    }

    this.callbacks.onMatch({
      shelfId: chosen[0].shelf.id,
      itemId: bestId,
      combo: this.combo,
      pointsEarned: 100 * this.combo,
      coinsEarned: 5 * this.combo,
      slotIndices: [0, 1, 2],
    });
    this.callbacks.onComboChanged(this.combo, 1);
    this.callbacks.onStateChanged();
    this.checkEndConditions();

    return { clearedItemId: bestId, clearedCoords };
  }

  /** 时间冻结：倒计时暂停 30 秒 */
  public applyFreeze(): void {
    this.freezeTimeLeft = 30;
    this.idleSeconds = 0;
    this.callbacks.onTimerTick(this.timeLeft, this.config.timeLimitSec, this.freezeTimeLeft);
  }

  /** 全部打乱：重排所有未锁定前排商品，并保证无自动三消 */
  public applyShuffle(): boolean {
    const slots: SlotData[] = [];
    const items: string[] = [];

    for (const shelf of this.shelves) {
      if (shelf.isLocked || shelf.layers.length === 0) continue;
      for (const slot of shelf.layers[0]) {
        if (slot.itemId && !slot.isFrozen) {
          slots.push(slot);
          items.push(slot.itemId);
        }
      }
    }

    if (items.length < 2) return false;

    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }

    slots.forEach((slot, idx) => {
      slot.itemId = items[idx];
      slot.isMystery = false;
    });

    // 避免洗牌后某格直接 3 连
    for (const shelf of this.shelves) {
      if (shelf.isLocked || shelf.layers.length === 0) continue;
      const front = shelf.layers[0];
      if (front[0].itemId && front[0].itemId === front[1].itemId && front[1].itemId === front[2].itemId) {
        const other = slots.find((s) => s.itemId !== front[0].itemId);
        if (other && other.itemId) {
          const tmp = front[2].itemId;
          front[2].itemId = other.itemId;
          other.itemId = tmp;
        }
      }
    }

    this.idleSeconds = 0;
    this.callbacks.onStateChanged();
    return true;
  }

  /** 临时暂存台：底部解锁 1 个额外的 3 槽位收纳框（限本关） */
  public applyTempTray(): boolean {
    if (this.hasTempTray) return false;
    this.hasTempTray = true;
    const trayShelf: ShelfData = {
      id: 'shelf_temp_tray',
      row: this.config.rows,
      col: 1,
      isTempTray: true,
      layers: [[{ itemId: null }, { itemId: null }, { itemId: null }]],
    };
    this.shelves.push(trayShelf);
    this.finished = false;
    this.paused = false;
    this.idleSeconds = 0;
    this.callbacks.onTrayAdded(trayShelf);
    this.callbacks.onStateChanged();
    return true;
  }

  /** 加时复活：增加 60 秒并自动消除 1 组商品 */
  public applyRevive(): void {
    this.finished = false;
    this.paused = false;
    this.timeLeft = Math.max(this.timeLeft, 0) + 60;
    this.idleSeconds = 0;
    this.applyMagnet();
    this.callbacks.onTimerTick(this.timeLeft, this.config.timeLimitSec, this.freezeTimeLeft);
    this.callbacks.onStateChanged();
  }

  /** 调试：一键模拟死局 */
  public debugForceDeadlock(): void {
    this.finished = true;
    this.callbacks.onFail('deadlock');
  }

  /** 调试：一键通关 */
  public debugForceWin(): void {
    for (const shelf of this.shelves) {
      for (const layer of shelf.layers) {
        for (const slot of layer) {
          slot.itemId = null;
        }
      }
    }
    this.callbacks.onStateChanged();
    this.checkEndConditions();
  }
}
