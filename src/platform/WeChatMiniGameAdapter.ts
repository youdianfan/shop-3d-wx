import type { RewardAdPlacement } from '../types/game';
import type { PlatformAdapter, RewardedAdResult, VibrateStyle } from './PlatformAdapter';

interface WxRewardedVideoAd {
  show(): Promise<void>;
  load(): Promise<void>;
  onClose(cb: (res?: { isEnded?: boolean }) => void): void;
  offClose(cb: (res?: { isEnded?: boolean }) => void): void;
  onError(cb: (err: unknown) => void): void;
  offError(cb: (err: unknown) => void): void;
}

interface WxInterstitialAd {
  show(): Promise<void>;
  onError(cb: (err: unknown) => void): void;
}

interface WxBannerAd {
  show(): Promise<void>;
  hide(): void;
  destroy(): void;
  onError(cb: (err: unknown) => void): void;
}

interface WxAPI {
  getStorageSync(key: string): string;
  setStorageSync(key: string, value: string): void;
  removeStorageSync(key: string): void;
  vibrateShort(opts: { type: VibrateStyle }): void;
  createRewardedVideoAd(opts: { adUnitId: string }): WxRewardedVideoAd;
  createInterstitialAd?(opts: { adUnitId: string }): WxInterstitialAd;
  createBannerAd?(opts: {
    adUnitId: string;
    style: { left: number; top: number; width: number };
  }): WxBannerAd;
  getSystemInfoSync(): { windowWidth: number; windowHeight: number };
  shareAppMessage(opts: { title: string; imageUrl?: string }): void;
  setUserCloudStorage?(opts: {
    KVDataList: Array<{ key: string; value: string }>;
  }): void;
  getLaunchOptionsSync?(): { query?: Record<string, string> };
}

declare const wx: WxAPI | undefined;

const INTERSTITIAL_COOLDOWN_MS = 90_000;

export interface WeChatAdUnitConfig {
  rewardedVideoId: string;
  interstitialId: string;
  bannerId: string;
}

const DEFAULT_AD_UNITS: WeChatAdUnitConfig = {
  rewardedVideoId: 'adunit-rewarded-placeholder',
  interstitialId: 'adunit-interstitial-placeholder',
  bannerId: 'adunit-banner-placeholder',
};

export class WeChatMiniGameAdapter implements PlatformAdapter {
  public readonly platformName = 'wechat-minigame' as const;
  private adUnits: WeChatAdUnitConfig;
  private rewardedAd: WxRewardedVideoAd | null = null;
  private interstitialAd: WxInterstitialAd | null = null;
  private bannerAd: WxBannerAd | null = null;
  private lastInterstitialAt = 0;

  constructor(adUnits: Partial<WeChatAdUnitConfig> = {}) {
    this.adUnits = { ...DEFAULT_AD_UNITS, ...adUnits };
  }

  public getStorage(key: string): string | null {
    try {
      const val = wx?.getStorageSync(key);
      return val ? String(val) : null;
    } catch {
      return null;
    }
  }

  public setStorage(key: string, value: string): void {
    try {
      wx?.setStorageSync(key, value);
    } catch {
      // Ignore storage errors
    }
  }

  public removeStorage(key: string): void {
    try {
      wx?.removeStorageSync(key);
    } catch {
      // Ignore
    }
  }

  public vibrateShort(style: VibrateStyle = 'light'): void {
    try {
      wx?.vibrateShort({ type: style });
    } catch {
      // Ignore
    }
  }

  public showRewardedVideo(placement: RewardAdPlacement): Promise<RewardedAdResult> {
    if (!wx?.createRewardedVideoAd) {
      return Promise.resolve({ completed: false, placement });
    }
    if (!this.rewardedAd) {
      this.rewardedAd = wx.createRewardedVideoAd({ adUnitId: this.adUnits.rewardedVideoId });
    }

    const ad = this.rewardedAd;
    return new Promise((resolve) => {
      let settled = false;
      const cleanup = () => {
        ad.offClose(onClose);
        ad.offError(onError);
      };
      const onClose = (res?: { isEnded?: boolean }) => {
        if (settled) return;
        settled = true;
        cleanup();
        const completed = res === undefined || Boolean(res.isEnded);
        resolve({ completed, placement });
      };
      const onError = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve({ completed: false, placement });
      };

      ad.onClose(onClose);
      ad.onError(onError);
      ad.show().catch(() => {
        ad.load()
          .then(() => ad.show())
          .catch(() => onError());
      });
    });
  }

  public async showInterstitial(currentLevel: number): Promise<boolean> {
    if (currentLevel <= 3 || !wx?.createInterstitialAd) return false;
    const now = Date.now();
    if (now - this.lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) {
      return false;
    }
    this.lastInterstitialAt = now;

    if (!this.interstitialAd) {
      this.interstitialAd = wx.createInterstitialAd({ adUnitId: this.adUnits.interstitialId });
      this.interstitialAd.onError(() => {});
    }

    try {
      await this.interstitialAd.show();
      return true;
    } catch {
      return false;
    }
  }

  public showBanner(visible: boolean): void {
    if (!wx?.createBannerAd) return;
    if (visible) {
      if (!this.bannerAd) {
        const info = wx.getSystemInfoSync();
        const width = Math.min(320, info.windowWidth);
        this.bannerAd = wx.createBannerAd({
          adUnitId: this.adUnits.bannerId,
          style: {
            left: (info.windowWidth - width) / 2,
            top: info.windowHeight - 88,
            width,
          },
        });
        this.bannerAd.onError(() => {});
      }
      this.bannerAd.show().catch(() => {});
    } else {
      this.bannerAd?.hide();
    }
  }

  public submitScore(level: number, stars: number): void {
    try {
      wx?.setUserCloudStorage?.({
        KVDataList: [
          { key: 'level', value: String(level) },
          { key: 'stars', value: String(stars) },
        ],
      });
    } catch {
      // Ignore
    }
  }

  public async shareToFriend(title = '我整理货架强迫症治好了！快来挑战 3D 超市三消！'): Promise<boolean> {
    try {
      wx?.shareAppMessage({ title });
      return true;
    } catch {
      return false;
    }
  }

  public getQueryParam(name: string): string | null {
    try {
      const query = wx?.getLaunchOptionsSync?.()?.query;
      return query?.[name] ?? null;
    } catch {
      return null;
    }
  }
}
