import './styles/main.css';
import { AudioManager } from './assets/AudioManager';
import { SceneManager } from './core/SceneManager';
import { GameEngine, type VictoryEvent } from './gameplay/GameEngine';
import { getLevelConfig } from './level/levelConfigs';
import { generateLevelShelves } from './level/LevelGenerator';
import { SaveManager } from './meta/SaveManager';
import { getPlatformAdapter } from './platform';
import type { PowerUpType } from './types/game';
import { DebugPanel } from './ui/DebugPanel';
import { UIManager } from './ui/UIManager';

class SupermarketSortApp {
  private readonly platform = getPlatformAdapter();
  private readonly save = new SaveManager(this.platform);
  private readonly audio = new AudioManager();
  private readonly scene: SceneManager;
  private readonly ui: UIManager;

  private engine: GameEngine | null = null;
  private activeLevelId = 1;
  private giftedLevel3FreeProp = false;

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    const uiLayer = document.getElementById('ui-layer') as HTMLElement;
    const fxLayer = document.getElementById('fx-layer') as HTMLElement;
    const modalLayer = document.getElementById('modal-layer') as HTMLElement;
    const debugLayer = document.getElementById('debug-layer') as HTMLElement;

    this.audio.setEnabled(this.save.getState().soundEnabled);

    this.ui = new UIManager(uiLayer, fxLayer, modalLayer, this.save, {
      onStartLevel: (lvl) => this.startLevel(lvl),
      onUnlockZone: (zoneIdx) => this.handleUnlockZone(zoneIdx),
      onShareForMagnet: () => this.handleDailyShare(),
      onToggleSound: () => this.toggleSound(),
      onToggleHaptics: () => this.toggleHaptics(),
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
      onCodexOpenChanged: (open) => {
        // 图鉴页同样允许展示 Banner
        if (open) this.platform.showBanner(true);
      },
    });

    this.scene = new SceneManager(canvas, this.audio, this.platform, {
      onFloatingText: (x, y, text, color) => this.ui.spawnFloatingText(x, y, text, color),
      onToast: (msg) => this.ui.showToast(msg),
      onUserAction: () => {
        if (this.engine) this.engine.idleSeconds = 0;
        this.ui.hideHandGuide();
      },
    });

    if (this.platform.getQueryParam('debug') === '1') {
      new DebugPanel(debugLayer, {
        jumpToLevel: (lvl) => this.startLevel(lvl),
        instantWin: () => {
          if (this.engine) this.engine.debugForceWin();
          else this.ui.showToast('请先进入关卡');
        },
        simulateDeadlock: () => {
          if (this.engine) this.engine.debugForceDeadlock();
          else this.ui.showToast('请先进入关卡');
        },
        setLowTime: () => {
          if (this.engine) {
            this.engine.timeLeft = 15;
            this.ui.showToast('倒计时已设为 15 秒');
          }
        },
        addStars: (amount) => {
          this.save.addStarsDebug(amount);
          this.ui.showToast(`已增加 ⭐ +${amount}`);
          if (!this.engine) this.enterLobby();
        },
        resetSave: () => {
          this.save.reset();
          this.ui.showToast('本地存档已重置');
          this.enterLobby();
        },
      });
    }

