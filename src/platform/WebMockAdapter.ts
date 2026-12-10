import type { RewardAdPlacement } from '../types/game';
import type { PlatformAdapter, RewardedAdResult, VibrateStyle } from './PlatformAdapter';

const INTERSTITIAL_COOLDOWN_MS = 90_000;

export class WebMockAdapter implements PlatformAdapter {
  public readonly platformName = 'web-mock' as const;
  private lastInterstitialAt = 0;
  private bannerVisible = false;

  public getStorage(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  public setStorage(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  public removeStorage(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore
    }
  }

  public vibrateShort(style: VibrateStyle = 'light'): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      const duration = style === 'heavy' ? 28 : style === 'medium' ? 16 : 9;
      try {
        navigator.vibrate(duration);
      } catch {
        // Ignore browser autoplay/haptics restrictions
      }
    }
  }

  public showRewardedVideo(
    placement: RewardAdPlacement,
    label = '激励视频广告'
  ): Promise<RewardedAdResult> {
    return new Promise((resolve) => {
      const host = document.getElementById('modal-layer') || document.body;
      const overlay = document.createElement('div');
      overlay.className = 'mock-ad-overlay';

      let secondsLeft = 3;
      let settled = false;

      const finish = (completed: boolean) => {
        if (settled) return;
        settled = true;
        window.clearInterval(timer);
        overlay.remove();
        resolve({ completed, placement });
      };

      overlay.innerHTML = `
        <div class="mock-ad-card">
          <div class="mock-ad-badge">模拟激励视频 · Web Mock</div>
          <div class="mock-ad-title">${label}</div>
          <div class="mock-ad-screen">
            <div class="mock-ad-promo">🛒 爆款超市大促销</div>
            <div class="mock-ad-countdown" data-role="countdown">${secondsLeft}s</div>
            <div class="mock-ad-sub">完整观看 3 秒后即可领取奖励</div>
          </div>
          <div class="mock-ad-actions">
            <button class="btn-secondary" data-role="close-early">中途关闭（不发奖）</button>
            <button class="btn-primary" data-role="claim" disabled>观看中 (3s)</button>
          </div>
        </div>
      `;

      const countdownEl = overlay.querySelector<HTMLElement>('[data-role="countdown"]')!;
      const closeBtn = overlay.querySelector<HTMLButtonElement>('[data-role="close-early"]')!;
      const claimBtn = overlay.querySelector<HTMLButtonElement>('[data-role="claim"]')!;

      closeBtn.addEventListener('click', () => finish(false));
      claimBtn.addEventListener('click', () => {
        if (!claimBtn.disabled) {
          finish(true);
        }
      });

      const timer = window.setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft <= 0) {
          window.clearInterval(timer);
          countdownEl.textContent = '✓ 已看完';
          claimBtn.disabled = false;
          claimBtn.textContent = '领取奖励';
        } else {
          countdownEl.textContent = `${secondsLeft}s`;
          claimBtn.textContent = `观看中 (${secondsLeft}s)`;
        }
      }, 1000);

      host.appendChild(overlay);
    });
  }

  public async showInterstitial(currentLevel: number): Promise<boolean> {
    if (currentLevel <= 3) return false;
    const now = Date.now();
    if (now - this.lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) {
      return false;
    }
    this.lastInterstitialAt = now;

    return new Promise((resolve) => {
      const host = document.getElementById('modal-layer') || document.body;
      const overlay = document.createElement('div');
      overlay.className = 'mock-ad-overlay';
      overlay.innerHTML = `
        <div class="mock-ad-card mock-interstitial">
          <div class="mock-ad-badge">模拟插屏广告（90s 冷却）</div>
          <div class="mock-ad-title">稍作休息，精彩继续</div>
          <div class="mock-ad-screen compact">
            <div class="mock-ad-promo">✨ 微信流量主插屏位预览</div>
          </div>
          <button class="btn-primary" data-role="dismiss">关闭广告</button>
        </div>
      `;
      overlay.querySelector('[data-role="dismiss"]')?.addEventListener('click', () => {
        overlay.remove();
        resolve(true);
      });
      host.appendChild(overlay);
    });
  }

  public showBanner(visible: boolean): void {
    this.bannerVisible = visible;
    const slot = document.getElementById('banner-slot');
    if (!slot) return;
    if (this.bannerVisible) {
      slot.classList.remove('hidden');
      slot.innerHTML = `
        <div class="mock-banner-inner">
          <span class="mock-banner-tag">广告</span>
          <span>微信流量主 Banner 预览（局内自动隐藏防误触）</span>
        </div>
      `;
    } else {
      slot.classList.add('hidden');
      slot.innerHTML = '';
    }
  }

  public submitScore(level: number, stars: number): void {
    // Web mock logs score submission for easy verification
    console.info(`[PlatformMock] submitScore: level=${level}, stars=${stars}`);
  }

  public async shareToFriend(title = '我整理货架强迫症治好了！快来挑战 3D 超市三消！'): Promise<boolean> {
    console.info(`[PlatformMock] shareToFriend: "${title}"`);
    return true;
  }

  public getQueryParam(name: string): string | null {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch {
      return null;
    }
  }
}
