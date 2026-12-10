import { sys } from 'cc';
import type { RewardAdPlacement } from '../types/GameTypes';

declare const wx: any;

const INTERSTITIAL_COOLDOWN_MS = 90_000;

export const WX_AD_UNITS = {
  rewardedVideoId: 'adunit-rewarded-placeholder',
  interstitialId: 'adunit-interstitial-placeholder',
  bannerId: 'adunit-banner-placeholder',
};

/**
 * Cocos Creator 3.8 双端平台适配层
 * - 微信小游戏环境自动调用原生 wx.* 流量主广告、震动、存储、分享与排行榜
 * - Cocos 浏览器预览环境自动走 sys.localStorage 与 Mock 回调
 */
export class PlatformBridge {
  private rewardedAd: any = null;
  private interstitialAd: any = null;
  private bannerAd: any = null;
  private lastInterstitialAt = 0;

  public get isWeChat(): boolean {
    return sys.platform === sys.Platform.WECHAT_GAME && typeof wx !== 'undefined';
  }

  public getStorage(key: string): string | null {
    try {
      if (this.isWeChat) {
        const v = wx.getStorageSync(key);
        return v ? String(v) : null;
      }
      return sys.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  public setStorage(key: string, value: string): void {
    try {
      if (this.isWeChat) wx.setStorageSync(key, value);
      else sys.localStorage.setItem(key, value);
    } catch {
      // ignore
    }
  }

  public removeStorage(key: string): void {
    try {
      if (this.isWeChat) wx.removeStorageSync(key);
      else sys.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }

  public vibrateShort(type: 'light' | 'medium' | 'heavy' = 'light'): void {
    if (this.isWeChat && wx.vibrateShort) {
      try {
        wx.vibrateShort({ type });
      } catch {
        // ignore
      }
    }
  }

  public showRewardedVideo(
    placement: RewardAdPlacement,
    mockHandler?: (placement: RewardAdPlacement) => Promise<boolean>
  ): Promise<boolean> {
    if (!this.isWeChat || !wx.createRewardedVideoAd) {
      if (mockHandler) return mockHandler(placement);
      return Promise.resolve(true);
    }

    if (!this.rewardedAd) {
      this.rewardedAd = wx.createRewardedVideoAd({ adUnitId: WX_AD_UNITS.rewardedVideoId });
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
        resolve(res === undefined || Boolean(res.isEnded));
      };
      const onError = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(false);
      };
      ad.onClose(onClose);
      ad.onError(onError);
      ad.show().catch(() => {
        ad.load().then(() => ad.show()).catch(onError);
      });
    });
  }

  public async showInterstitial(currentLevel: number): Promise<boolean> {
    if (currentLevel <= 3) return false;
    const now = Date.now();
    if (now - this.lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) return false;
    this.lastInterstitialAt = now;

    if (!this.isWeChat || !wx.createInterstitialAd) return false;
    if (!this.interstitialAd) {
      this.interstitialAd = wx.createInterstitialAd({ adUnitId: WX_AD_UNITS.interstitialId });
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
    if (!this.isWeChat || !wx.createBannerAd) return;
    if (visible) {
      if (!this.bannerAd) {
        const info = wx.getSystemInfoSync();
        const width = Math.min(320, info.windowWidth);
        this.bannerAd = wx.createBannerAd({
          adUnitId: WX_AD_UNITS.bannerId,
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
    if (this.isWeChat && wx.setUserCloudStorage) {
      try {
        wx.setUserCloudStorage({
          KVDataList: [
            { key: 'level', value: String(level) },
            { key: 'stars', value: String(stars) },
          ],
        });
      } catch {
        // ignore
      }
    }
  }

  public async shareToFriend(title = '我整理货架强迫症治好了！快来玩 3D 超市三消！'): Promise<boolean> {
    if (this.isWeChat && wx.shareAppMessage) {
      try {
        wx.shareAppMessage({ title });
        return true;
      } catch {
        return false;
      }
    }
    return true;
  }
}
