import { _decorator, Camera, Component, Node, Vec3 } from 'cc';
import { SoundEngine } from './audio/SoundEngine';
import { SortGameEngine, type VictoryEvent } from './gameplay/SortGameEngine';
import { generateAntiDeadlockLevel } from './level/AntiDeadlockGenerator';
import { getLevelConfig } from './level/LevelConfigTable';
import { SaveStore } from './meta/SaveStore';
import { PlatformBridge } from './platform/PlatformBridge';
import type { PowerUpType } from './types/GameTypes';
import { CandyUIBuilder } from './ui/CandyUIBuilder';
import { Supermarket3DView } from './view/Supermarket3DView';

const { ccclass, property } = _decorator;

@ccclass('MainGameController')
export class MainGameController extends Component {
  @property(Camera)
  public mainCamera: Camera | null = null;

  @property(Node)
  public uiCanvasNode: Node | null = null;

  private readonly platform = new PlatformBridge();
  private readonly save = new SaveStore(this.platform);
  private readonly sound = new SoundEngine();

  private view3D!: Supermarket3DView;
  private ui!: CandyUIBuilder;
  private engine: SortGameEngine | null = null;
  private activeLevelId = 1;

  public async start(): Promise<void> {
    this.sound.setEnabled(this.save.getState().soundEnabled);

    const cam = this.mainCamera ?? this.node.scene?.getComponentInChildren(Camera);
    const canvas = this.uiCanvasNode ?? this.node.scene?.getChildByName('Canvas');
    if (!cam || !canvas) return;

    this.ui = new CandyUIBuilder(
      canvas,
      this.save,
      {
        onStartLevel: (lvl) => this.startLevel(lvl),
        onUnlockZone: (z) => this.unlockZone(z),
        onShareForMagnet: () => this.handleDailyShare(),
        onToggleSound: () => this.toggleSound(),
        onUsePowerUp: (type) => this.handlePowerUp(type),
        onPauseToggle: (paused) => {
          if (this.engine) this.engine.paused = paused;
        },
        onReturnLobby: () => this.giveUpToLobby(),
        onRestartLevel: () => this.startLevel(this.activeLevelId),
        onReviveAd: () => this.handleRevive(),
        onUnlockTrayFromFail: () => this.handleUnlockTrayFromFail(),
        onDoubleRewardAd: (ev) => this.handleDoubleReward(ev),
        onNextLevel: () => this.handleNextLevel(),
      },
      (block) => {
        if (this.view3D) this.view3D.uiBlocksTouch = block;
      }
    );

    this.view3D = new Supermarket3DView(
      this.node,
      cam,
      this.sound,
      this.platform,
      () => {
        if (this.engine) this.engine.idleSeconds = 0;
      },
      (_wp: Vec3, text: string) => {
        this.ui.showToast(text);
      }
    );

    await this.view3D.preloadAllModels();
    this.enterLobby();
  }

  public update(dt: number): void {
    this.view3D?.update(dt);
  }

  private enterLobby(): void {
    this.engine = null;
    this.view3D.showLobby(this.save.getState().unlockedZones);
    this.ui.renderLobby();
    this.platform.showBanner(true);
  }

  private startLevel(levelId: number): void {
    this.sound.playClick();
    this.activeLevelId = Math.max(1, levelId);
    const config = getLevelConfig(this.activeLevelId);
    this.platform.showBanner(false);

    const { shelves, usedItemIds } = generateAntiDeadlockLevel(config, this.save.getState().unlockedZones);
    this.save.discoverItems(usedItemIds);

    this.engine = new SortGameEngine(config, shelves, {
      onStateChanged: () => this.view3D.syncItems(false),
      onMatch: (ev) => {
        this.sound.playMatch(ev.combo);
        this.platform.vibrateShort(ev.combo >= 3 ? 'medium' : 'light');
        this.view3D.playMatchFx(ev.shelfId, ev.combo, ev.pointsEarned);
      },
      onLayerAdvanced: (shelfId) => {
        this.sound.playSlide();
        this.view3D.syncItems(true, shelfId);
      },
      onIceBroken: () => this.sound.playIceBreak(),
      onShelfUnlocked: () => this.sound.playUnlock(),
      onMysteryRevealed: () => this.sound.playUnlock(),
      onTimerTick: (left, _limit, frozen) => this.ui.updateTimer(left, frozen),
      onComboChanged: (combo) => this.ui.updateCombo(combo),
      onTrayAdded: () => {
        this.sound.playUnlock();
        this.view3D.syncItems(false);
        this.ui.renderGameHud(config, true);
      },
      onVictory: (ev) => {
        this.sound.playVictory();
        this.save.recordLevelWin(ev.levelId, ev.stars, ev.coins);
        this.platform.showBanner(true);
        this.ui.openVictoryModal(ev);
      },
      onFail: (reason) => {
        this.sound.playFail();
        this.ui.openFailModal(reason, !this.engine?.hasTempTray);
      },
    });

    this.view3D.bindEngine(this.engine);
    this.ui.renderGameHud(config, false);
  }

