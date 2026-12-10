export type ItemCategory = 'drink' | 'snack' | 'bakery' | 'fruit' | 'daily';

export interface ItemDefinition {
  id: string;
  name: string;
  category: ItemCategory;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  modelPath: string; // Cocos resources/models/<id>
  unlockZone: number;
}

export interface SlotData {
  itemId: string | null;
  isFrozen?: boolean;
  isMystery?: boolean;
}

export type ShelfLayer = [SlotData, SlotData, SlotData];

export interface ShelfData {
  id: string;
  row: number;
  col: number;
  isLocked?: boolean;
  unlockRequirement?: number;
  isConveyor?: boolean;
  conveyorDir?: 1 | -1;
  isTempTray?: boolean;
  layers: ShelfLayer[];
}

export type LevelMechanic = 'frozen' | 'locked' | 'conveyor' | 'mystery';
export type LevelDifficultyTag = 'tutorial' | 'normal' | 'hard' | 'bonus';

export interface LevelConfig {
  levelId: number;
  timeLimitSec: number;
  rows: number;
  cols: number;
  skuCount: number;
  totalGroups: number;
  maxLayers: number;
  initialEmptySlots: number;
  mechanics: LevelMechanic[];
  difficultyTag: LevelDifficultyTag;
}

export type PowerUpType = 'magnet' | 'freeze' | 'shuffle' | 'tray';
export type RewardAdPlacement = 'revive' | 'magnet' | 'freeze' | 'shuffle' | 'tray' | 'doubleReward';
export type FailReason = 'timeout' | 'deadlock';

export interface SupermarketZoneConfig {
  index: number;
  id: string;
  name: string;
  subtitle: string;
  costStars: number;
  themeColor: string;
  accentColor: string;
}

export interface SaveData {
  version: number;
  currentLevel: number;
  highestLevel: number;
  stars: number;
  totalStarsEarned: number;
  coins: number;
  unlockedZones: number[];
  discoveredItems: string[];
  powerUps: Record<PowerUpType, number>;
  lastShareRewardDate: string | null;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  consecutiveWinsSinceInterstitial: number;
}
