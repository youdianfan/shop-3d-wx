import type { FailReason, LevelConfig, ShelfData, SlotData } from '../types/GameTypes';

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
}

export interface VictoryEvent {
  levelId: number;
  stars: number;
  coins: number;
  score: number;
  maxCombo: number;
}

export interface SortEngineCallbacks {
  onStateChanged: () => void;
  onMatch: (ev: MatchEvent) => void;
  onLayerAdvanced: (shelfId: string) => void;
  onIceBroken: (addrs: SlotAddress[]) => void;
  onShelfUnlocked: (shelfId: string) => void;
  onMysteryRevealed: (addrs: SlotAddress[]) => void;
  onTimerTick: (left: number, limit: number, frozenLeft: number) => void;
  onComboChanged: (combo: number) => void;
  onVictory: (ev: VictoryEvent) => void;
  onFail: (reason: FailReason) => void;
  onTrayAdded: () => void;
}

const COMBO_WINDOW = 3.0;

export class SortGameEngine {
  public timeLeft: number;
  public freezeTimeLeft = 0;
  public combo = 0;
  public maxCombo = 0;
  public comboTimer = 0;
  public score = 0;
  public coinsEarned = 0;
  public paused = false;
  public finished = false;
  public hasTempTray = false;
  public idleSeconds = 0;

  constructor(
    public readonly config: LevelConfig,
    public shelves: ShelfData[],
    private readonly cb: SortEngineCallbacks
  ) {
    this.timeLeft = config.timeLimitSec;
  }

  public getShelf(id: string): ShelfData | undefined {
    return this.shelves.find((s) => s.id === id);
  }

  public canPickUp(shelfId: string, slotIndex: number): boolean {
    if (this.paused || this.finished) return false;
    const shelf = this.getShelf(shelfId);
    if (!shelf || shelf.isLocked || shelf.layers.length === 0) return false;
    const slot = shelf.layers[0][slotIndex];
    return Boolean(slot && slot.itemId && !slot.isFrozen);
  }

  public canDropAt(shelfId: string, slotIndex: number): boolean {
    if (this.paused || this.finished) return false;
    const shelf = this.getShelf(shelfId);
    if (!shelf || shelf.isLocked || shelf.layers.length === 0) return false;
    return shelf.layers[0][slotIndex]?.itemId === null;
  }

  public moveItem(from: SlotAddress, to: SlotAddress): { moved: boolean; matched: boolean } {
    if (from.shelfId === to.shelfId && from.slotIndex === to.slotIndex) {
      return { moved: false, matched: false };
    }
    if (!this.canPickUp(from.shelfId, from.slotIndex) || !this.canDropAt(to.shelfId, to.slotIndex)) {
      return { moved: false, matched: false };
    }
    const fShelf = this.getShelf(from.shelfId)!;
    const tShelf = this.getShelf(to.shelfId)!;
    const src = fShelf.layers[0][from.slotIndex];
    const dst = tShelf.layers[0][to.slotIndex];

    const wasMystery = Boolean(src.isMystery);
    dst.itemId = src.itemId;
    dst.isFrozen = false;
    dst.isMystery = false;
    src.itemId = null;
    src.isFrozen = false;
    src.isMystery = false;
    this.idleSeconds = 0;

    if (wasMystery) this.cb.onMysteryRevealed([to]);
    this.advanceShelfIfEmpty(fShelf);
    const matched = this.checkShelfMatch(tShelf);
    this.cb.onStateChanged();
    this.checkEnd();
    return { moved: true, matched };
  }

  private checkShelfMatch(shelf: ShelfData): boolean {
    if (shelf.layers.length === 0) return false;
    const front = shelf.layers[0];
    const id = front[0].itemId;
    if (!id || front[1].itemId !== id || front[2].itemId !== id) return false;
    if (front.some((s) => s.isFrozen || s.isMystery)) return false;

    front[0].itemId = null;
    front[1].itemId = null;
    front[2].itemId = null;

    this.combo = this.comboTimer > 0 ? this.combo + 1 : 1;
    this.comboTimer = COMBO_WINDOW;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    const pts = 100 * this.combo;
    const coins = 5 * this.combo;
    this.score += pts;
    this.coinsEarned += coins;

    this.cb.onMatch({ shelfId: shelf.id, itemId: id, combo: this.combo, pointsEarned: pts, coinsEarned: coins });
    this.cb.onComboChanged(this.combo);

    this.triggerNeighborEffects(shelf);
    this.tickLockedShelves();
    this.advanceShelfIfEmpty(shelf);
    return true;
  }

  private triggerNeighborEffects(src: ShelfData): void {
    const ice: SlotAddress[] = [];
    const myst: SlotAddress[] = [];
    for (const s of this.shelves) {
      if (s.isTempTray || s.id === src.id || s.layers.length === 0) continue;
      if (Math.abs(s.row - src.row) + Math.abs(s.col - src.col) <= 1) {
        s.layers[0].forEach((slot, idx) => {
          if (slot.isFrozen) {
            slot.isFrozen = false;
            ice.push({ shelfId: s.id, slotIndex: idx });
          }
          if (slot.isMystery) {
            slot.isMystery = false;
            myst.push({ shelfId: s.id, slotIndex: idx });
          }
        });
      }
    }
    if (ice.length > 0) this.cb.onIceBroken(ice);
    if (myst.length > 0) this.cb.onMysteryRevealed(myst);
  }

  private tickLockedShelves(): void {
    for (const s of this.shelves) {
      if (s.isLocked && s.unlockRequirement !== undefined) {
        s.unlockRequirement = Math.max(0, s.unlockRequirement - 1);
        if (s.unlockRequirement === 0) {
          s.isLocked = false;
          this.cb.onShelfUnlocked(s.id);
        }
      }
    }
  }