    this.enterLobby();
  }

  private enterLobby(): void {
    this.engine = null;
    this.ui.renderLobby();
    this.scene.showLobby(this.save.getState().unlockedZones);
    // 主界面展示 Banner 广告
    this.platform.showBanner(true);
  }

  private startLevel(levelId: number): void {
    this.audio.playClick();
    this.activeLevelId = Math.max(1, levelId);
    const config = getLevelConfig(this.activeLevelId);

    // 局内拖拽游玩时严禁显示 Banner 广告防误触
    this.platform.showBanner(false);

    // 第 3 关首个卡点关，赠送 1 次免费磁铁道具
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
      onStateChanged: () => {
        this.scene.syncItemsFromEngine(false);
      },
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
      onMysteryRevealed: () => {
        this.audio.playUnlock();
      },
      onTimerTick: (left, limit, frozenLeft) => {
        this.ui.updateTimer(left, limit, frozenLeft, this.engine?.idleSeconds ?? 0);
      },
      onComboChanged: (combo) => {
        this.ui.updateCombo(combo);
      },
      onTrayAdded: () => {
        this.audio.playUnlock();
        this.scene.syncItemsFromEngine(false);
        this.ui.renderPowerUpButtons(true);
      },
      onVictory: (ev) => {
        this.audio.playVictory();
        this.save.recordLevelWin(ev.levelId, ev.stars, ev.coins);
        this.platform.showBanner(true);
        this.ui.openVictoryModal(ev);
      },
      onFail: (reason) => {
        this.audio.playFail();
        const canOfferTray = !this.engine?.hasTempTray;
        this.ui.openFailModal(reason, canOfferTray);
      },
    });

    this.scene.bindEngine(this.engine);
    this.ui.renderGameHud(config);

    // 进关后自动用动态手指示范第一步（特别是新手或首次进入关卡时，立刻明白怎么拖/点）
    window.setTimeout(() => {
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
      this.ui.showToast('当前没有空位，试试底部的道具或暂存台！');
    }
  }

  private async handlePowerUp(type: PowerUpType): Promise<void> {
    if (!this.engine || this.engine.finished) return;
    this.audio.playClick();

    const count = this.save.getPowerUpCount(type);
    if (count > 0) {
      this.save.consumePowerUp(type);
      this.executePowerUp(type);
      return;
    }

    // 道具不足时通过激励视频获取
    const labelMap: Record<PowerUpType, string> = {
      magnet: '观看视频领取【强力磁铁】',
      freeze: '观看视频领取【时间冻结 30s】',
      shuffle: '观看视频领取【全部打乱】',
      tray: '观看视频解锁【临时暂存台】',
    };

    this.engine.paused = true;
    const res = await this.platform.showRewardedVideo(type, labelMap[type]);
    if (this.engine) this.engine.paused = false;

    if (res.completed) {
      this.executePowerUp(type);
    } else {
      this.ui.showToast('未看完视频，未能领取道具');
    }
  }

  private executePowerUp(type: PowerUpType): void {
    if (!this.engine) return;
    switch (type) {
      case 'magnet': {
        const res = this.engine.applyMagnet();
        if (!res) this.ui.showToast('当前没有可吸走的组合');
        break;
      }
      case 'freeze': {
        this.engine.applyFreeze();
        this.audio.playIceBreak();
        this.ui.showToast('❄️ 时间已冻结 30 秒！');
        break;
      }
      case 'shuffle': {
        this.engine.applyShuffle();
        this.audio.playShelfSlide();
        this.ui.showToast('🔀 前排商品已重新排列！');
        break;
      }
      case 'tray': {
        this.engine.applyTempTray();
        this.ui.showToast('🧺 底部 3 格临时暂存台已解锁！');
        break;
      }
    }
    this.ui.renderPowerUpButtons(this.engine.hasTempTray);
  }

  private async handleReviveAd(): Promise<void> {
    if (!this.engine) return;
    const res = await this.platform.showRewardedVideo('revive', '看视频续命 60 秒 + 自动清 1 组');
    if (res.completed && this.engine) {
      this.ui.clearModals();
      this.platform.showBanner(false);
      this.engine.applyRevive();
      this.ui.showToast('🔥 续命成功！+60 秒并已清理 1 组');
    } else {
      this.ui.showToast('完整观看视频即可复活继续');
    }
  }

  private async handleTempTrayFromFail(): Promise<void> {
    if (!this.engine) return;
    const res = await this.platform.showRewardedVideo('tray', '看视频解锁底部 3 格临时暂存台');
    if (res.completed && this.engine) {
      this.ui.clearModals();
      this.platform.showBanner(false);
      this.engine.applyTempTray();
      this.ui.showToast('🧺 临时暂存台已解锁，继续理货！');
    }
  }

  private async handleDoubleReward(ev: VictoryEvent): Promise<boolean> {
    const res = await this.platform.showRewardedVideo('doubleReward', '看视频领取双倍金币与星星');
    if (res.completed) {
      this.save.addBonusReward(ev.stars, ev.coins);
      this.audio.playVictory();
      this.ui.showToast(`🎉 额外领取 ⭐+${ev.stars} 🪙+${ev.coins}`);
      return true;
    }
    this.ui.showToast('未看完视频，保留基础奖励');
    return false;
  }

  private async handleNextLevel(): Promise<void> {
    const state = this.save.getState();
    // 连续通关 2 关后在切关间隙克制触发插屏（第 1-3 关禁弹，且全局 90s 冷却）
    if (state.consecutiveWinsSinceInterstitial >= 2) {
      const shown = await this.platform.showInterstitial(this.activeLevelId);
      if (shown) {
        this.save.resetConsecutiveWins();
      }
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
      this.ui.showToast('🎉 新区域已开业！解锁对应 3D 商品');
      this.enterLobby();
    }
  }

  private async handleDailyShare(): Promise<void> {
    if (!this.save.canClaimDailyShareReward()) return;
    const shared = await this.platform.shareToFriend();
    if (shared && this.save.claimDailyShareReward()) {
      this.audio.playUnlock();
      this.ui.showToast('🎁 分享成功！免费获得 1 个强力磁铁');
      this.ui.renderLobby();
    }
  }

  private toggleSound(): void {
    const next = !this.save.getState().soundEnabled;
    this.save.setSoundEnabled(next);
    this.audio.setEnabled(next);
    if (!this.engine) this.ui.renderLobby();
  }

  private toggleHaptics(): void {
    const next = !this.save.getState().hapticsEnabled;
    this.save.setHapticsEnabled(next);
  }
}

new SupermarketSortApp();
