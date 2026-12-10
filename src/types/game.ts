export type ItemCategory = 'drink' | 'snack' | 'bakery' | 'fruit' | 'daily';

export type ItemShapeType =
  | 'can'
  | 'bottle'
  | 'carton'
  | 'chipTube'
  | 'bag'
  | 'cookieBox'
  | 'cupNoodle'
  | 'croissant'
  | 'donut'
  | 'cupcake'
  | 'baguette'
  | 'cakeSlice'
  | 'watermelon'
  | 'apple'
  | 'banana'
  | 'orange'
  | 'pineapple'
  | 'grape'
  | 'strawberry'
  | 'shampoo'
  | 'detergent'
  | 'tissueBox'
  | 'toothpaste'
  | 'soap'
  | 'coffeeCup'
  | 'bobaCup'
  | 'jamJar'
  | 'cheese'
  | 'iceCream'
  | 'energyCan';

export interface ItemDefinition {
  id: string;
  name: string;
  category: ItemCategory;
  shape: ItemShapeType;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  labelText: string;
  modelUrl?: string; // 预留外部 GLB 模型路径
  unlockZone: number; // 对应解锁的超市区域索引 (0..3)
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
  unlockRequirement?: number; // 需消除组数
  isConveyor?: boolean;
  conveyorDir?: 1 | -1;
  isTempTray?: boolean;
  layers: ShelfLayer[]; // layers[0] 为前排
}

export type LevelMechanic = 'frozen' | 'locked' | 'conveyor' | 'mystery';

export type LevelDifficultyTag = 'tutorial' | 'normal' | 'hard' | 'bonus';

export interface LevelConfig {
  levelId: number;
  timeLimitSec: number;
  rows: number;
  cols: number;
  skuCount: number;       // 本关商品种类数
  totalGroups: number;    // 总组数（总商品数 = totalGroups * 3）
  maxLayers: number;      // 单格最大层数
  initialEmptySlots: number;
  mechanics: LevelMechanic[];
  difficultyTag: LevelDifficultyTag;
}

export type PowerUpType = 'magnet' | 'freeze' | 'shuffle' | 'tray';

export type RewardAdPlacement =
  | 'revive'
  | 'magnet'
  | 'freeze'
  | 'shuffle'
  | 'tray'
  | 'doubleReward';

export type FailReason = 'timeout' | 'deadlock';

export type ScreenMode = 'lobby' | 'playing';

export interface SupermarketZoneConfig {
  index: number;
  id: string;
  name: string;
  subtitle: string;
  costStars: number;
  themeColor: string;
  accentColor: string;
  categories: ItemCategory[];
}

export interface SaveData {
  version: number;
  currentLevel: number;
  highestLevel: number;
  stars: number;
  totalStarsEarned: number;
  coins: number;
  unlockedZones: number[]; // e.g. [0] initially
  discoveredItems: string[];
  powerUps: Record<PowerUpType, number>;
  lastShareRewardDate: string | null; // YYYY-MM-DD
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  consecutiveWinsSinceInterstitial: number;
}