  private advanceShelfIfEmpty(shelf: ShelfData): void {
    if (shelf.layers.length > 1 && shelf.layers[0].every((s) => s.itemId === null)) {
      shelf.layers.shift();
      this.cb.onLayerAdvanced(shelf.id);
    }
  }

  public tick(dt: number): void {
    if (this.paused || this.finished) return;
    this.idleSeconds += dt;
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer === 0 && this.combo > 0) {
        this.combo = 0;
        this.cb.onComboChanged(0);
      }
    }
    if (this.freezeTimeLeft > 0) {
      this.freezeTimeLeft = Math.max(0, this.freezeTimeLeft - dt);
    } else {
      this.timeLeft = Math.max(0, this.timeLeft - dt);
    }
    this.cb.onTimerTick(this.timeLeft, this.config.timeLimitSec, this.freezeTimeLeft);
    if (this.timeLeft <= 0) {
      this.finished = true;
      this.cb.onFail('timeout');
    }
  }

  private checkEnd(): void {
    if (this.finished) return;
    let remaining = 0;
    for (const s of this.shelves) {
      for (const l of s.layers) {
        for (const slot of l) if (slot.itemId) remaining++;
      }
    }
    if (remaining === 0) {
      this.finished = true;
      const ratio = this.timeLeft / Math.max(1, this.config.timeLimitSec);
      const stars = ratio >= 0.45 ? 3 : ratio >= 0.2 ? 2 : 1;
      const coins = Math.max(20, this.coinsEarned + stars * 15);
      this.cb.onVictory({ levelId: this.config.levelId, stars, coins, score: this.score, maxCombo: this.maxCombo });
      return;
    }

    let empty = 0;
    for (const s of this.shelves) {
      if (s.isLocked || s.layers.length === 0) continue;
      for (const slot of s.layers[0]) if (slot.itemId === null) empty++;
    }
    if (empty === 0) {
      this.finished = true;
      this.cb.onFail('deadlock');
    }
  }

  public applyMagnet(): boolean {
    if (this.finished) return false;
    const byId = new Map<string, Array<{ shelf: ShelfData; slot: SlotData; priority: number }>>();
    for (const s of this.shelves) {
      s.layers.forEach((l, li) => {
        l.forEach((slot) => {
          if (!slot.itemId) return;
          const priority = (slot.isFrozen ? 5 : 0) + (slot.isMystery ? 4 : 0) + (s.isLocked ? 3 : 0) + (li > 0 ? 2 : 0);
          const arr = byId.get(slot.itemId) ?? [];
          arr.push({ shelf: s, slot, priority });
          byId.set(slot.itemId, arr);
        });
      });
    }
    let bestId: string | null = null;
    let bestScore = -1;
    for (const [id, list] of byId.entries()) {
      if (list.length < 3) continue;
      const sc = [...list].sort((a, b) => b.priority - a.priority).slice(0, 3).reduce((a, b) => a + b.priority, 0);
      if (sc > bestScore) {
        bestScore = sc;
        bestId = id;
      }
    }
    if (!bestId) return false;
    const chosen = byId.get(bestId)!.sort((a, b) => b.priority - a.priority).slice(0, 3);
    for (const c of chosen) {
      c.slot.itemId = null;
      c.slot.isFrozen = false;
      c.slot.isMystery = false;
    }
    this.combo = this.comboTimer > 0 ? this.combo + 1 : 1;
    this.comboTimer = COMBO_WINDOW;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    this.score += 100 * this.combo;
    this.coinsEarned += 5 * this.combo;
    this.tickLockedShelves();
    for (const s of this.shelves) this.advanceShelfIfEmpty(s);
    this.cb.onMatch({ shelfId: chosen[0].shelf.id, itemId: bestId, combo: this.combo, pointsEarned: 100 * this.combo, coinsEarned: 5 * this.combo });
    this.cb.onComboChanged(this.combo);
    this.cb.onStateChanged();
    this.checkEnd();
    return true;
  }

  public applyFreeze(): void {
    this.freezeTimeLeft = 30;
    this.cb.onTimerTick(this.timeLeft, this.config.timeLimitSec, this.freezeTimeLeft);
  }

  public applyShuffle(): void {
    const slots: SlotData[] = [];
    const items: string[] = [];
    for (const s of this.shelves) {
      if (s.isLocked || s.layers.length === 0) continue;
      for (const slot of s.layers[0]) {
        if (slot.itemId && !slot.isFrozen) {
          slots.push(slot);
          items.push(slot.itemId);
        }
      }
    }
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    slots.forEach((s, i) => {
      s.itemId = items[i];
      s.isMystery = false;
    });
    this.cb.onStateChanged();
  }

  public applyTempTray(): void {
    if (this.hasTempTray) return;
    this.hasTempTray = true;
    this.shelves.push({
      id: 'shelf_temp_tray',
      row: this.config.rows,
      col: 1,
      isTempTray: true,
      layers: [[{ itemId: null }, { itemId: null }, { itemId: null }]],
    });
    this.finished = false;
    this.paused = false;
    this.cb.onTrayAdded();
    this.cb.onStateChanged();
  }

  public applyRevive(): void {
    this.finished = false;
    this.paused = false;
    this.timeLeft = Math.max(this.timeLeft, 0) + 60;
    this.applyMagnet();
    this.cb.onTimerTick(this.timeLeft, this.config.timeLimitSec, this.freezeTimeLeft);
  }
}
