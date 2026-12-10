import type { RewardAdPlacement } from '../types/game';

export type VibrateStyle = 'light' | 'medium' | 'heavy';

export interface RewardedAdResult {
  completed: boolean;
  placement: RewardAdPlacement;
}

export interface PlatformAdapter {
  readonly platformName: 'web-mock' | 'wechat-minigame';

  getStorage(key: string): string | null;
  setStorage(key: string, value: string): void;
  removeStorage(key: string): void;

  vibrateShort(style?: VibrateStyle): void;

  showRewardedVideo(placement: RewardAdPlacement, label?: string): Promise<RewardedAdResult>;
  showInterstitial(currentLevel: number): Promise<boolean>;
  showBanner(visible: boolean): void;

  submitScore(level: number, stars: number): void;
  shareToFriend(title?: string): Promise<boolean>;

  getQueryParam(name: string): string | null;
}
