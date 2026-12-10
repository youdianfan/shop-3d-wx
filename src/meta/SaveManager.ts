import type { PlatformAdapter } from '../platform';
import type { PowerUpType, SaveData, SupermarketZoneConfig } from '../types/game';

const SAVE_KEY = 'supermarket_sort_3d_save_v1';

export const SUPERMARKET_ZONES: SupermarketZoneConfig[] = [
  {
    index: 0,
    id: 'snack-drink',
    name: '零食饮料区',
    subtitle: '冰爽饮品与人气脆片',
    costStars: 0,
    themeColor: '#FF6B4A',
    accentColor: '#FFE082',
    categories: ['drink', 'snack'],
  },
  {
    index: 1,
    id: 'bakery',
    name: '现烤烘焙区',
    subtitle: '牛角包、甜甜圈与法棍',
    costStars: 10,
    themeColor: '#D9822B',
    accentColor: '#FFE8C2',
    categories: ['bakery'],
  },
  {
    index: 2,
    id: 'fresh-fruit',
    name: '生鲜水果区',
    subtitle: '鲜甜果切与当季鲜果',
    costStars: 25,
    themeColor: '#34A853',
    accentColor: '#C8F7D6',
    categories: ['fruit'],
  },
  {
    index: 3,
    id: 'cold-daily',
    name: '冷链日用区',
    subtitle: '冷链轻食与品质日化',
    costStars: 45,
    themeColor: '#2B8BE6',
    accentColor: '#CBE7FF',
    categories: ['daily'],
  },
];

function createDefaultSave(): SaveData {
  return {
    version: 1,
    currentLevel: 1,
    highestLevel: 1,
    stars: 0,
    totalStarsEarned: 0,
    coins: 100,
    unlockedZones: [0],
    discoveredItems: [],
    powerUps: {
      magnet: 1,
      freeze: 1,
      shuffle: 1,
      tray: 0,
    },
    lastShareRewardDate: null,
    soundEnabled: true,
    hapticsEnabled: true,
    consecutiveWinsSinceInterstitial: 0,
  };
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export class SaveManager {
  private data: SaveData;

  constructor(private readonly platform: PlatformAdapter) {
    this.data = this.load();
  }

  private load(): SaveData {
    const raw = this.platform.getStorage(SAVE_KEY);
    if (!raw) return createDefaultSave();
    try {
      const parsed = JSON.parse(raw) as Partial<SaveData>;
      const base = createDefaultSave();
      return {
        ...base,
        ...parsed,
        powerUps: {
          ...base.powerUps,
          ...(parsed.powerUps ?? {}),
        },
        unlockedZones:
          Array.isArray(parsed.unlockedZones) && parsed.unlockedZones.length > 0
            ? Array.from(new Set([0, ...parsed.unlockedZones]))
            : [0],
        discoveredItems: Array.isArray(parsed.discoveredItems) ? parsed.discoveredItems : [],
      };
    } catch {
      return createDefaultSave();
    }
  }

  public save(): void {
    this.platform.setStorage(SAVE_KEY, JSON.stringify(this.data));
  }

  public getState(): Readonly<SaveData> {
    return this.data;
  }

  public reset(): void {
    this.data = createDefaultSave();
    this.platform.removeStorage(SAVE_KEY);
    this.save();
  }

  public setCurrentLevel(level: number): void {
    this.data.currentLevel = Math.max(1, Math.floor(level));
    if (this.data.currentLevel > this.data.highestLevel) {
      this.data.highestLevel = this.data.currentLevel;
    }
    this.save();
  }

  public recordLevelWin(level: number, starsEarned: number, coinsEarned: number): void {
    this.data.stars += starsEarned;
    this.data.totalStarsEarned += starsEarned;
    this.data.coins += coinsEarned;
    if (level >= this.data.currentLevel) {
      this.data.currentLevel = level + 1;
    }
    if (this.data.currentLevel > this.data.highestLevel) {
      this.data.highestLevel = this.data.currentLevel;
    }
    this.data.consecutiveWinsSinceInterstitial += 1;
    // 第3关首次过关或进入第3关赠送1次免费道具（在关卡开始也会处理）
    this.save();
    this.platform.submitScore(this.data.highestLevel, this.data.totalStarsEarned);
  }

  public addBonusReward(extraStars: number, extraCoins: number): void {
    this.data.stars += extraStars;
    this.data.totalStarsEarned += extraStars;
    this.data.coins += extraCoins;
    this.save();
    this.platform.submitScore(this.data.highestLevel, this.data.totalStarsEarned);
  }

  public resetConsecutiveWins(): void {
    this.data.consecutiveWinsSinceInterstitial = 0;
    this.save();
  }

  public addStarsDebug(amount: number): void {
    this.data.stars += amount;
    this.data.totalStarsEarned += amount;
    this.save();
  }

  public unlockZone(zoneIndex: number): boolean {
    const zone = SUPERMARKET_ZONES.find((z) => z.index === zoneIndex);
    if (!zone) return false;
    if (this.data.unlockedZones.includes(zoneIndex)) return false;
    if (this.data.stars < zone.costStars) return false;

    this.data.stars -= zone.costStars;
    this.data.unlockedZones.push(zoneIndex);
    this.data.unlockedZones.sort((a, b) => a - b);
    this.save();
    return true;
  }

  public isZoneUnlocked(zoneIndex: number): boolean {
    return this.data.unlockedZones.includes(zoneIndex);
  }

  public discoverItems(itemIds: string[]): void {
    let changed = false;
    for (const id of itemIds) {
      if (!this.data.discoveredItems.includes(id)) {
        this.data.discoveredItems.push(id);
        changed = true;
      }
    }
    if (changed) this.save();
  }

  public getPowerUpCount(type: PowerUpType): number {
    return this.data.powerUps[type] ?? 0;
  }

  public consumePowerUp(type: PowerUpType): boolean {
    if ((this.data.powerUps[type] ?? 0) <= 0) return false;
    this.data.powerUps[type] -= 1;
    this.save();
    return true;
  }

  public addPowerUp(type: PowerUpType, count = 1): void {
    this.data.powerUps[type] = (this.data.powerUps[type] ?? 0) + count;
    this.save();
  }

  public canClaimDailyShareReward(): boolean {
    return this.data.lastShareRewardDate !== getTodayKey();
  }

  public claimDailyShareReward(): boolean {
    if (!this.canClaimDailyShareReward()) return false;
    this.data.lastShareRewardDate = getTodayKey();
    this.data.powerUps.magnet += 1;
    this.save();
    return true;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.data.soundEnabled = enabled;
    this.save();
  }

  public setHapticsEnabled(enabled: boolean): void {
    this.data.hapticsEnabled = enabled;
    this.save();
  }
}
