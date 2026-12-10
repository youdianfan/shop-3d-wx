import type { PlatformAdapter } from './PlatformAdapter';
import { WebMockAdapter } from './WebMockAdapter';
import { WeChatMiniGameAdapter } from './WeChatMiniGameAdapter';

export type { PlatformAdapter, RewardedAdResult, VibrateStyle } from './PlatformAdapter';

let cachedAdapter: PlatformAdapter | null = null;

function isWeChatMiniGame(): boolean {
  const g = globalThis as unknown as { wx?: { getSystemInfoSync?: unknown } };
  return typeof g.wx !== 'undefined' && typeof g.wx.getSystemInfoSync === 'function';
}

export function getPlatformAdapter(): PlatformAdapter {
  if (!cachedAdapter) {
    cachedAdapter = isWeChatMiniGame() ? new WeChatMiniGameAdapter() : new WebMockAdapter();
  }
  return cachedAdapter;
}
