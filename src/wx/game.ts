import { wxEnv } from './bootstrap';
import { AudioManager } from '../assets/AudioManager';
import { SceneManager } from '../core/SceneManager';
import { GameEngine, type VictoryEvent } from '../gameplay/GameEngine';
import { getLevelConfig } from '../level/levelConfigs';
import { generateLevelShelves } from '../level/LevelGenerator';
import { SaveManager } from '../meta/SaveManager';
import { getPlatformAdapter } from '../platform';
import { WX_RELEASE_CONFIG } from '../platform/wxConfig';
import type { PowerUpType } from '../types/game';
import { WxCanvasUI } from './WxCanvasUI';

class WxSupermarketSortApp {
  private readonly platform = getPlatformAdapter();
  private readonly save = new SaveManager(this.platform);
  private readonly audio = new AudioManager();
  private readonly ui: WxCanvasUI;
  private readonly scene: SceneManager;

  private engine: GameEngine | null = null;
  private activeLevelId = 1;
  private giftedLevel3FreeProp = false;
  private dragging3D = false;

  constructor() {
    this.audio.setEnabled(this.save.getState().soundEnabled);

    this.ui = new WxCanvasUI(
      wxEnv.width,
      wxEnv.height,
      wxEnv.dpr,
      wxEnv.safeTop,
      wxEnv.safeBottom,
      wxEnv.menuBottom,
      this.save,
      {
        onStartLevel: (lvl) => this.startLevel(lvl),
        onUnlockZone: (zoneIdx) => this.handleUnlockZone(zoneIdx),
        onShareForMagnet: () => this.handleDailyShare(),
        onToggleSound: () => this.toggleSound(),
        onUsePowerUp: (type) => this.handlePowerUp(type),
        onPauseToggle: (paused) => {
          if (this.engine) this.engine.paused = paused;
        },
        onRequestHint: () => this.showSmartHint(),
        onReturnLobby: () => this.handleGiveUpToLobby(),
        onRestartLevel: () => this.startLevel(this.activeLevelId),
        onReviveAd: () => this.handleReviveAd(),
        onUnlockTrayFromFail: () => this.handleTempTrayFromFail(),
        onDoubleRewardAd: (ev) => this.handleDoubleReward(ev),
        onNextLevel: () => this.handleNextLevel(),
      }
    );

    this.scene = new SceneManager(
      wxEnv.mainCanvas,
      this.audio,
      this.platform,
      {
        onFloatingText: (x, y, text, color) => this.ui.spawnFloatingText(x, y, text, color),
        onToast: (msg) => this.ui.showToast(msg),
        onUserAction: () => {
          if (this.engine) this.engine.idleSeconds = 0;
          this.ui.hideHandGuide();
        },
        onPostRender: (renderer) => {
          this.ui.renderOverlay(renderer);
        },
      },
      {
        externalInput: true,
        backgroundColor: 0xfce6cf,
        viewportWidth: wxEnv.width,
        viewportHeight: wxEnv.height,
        pixelRatio: wxEnv.dpr,
      }
    );

    this.bindWeChatTouch();
    this.bindWeChatLifecycle();
    this.enterLobby();
  }

  /** 前后台切换与来电音频打断处理（防止切后台继续扣时间、iOS 切回无声） */
  private bindWeChatLifecycle(): void {
    wxEnv.wx.onHide?.(() => {
      this.audio.suspend();
      if (this.engine && !this.engine.finished && !this.engine.paused) {
        this.engine.paused = true;
        this.ui.openPause();
      }
    });
    wxEnv.wx.onShow?.(() => {
      this.audio.resume();
    });
    wxEnv.wx.onAudioInterruptionBegin?.(() => {
      this.audio.suspend();
    });
    wxEnv.wx.onAudioInterruptionEnd?.(() => {
      this.audio.resume();
    });
  }