  private async handlePowerUp(type: PowerUpType): Promise<void> {
    if (!this.engine || this.engine.finished) return;
    this.sound.playClick();

    if (this.save.getPowerUpCount(type) > 0) {
      this.save.consumePowerUp(type);
      this.applyPowerUp(type);
      return;
    }

    this.engine.paused = true;
    const ok = await this.platform.showRewardedVideo(type, (p) => this.ui.openMockRewardAd(p));
    if (this.engine) this.engine.paused = false;
    if (ok) this.applyPowerUp(type);
  }

  private applyPowerUp(type: PowerUpType): void {
    if (!this.engine) return;
    if (type === 'magnet') this.engine.applyMagnet();
    else if (type === 'freeze') {
      this.engine.applyFreeze();
      this.sound.playIceBreak();
    } else if (type === 'shuffle') {
      this.engine.applyShuffle();
      this.sound.playSlide();
    } else if (type === 'tray') {
      this.engine.applyTempTray();
    }
    this.ui.renderGameHud(this.engine.config, this.engine.hasTempTray);
  }

  private async handleRevive(): Promise<void> {
    if (!this.engine) return;
    const ok = await this.platform.showRewardedVideo('revive', (p) => this.ui.openMockRewardAd(p));
    if (ok && this.engine) {
      this.platform.showBanner(false);
      this.engine.applyRevive();
      this.ui.renderGameHud(this.engine.config, this.engine.hasTempTray);
    }
  }

  private async handleUnlockTrayFromFail(): Promise<void> {
    if (!this.engine) return;
    const ok = await this.platform.showRewardedVideo('tray', (p) => this.ui.openMockRewardAd(p));
    if (ok && this.engine) {
      this.platform.showBanner(false);
      this.engine.applyTempTray();
    }
  }

  private async handleDoubleReward(ev: VictoryEvent): Promise<boolean> {
    const ok = await this.platform.showRewardedVideo('doubleReward', (p) => this.ui.openMockRewardAd(p));
    if (ok) {
      this.save.addBonusReward(ev.stars, ev.coins);
      this.sound.playVictory();
    }
    return ok;
  }

  private async handleNextLevel(): Promise<void> {
    if (this.save.getState().consecutiveWinsSinceInterstitial >= 2) {
      const shown = await this.platform.showInterstitial(this.activeLevelId);
      if (shown) this.save.resetConsecutiveWins();
    }
    this.startLevel(this.activeLevelId + 1);
  }

  private async giveUpToLobby(): Promise<void> {
    if (this.engine) await this.platform.showInterstitial(this.activeLevelId);
    this.enterLobby();
  }

  private unlockZone(idx: number): void {
    if (this.save.unlockZone(idx)) {
      this.sound.playVictory();
      this.enterLobby();
    }
  }

  private async handleDailyShare(): Promise<void> {
    if (!this.save.canClaimDailyShare()) return;
    const ok = await this.platform.shareToFriend();
    if (ok && this.save.claimDailyShare()) {
      this.sound.playUnlock();
      this.ui.renderLobby();
      this.ui.showToast('🎁 分享成功！免费领取 1 个强力磁铁');
    }
  }

  private toggleSound(): void {
    const next = !this.save.getState().soundEnabled;
    this.save.setSoundEnabled(next);
    this.sound.setEnabled(next);
    if (!this.engine) this.ui.renderLobby();
  }
}
