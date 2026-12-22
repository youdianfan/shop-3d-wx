import type { RewardAdPlacement } from '../types/game';
import type { PlatformAdapter, RewardedAdResult, VibrateStyle } from './PlatformAdapter';
import { WX_RELEASE_CONFIG } from './wxConfig';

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
  style: { left: number; top: number; width: number };
  show(): Promise<void>;
  hide(): void;
  destroy(): void;
  onResize?(cb: (res: { width: number; height: number }) => void): void;
  onError(cb: (err: unknown) => void): void;
}

interface WxUpdateManager {
  onUpdateReady(cb: () => void): void;
  applyUpdate(): void;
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
  showShareMenu?(opts: { withShareTicket?: boolean; menus?: string[] }): void;
  onShareAppMessage?(cb: () => { title: string; imageUrl?: string }): void;
  onShareTimeline?(cb: () => { title: string; imageUrl?: string }): void;
  setUserCloudStorage?(opts: {
    KVDataList: Array<{ key: string; value: string }>;
  }): void;
  getLaunchOptionsSync?(): { query?: Record<string, string> };
  getUpdateManager?(): WxUpdateManager;
  showModal?(opts: {
    title: string;
    content: string;
    showCancel?: boolean;
    success?: (res: { confirm: boolean }) => void;
  }): void;
  onMemoryWarning?(cb: (res: { level: number }) => void): void;
}

declare const wx: WxAPI | undefined;

const INTERSTITIAL_COOLDOWN_MS = 90_000;
const FREE_QUOTA_KEY = 'wx_free_boost_quota_v1';

export interface WeChatAdUnitConfig {
  rewardedVideoId: string;
  interstitialId: string;
  bannerId: string;
}

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export class WeChatMiniGameAdapter implements PlatformAdapter {
  public readonly platformName = 'wechat-minigame' as const;
  private adUnits: WeChatAdUnitConfig;
  private rewardedAd: WxRewardedVideoAd | null = null;
  private interstitialAd: WxInterstitialAd | null = null;
  private bannerAd: WxBannerAd | null = null;
  private lastInterstitialAt = 0;

  constructor(adUnits: Partial<WeChatAdUnitConfig> = {}) {
    this.adUnits = { ...WX_RELEASE_CONFIG.adUnits, ...adUnits };
    this.initWeChatRuntimeFeatures();
  }

  /** 注册微信右上角被动转发、朋友圈分享、热更新提示与低内存预警 */
  private initWeChatRuntimeFeatures(): void {
    if (!wx) return;
    try {
      wx.showShareMenu?.({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline'],
      });
      wx.onShareAppMessage?.(() => ({
        title: WX_RELEASE_CONFIG.share.title,
        imageUrl: WX_RELEASE_CONFIG.share.imageUrl,
      }));
      wx.onShareTimeline?.(() => ({
        title: WX_RELEASE_CONFIG.share.title,
        imageUrl: WX_RELEASE_CONFIG.share.imageUrl,
      }));
    } catch {
      // Ignore on unsupported base lib
    }

    try {
      const updater = wx.getUpdateManager?.();
      updater?.onUpdateReady(() => {
        wx.showModal?.({
          title: '版本更新提示',
          content: '新版本已准备就绪，重启小游戏体验最新关卡与优化？',
          showCancel: false,
          success: (res) => {
            if (res.confirm) updater.applyUpdate();
          },
        });
      });
    } catch {
      // Ignore
    }

    try {
      wx.onMemoryWarning?.((res) => {
        console.warn('[WeChat] Memory warning level:', res.level);
      });
    } catch {
      // Ignore
    }
  }

  private hasValidAdId(id: string): boolean {
    return WX_RELEASE_CONFIG.adEnabled && Boolean(id) && !id.includes('placeholder');
  }

  /** 首版未开通流量主时，使用每日免费体验次数平滑兜底，避免提审点击按钮无反应或报错 */
  private tryConsumeFreeBoostQuota(): boolean {
    const today = getTodayKey();
    let used = 0;
    try {
      const raw = this.getStorage(FREE_QUOTA_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { date?: string; used?: number };
        if (parsed.date === today) used = parsed.used ?? 0;
      }
    } catch {
      used = 0;
    }
    if (used >= WX_RELEASE_CONFIG.freeDailyBoostQuota) return false;
    this.setStorage(FREE_QUOTA_KEY, JSON.stringify({ date: today, used: used + 1 }));
    return true;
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
    if (!this.hasValidAdId(this.adUnits.rewardedVideoId) || !wx?.createRewardedVideoAd) {
      const granted = this.tryConsumeFreeBoostQuota();
      return Promise.resolve({ completed: granted, placement });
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
    if (
      currentLevel <= 3 ||
      !this.hasValidAdId(this.adUnits.interstitialId) ||
      !wx?.createInterstitialAd
    ) {
      return false;
    }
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
    if (!this.hasValidAdId(this.adUnits.bannerId) || !wx?.createBannerAd) return;
    if (visible) {
      if (!this.bannerAd) {
        const info = wx.getSystemInfoSync();
        const width = Math.min(320, info.windowWidth);
        const ad = wx.createBannerAd({
          adUnitId: this.adUnits.bannerId,
          style: {
            left: (info.windowWidth - width) / 2,
            top: info.windowHeight - 80,
            width,
          },
        });
        // 动态贴底，适配所有机型防止遮挡底部主按钮
        ad.onResize?.((res) => {
          ad.style.top = Math.max(0, info.windowHeight - res.height);
          ad.style.left = Math.max(0, (info.windowWidth - res.width) / 2);
        });
        ad.onError(() => {});
        this.bannerAd = ad;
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

  public async shareToFriend(title = WX_RELEASE_CONFIG.share.title): Promise<boolean> {
    try {
      wx?.shareAppMessage({
        title,
        imageUrl: WX_RELEASE_CONFIG.share.imageUrl,
      });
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