  private bindWeChatTouch(): void {
    const getXY = (touch: { clientX?: number; clientY?: number; x?: number; y?: number }) => ({
      x: touch.clientX ?? touch.x ?? 0,
      y: touch.clientY ?? touch.y ?? 0,
    });

    wxEnv.wx.onTouchStart((res) => {
      const touch = res.touches?.[0];
      if (!touch) return;
      const { x, y } = getXY(touch);
      const handledByUI = this.ui.handleTap(x, y);
      if (handledByUI) {
        this.dragging3D = false;
        return;
      }
      this.dragging3D = true;
      this.scene.handlePointerDownXY(x, y);
    });

    wxEnv.wx.onTouchMove((res) => {
      if (!this.dragging3D) return;
      const touch = res.touches?.[0];
      if (!touch) return;
      const { x, y } = getXY(touch);
      this.scene.handlePointerMoveXY(x, y);
    });

    const endTouch = () => {
      if (!this.dragging3D) return;
      this.dragging3D = false;
      this.scene.handlePointerUp();
    };
    wxEnv.wx.onTouchEnd(endTouch);
    wxEnv.wx.onTouchCancel(endTouch);
  }

  private enterLobby(): void {
    this.engine = null;
    this.ui.showLobby();
    this.scene.showLobby(this.save.getState().unlockedZones);
    this.platform.showBanner(true);
  }

  private startLevel(levelId: number): void {
    this.audio.playClick();
    this.activeLevelId = Math.max(1, levelId);
    const config = getLevelConfig(this.activeLevelId);

    this.platform.showBanner(false);

    if (this.activeLevelId === 3 && !this.giftedLevel3FreeProp) {
      this.giftedLevel3FreeProp = true;
      this.save.addPowerUp('magnet', 1);
      this.ui.showToast('🎁 挑战升级！赠送 1 个免费强力磁铁');
    }

    const { shelves, usedItemIds } = generateLevelShelves(
      config,
      this.save.getState().unlockedZones
    );
    this.save.discoverItems(usedItemIds);

    this.engine = new GameEngine(config, shelves, {
      onStateChanged: () => this.scene.syncItemsFromEngine(false),
      onMatch: (ev) => {
        this.audio.playMatch(ev.combo);
        if (this.save.getState().hapticsEnabled) {
          this.platform.vibrateShort(ev.combo >= 3 ? 'medium' : 'light');
        }
        this.scene.playMatchEffect(ev.shelfId, ev.combo, ev.pointsEarned);
      },
      onLayerAdvanced: (shelfId) => {
        this.audio.playShelfSlide();
        this.scene.syncItemsFromEngine(true, shelfId);
      },
      onIceBroken: (addrs) => {
        this.audio.playIceBreak();
        this.scene.playIceBreakEffect(addrs);
      },
      onShelfUnlocked: (shelfId) => {
        this.audio.playUnlock();
        this.scene.playShelfUnlockEffect(shelfId);
      },
      onMysteryRevealed: () => this.audio.playUnlock(),
      onTimerTick: (left, limit, frozenLeft) => {
        this.ui.updateTimer(left, limit, frozenLeft);
      },
      onComboChanged: (combo) => this.ui.updateCombo(combo),
      onTrayAdded: () => {
        this.audio.playUnlock();
        this.scene.syncItemsFromEngine(false);
        this.ui.setTempTrayActive(true);
      },
      onVictory: (ev) => {
        this.audio.playVictory();
        this.save.recordLevelWin(ev.levelId, ev.stars, ev.coins);
        this.platform.showBanner(true);
        this.ui.openVictory(ev);
      },
      onFail: (reason) => {
        this.audio.playFail();
        this.ui.openFail(reason, !this.engine?.hasTempTray);
      },
    });

    this.scene.bindEngine(this.engine);
    this.ui.showGameHud(config);

    // 进关 350ms 后自动给出第一步绿色箭头引导，帮助新手 1 秒看懂玩法
    setTimeout(() => {
      if (this.engine && !this.engine.finished && !this.engine.paused) {
        this.showSmartHint();
      }
    }, 350);
  }

  private showSmartHint(): void {
    const move = this.scene.getSuggestedMoveScreen();
    if (move) {
      this.ui.showHandGuide(move);
    } else {
      this.ui.showToast('当前暂无空位，可使用底部道具或暂存台');
    }
  }

