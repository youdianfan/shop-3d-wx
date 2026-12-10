import { PlatformBridge } from '../platform/PlatformBridge';
import type { PowerUpType, SaveData, SupermarketZoneConfig } from '../types/GameTypes';

const SAVE_KEY = 'supermarket_sort_3d_cocos_v1';

export const SUPERMARKET_ZONES: SupermarketZoneConfig[] = [
  { index: 0, id: 'snack-drink', name: '零食饮料区', subtitle: '冰爽饮品与人气脆片', costStars: 0, themeColor: '#FF6B4A', accentColor: '#FFE082' },
  { index: 1, id: 'bakery', name: '现烤烘焙区', subtitle: '牛角包、甜甜圈与法棍', costStars: 10, themeColor: '#D9822B', accentColor: '#FFE8C2' },
  { index: 2, id: 'fresh-fruit', name: '生鲜水果区', subtitle: '鲜甜果切与当季鲜果', costStars: 25, themeColor: '#34A853', accentColor: '#C8F7D6' },
  { index: 3, id: 'cold-daily', name: '冷链日用区', subtitle: '冷链轻食与品质日化', costStars: 45, themeColor: '#2B8BE6', accentColor: '#CBE7FF' },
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
    powerUps: { magnet: 1, freeze: 1, shuffle: 1, tray: 0 },
    lastShareRewardDate: null,
    soundEnabled: true,
    hapticsEnabled: true,
    consecutiveWinsSinceInterstitial: 0,
  };
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export class SaveStore {
  private data: SaveData;

  constructor(private readonly platform: PlatformBridge) {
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
        powerUps: { ...base.powerUps, ...(parsed.powerUps ?? {}) },
        unlockedZones: Array.isArray(parsed.unlockedZones)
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

  public recordLevelWin(level: number, stars: number, coins: number): void {
    this.data.stars += stars;
    this.data.totalStarsEarned += stars;
    this.data.coins += coins;
    if (level >= this.data.currentLevel) this.data.currentLevel = level + 1;
    if (this.data.currentLevel > this.data.highestLevel) this.data.highestLevel = this.data.currentLevel;
    this.data.consecutiveWinsSinceInterstitial += 1;
    this.save();
    this.platform.submitScore(this.data.highestLevel, this.data.totalStarsEarned);
  }

  public addBonusReward(stars: number, coins: number): void {
    this.data.stars += stars;
    this.data.totalStarsEarned += stars;
    this.data.coins += coins;
    this.save();
  }

  public resetConsecutiveWins(): void {
    this.data.consecutiveWinsSinceInterstitial = 0;
    this.save();
  }

  public unlockZone(index: number): boolean {
    const zone = SUPERMARKET_ZONES.find((z) => z.index === index);
    if (!zone || this.data.unlockedZones.includes(index) || this.data.stars < zone.costStars) {
      return false;
    }
    this.data.stars -= zone.costStars;
    this.data.unlockedZones.push(index);
    this.data.unlockedZones.sort((a, b) => a - b);
    this.save();
    return true;
  }

  public discoverItems(ids: string[]): void {
    let dirty = false;
    for (const id of ids) {
      if (!this.data.discoveredItems.includes(id)) {
        this.data.discoveredItems.push(id);
        dirty = true;
      }
    }
    if (dirty) this.save();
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

  public canClaimDailyShare(): boolean {
    return this.data.lastShareRewardDate !== todayKey();
  }

  public claimDailyShare(): boolean {
    if (!this.canClaimDailyShare()) return false;
    this.data.lastShareRewardDate = todayKey();
    this.data.powerUps.magnet += 1;
    this.save();
    return true;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.data.soundEnabled = enabled;
    this.save();
  }
}