  private async handlePowerUp(type: PowerUpType): Promise<void> {
    if (!this.engine || this.engine.finished) return;
    this.audio.playClick();

    if (this.save.getPowerUpCount(type) > 0) {
      this.save.consumePowerUp(type);
      this.executePowerUp(type);
      return;
    }

    this.engine.paused = true;
    const res = await this.platform.showRewardedVideo(type);
    if (this.engine) this.engine.paused = false;

    if (res.completed) {
      this.executePowerUp(type);
    } else {
      this.ui.showToast(
        WX_RELEASE_CONFIG.adEnabled ? '未看完视频，未能领取道具' : '今日免费体验次数已用完，明天再来哦'
      );
    }
  }

  private executePowerUp(type: PowerUpType): void {
    if (!this.engine) return;
    if (type === 'magnet') {
      if (!this.engine.applyMagnet()) this.ui.showToast('当前没有可吸走的组合');
    } else if (type === 'freeze') {
      this.engine.applyFreeze();
      this.audio.playIceBreak();
      this.ui.showToast('❄️ 时间已冻结 30 秒！');
    } else if (type === 'shuffle') {
      this.engine.applyShuffle();
      this.audio.playShelfSlide();
      this.ui.showToast('🔀 前排商品已重新排列！');
    } else if (type === 'tray') {
      this.engine.applyTempTray();
      this.ui.showToast('🧺 临时暂存台已解锁！');
    }
    this.ui.markDirty();
  }

  private async handleReviveAd(): Promise<void> {
    if (!this.engine) return;
    const res = await this.platform.showRewardedVideo('revive');
    if (res.completed && this.engine) {
      this.ui.closeModal();
      this.platform.showBanner(false);
      this.engine.applyRevive();
      this.ui.showToast('🔥 续命成功！+60 秒并已清理 1 组');
    } else {
      this.ui.showToast(
        WX_RELEASE_CONFIG.adEnabled ? '完整观看视频即可复活继续' : '今日免费续命次数已用完'
      );
    }
  }

  private async handleTempTrayFromFail(): Promise<void> {
    if (!this.engine) return;
    const res = await this.platform.showRewardedVideo('tray');
    if (res.completed && this.engine) {
      this.ui.closeModal();
      this.platform.showBanner(false);
      this.engine.applyTempTray();
      this.ui.showToast('🧺 临时暂存台已解锁，继续理货！');
    }
  }

  private async handleDoubleReward(ev: VictoryEvent): Promise<boolean> {
    const res = await this.platform.showRewardedVideo('doubleReward');
    if (res.completed) {
      this.save.addBonusReward(ev.stars, ev.coins);
      this.audio.playVictory();
      this.ui.showToast(`🎉 额外领取 ⭐+${ev.stars} 🪙+${ev.coins}`);
      return true;
    }
    return false;
  }

  private async handleNextLevel(): Promise<void> {
    if (this.save.getState().consecutiveWinsSinceInterstitial >= 2) {
      const shown = await this.platform.showInterstitial(this.activeLevelId);
      if (shown) this.save.resetConsecutiveWins();
    }
    this.startLevel(this.activeLevelId + 1);
  }

  private async handleGiveUpToLobby(): Promise<void> {
    if (this.engine) {
      await this.platform.showInterstitial(this.activeLevelId);
    }
    this.enterLobby();
  }

  private handleUnlockZone(zoneIndex: number): void {
    if (this.save.unlockZone(zoneIndex)) {
      this.audio.playVictory();
      this.ui.showToast('🎉 新区域已开业！');
      this.enterLobby();
    }
  }

  private async handleDailyShare(): Promise<void> {
    if (!this.save.canClaimDailyShareReward()) return;
    const shared = await this.platform.shareToFriend();
    if (shared && this.save.claimDailyShareReward()) {
      this.audio.playUnlock();
      this.ui.showToast('🎁 推荐成功！获赠 1 个强力磁铁');
      this.ui.markDirty();
    }
  }

  private toggleSound(): void {
    const next = !this.save.getState().soundEnabled;
    this.save.setSoundEnabled(next);
    this.audio.setEnabled(next);
    this.ui.markDirty();
  }
}

new WxSupermarketSortApp();
