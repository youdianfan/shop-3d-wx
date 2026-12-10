import {
  Button,
  Color,
  ImageAsset,
  Label,
  LabelOutline,
  LabelShadow,
  Layers,
  Node,
  Sprite,
  SpriteFrame,
  Texture2D,
  UITransform,
  Vec2,
  Vec3,
  tween,
} from 'cc';
import type { VictoryEvent } from '../gameplay/SortGameEngine';
import { SUPERMARKET_ZONES, SaveStore } from '../meta/SaveStore';
import type { FailReason, LevelConfig, PowerUpType, RewardAdPlacement } from '../types/GameTypes';

export interface CandyUIActions {
  onStartLevel: (levelId: number) => void;
  onUnlockZone: (zoneIndex: number) => void;
  onShareForMagnet: () => void;
  onToggleSound: () => void;
  onUsePowerUp: (type: PowerUpType) => void;
  onPauseToggle: (paused: boolean) => void;
  onReturnLobby: () => void;
  onRestartLevel: () => void;
  onReviveAd: () => void;
  onUnlockTrayFromFail: () => void;
  onDoubleRewardAd: (ev: VictoryEvent) => Promise<boolean>;
  onNextLevel: () => void;
}

const POWERUPS: Array<{ type: PowerUpType; label: string; top: string; bot: string }> = [
  { type: 'magnet', label: '🧲 磁铁', top: '#FF7043', bot: '#D84315' },
  { type: 'freeze', label: '❄️ 冻结', top: '#29B6F6', bot: '#0277BD' },
  { type: 'shuffle', label: '🔀 打乱', top: '#AB47BC', bot: '#6A1B9A' },
  { type: 'tray', label: '🧺 暂存台', top: '#26A69A', bot: '#00695C' },
];

/**
 * 爆款休闲游戏「立体糖果 Q 弹风」Cocos Creator 3.8 UI 构建器
 * - 运行时高清绘制带顶部高光反射、渐变体与 3D 立体底边的按钮/木牌贴图
 * - 带粗描边 LabelOutline + 软阴影 LabelShadow，拒绝扁平简陋感
 */
export class CandyUIBuilder {
  private readonly uiRoot = new Node('CandyUIRoot');
  private readonly modalRoot = new Node('ModalRoot');
  private readonly toastRoot = new Node('ToastRoot');
  private readonly spriteCache = new Map<string, SpriteFrame>();

  private timerLabel: Label | null = null;
  private comboNode: Node | null = null;
  private comboLabel: Label | null = null;

  constructor(
    canvasNode: Node,
    private readonly save: SaveStore,
    private readonly actions: CandyUIActions,
    private readonly setUiBlocksTouch: (block: boolean) => void
  ) {
    this.uiRoot.layer = Layers.Enum.UI_2D;
    this.modalRoot.layer = Layers.Enum.UI_2D;
    this.toastRoot.layer = Layers.Enum.UI_2D;
    canvasNode.addChild(this.uiRoot);
    canvasNode.addChild(this.modalRoot);
    canvasNode.addChild(this.toastRoot);
  }

  /** 绘制高质感 3D 糖果立体按钮/面板 SpriteFrame（含顶部光泽高光 + 立体底边） */
  private makeCandySprite(w: number, h: number, topHex: string, botHex: string, radius = 26, lipHex?: string): SpriteFrame {
    const key = `${w}_${h}_${topHex}_${botHex}_${radius}_${lipHex ?? ''}`;
    const cached = this.spriteCache.get(key);
    if (cached) return cached;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    const lip = lipHex ? 8 : 0;

    const roundPath = (x: number, y: number, rw: number, rh: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + rw, y, x + rw, y + rh, r);
      ctx.arcTo(x + rw, y + rh, x, y + rh, r);
      ctx.arcTo(x, y + rh, x, y, r);
      ctx.arcTo(x, y, x + rw, y, r);
      ctx.closePath();
    };

    // 3D 立体底边阴影厚度
    if (lipHex) {
      roundPath(2, lip, w - 4, h - lip - 2, radius);
      ctx.fillStyle = lipHex;
      ctx.fill();
    }

    // 主体渐变
    roundPath(2, 2, w - 4, h - lip - 4, radius);
    const grad = ctx.createLinearGradient(0, 0, 0, h - lip);
    grad.addColorStop(0, topHex);
    grad.addColorStop(1, botHex);
    ctx.fillStyle = grad;
    ctx.fill();

    // 顶部玻璃糖果高光条
    roundPath(12, 6, w - 24, (h - lip) * 0.36, Math.max(8, radius - 8));
    const shine = ctx.createLinearGradient(0, 6, 0, (h - lip) * 0.42);
    shine.addColorStop(0, 'rgba(255,255,255,0.55)');
    shine.addColorStop(1, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = shine;
    ctx.fill();

    // 亮白外描边
    roundPath(2, 2, w - 4, h - lip - 4, radius);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    ctx.stroke();

    const img = new ImageAsset(canvas);
    const tex = new Texture2D();
    tex.image = img;
    const sf = new SpriteFrame();
    sf.texture = tex;
    this.spriteCache.set(key, sf);
    return sf;
  }

  private createCandyButton(
    text: string,
    w: number,
    h: number,
    topHex: string,
    botHex: string,
    lipHex: string,
    fontSize: number,
    onClick: () => void
  ): Node {
    const node = new Node(`Btn_${text}`);
    node.layer = Layers.Enum.UI_2D;
    node.addComponent(UITransform).setContentSize(w, h);
    const sp = node.addComponent(Sprite);
    sp.spriteFrame = this.makeCandySprite(w, h, topHex, botHex, Math.min(28, h / 2), lipHex);

    const lblNode = new Node('Label');
    lblNode.layer = Layers.Enum.UI_2D;
    lblNode.setPosition(0, 4, 0);
    const lbl = lblNode.addComponent(Label);
    lbl.string = text;
    lbl.fontSize = fontSize;
    lbl.lineHeight = fontSize + 6;
    lbl.isBold = true;
    lbl.color = Color.WHITE;
    const outline = lblNode.addComponent(LabelOutline);
    outline.color = new Color().fromHEX(lipHex);
    outline.width = 3;
    const shadow = lblNode.addComponent(LabelShadow);
    shadow.color = new Color(0, 0, 0, 100);
    shadow.offset = new Vec2(0, -2);
    node.addChild(lblNode);

    const btn = node.addComponent(Button);
    btn.transition = Button.Transition.SCALE;
    btn.zoomScale = 0.93;
    node.on(Button.EventType.CLICK, onClick);
    return node;
  }

  private createSignboard(text: string, w: number, h: number, topHex: string, botHex: string, fontSize = 26): { node: Node; label: Label } {
    const node = new Node('Signboard');
    node.layer = Layers.Enum.UI_2D;
    node.addComponent(UITransform).setContentSize(w, h);
    const sp = node.addComponent(Sprite);
    sp.spriteFrame = this.makeCandySprite(w, h, topHex, botHex, h / 2, '#9C6644');

    const lNode = new Node('Text');
    lNode.layer = Layers.Enum.UI_2D;
    lNode.setPosition(0, 3, 0);
    const label = lNode.addComponent(Label);
    label.string = text;
    label.fontSize = fontSize;
    label.isBold = true;
    label.color = new Color().fromHEX('#4E2A1E');
    node.addChild(lNode);
    return { node, label };
  }

  public renderLobby(): void {
    this.uiRoot.removeAllChildren();
    this.modalRoot.removeAllChildren();
    this.setUiBlocksTouch(true);

    const state = this.save.getState();

    // 顶部货币牌
    const starPill = this.createSignboard(`⭐ ${state.stars}`, 168, 64, '#FFF8E1', '#FFE082', 26);
    starPill.node.setPosition(-255, 575, 0);
    this.uiRoot.addChild(starPill.node);

    const coinPill = this.createSignboard(`🪙 ${state.coins}`, 182, 64, '#FFF8E1', '#FFCC80', 26);
    coinPill.node.setPosition(-65, 575, 0);
    this.uiRoot.addChild(coinPill.node);

    const soundBtn = this.createCandyButton(state.soundEnabled ? '🔊' : '🔇', 76, 66, '#81D4FA', '#29B6F6', '#0277BD', 30, () => {
      this.actions.onToggleSound();
    });
    soundBtn.setPosition(305, 575, 0);
    this.uiRoot.addChild(soundBtn);

    // 顶部招牌标题
    const titleBanner = this.createCandyButton('🛒 爆款理货员 3D', 480, 96, '#FF9E40', '#FF6D00', '#B24300', 40, () => {});
    titleBanner.setPosition(0, 468, 0);
    this.uiRoot.addChild(titleBanner);

    // 4 大区域翻新卡片（底部 2x2）
    SUPERMARKET_ZONES.forEach((zone, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = col === 0 ? -175 : 175;
      const y = row === 0 ? -245 : -355;
      const unlocked = state.unlockedZones.includes(zone.index);
      const canUnlock = !unlocked && state.stars >= zone.costStars;
      const label = unlocked ? `✓ ${zone.name}` : `${zone.name} ⭐${zone.costStars}`;
      const btn = this.createCandyButton(
        label,
        332,
        92,
        unlocked ? '#66BB6A' : canUnlock ? '#FFD54F' : '#ECEFF1',
        unlocked ? '#2E7D32' : canUnlock ? '#FFB300' : '#CFD8DC',
        unlocked ? '#1B5E20' : canUnlock ? '#E65100' : '#90A4AE',
        24,
        () => {
          if (canUnlock) this.actions.onUnlockZone(zone.index);
          else if (!unlocked) this.showToast(`还需要 ${zone.costStars - state.stars} 颗星星解锁`);
        }
      );
      btn.setPosition(x, y, 0);
      this.uiRoot.addChild(btn);
    });

    // 开始游戏主按钮 + 分享领磁铁
    const playBtn = this.createCandyButton(
      `▶ 开始第 ${state.currentLevel} 关`,
      430,
      106,
      '#69F0AE',
      '#00C853',
      '#007A33',
      34,
      () => this.actions.onStartLevel(state.currentLevel)
    );
    playBtn.setPosition(-125, -485, 0);
    this.uiRoot.addChild(playBtn);

    const canShare = this.save.canClaimDailyShare();
    const shareBtn = this.createCandyButton(
      canShare ? '🎁 分享领磁铁' : '✓ 今日已领',
      228,
      106,
      canShare ? '#FFD54F' : '#CFD8DC',
      canShare ? '#FF9800' : '#B0BEC5',
      canShare ? '#BF360C' : '#78909C',
      22,
      () => {
        if (canShare) this.actions.onShareForMagnet();
      }
    );
    shareBtn.setPosition(222, -485, 0);
    this.uiRoot.addChild(shareBtn);
  }

  public renderGameHud(config: LevelConfig, hasTempTray: boolean): void {
    this.uiRoot.removeAllChildren();
    this.modalRoot.removeAllChildren();
    this.setUiBlocksTouch(false);

    // 顶部关卡牌 + 倒计时牌 + 暂停
    const lvlSign = this.createSignboard(`第 ${config.levelId} 关`, 176, 68, '#FFF8E1', '#FFE082', 26);
    lvlSign.node.setPosition(-255, 575, 0);
    this.uiRoot.addChild(lvlSign.node);

    const timerSign = this.createSignboard(`⏱ ${this.fmtTime(config.timeLimitSec)}`, 290, 68, '#FFFFFF', '#E3F2FD', 26);
    timerSign.node.setPosition(0, 575, 0);
    this.timerLabel = timerSign.label;
    this.uiRoot.addChild(timerSign.node);

    const pauseBtn = this.createCandyButton('⏸', 78, 68, '#FFCC80', '#FB8C00', '#BF360C', 28, () => {
      this.actions.onPauseToggle(true);
      this.openPauseModal();
    });
    pauseBtn.setPosition(305, 575, 0);
    this.uiRoot.addChild(pauseBtn);

    // 连击徽章
    const combo = this.createSignboard('🔥 COMBO x2', 260, 56, '#FFD54F', '#FF7043', 26);
    combo.node.setPosition(0, 496, 0);
    combo.node.active = false;
    this.comboNode = combo.node;
    this.comboLabel = combo.label;
    this.uiRoot.addChild(combo.node);

    // 底部 4 个立体糖果道具按钮
    POWERUPS.forEach((p, idx) => {
      const x = -255 + idx * 170;
      const count = this.save.getPowerUpCount(p.type);
      const disabled = p.type === 'tray' && hasTempTray;
      const text = disabled ? '已开启' : `${p.label}\n${count > 0 ? `x${count}` : '▶视频'}`;
      const btn = this.createCandyButton(
        text,
        156,
        112,
        disabled ? '#CFD8DC' : p.top,
        disabled ? '#B0BEC5' : p.bot,
        '#4E342E',
        21,
        () => {
          if (!disabled) this.actions.onUsePowerUp(p.type);
        }
      );
      btn.setPosition(x, -545, 0);
      this.uiRoot.addChild(btn);
    });
  }

  public updateTimer(left: number, frozenLeft: number): void {
    if (!this.timerLabel) return;
    this.timerLabel.string = frozenLeft > 0 ? `❄️ 冻结 ${Math.ceil(frozenLeft)}s` : `⏱ ${this.fmtTime(left)}`;
  }

  public updateCombo(combo: number): void {
    if (!this.comboNode || !this.comboLabel) return;
    if (combo >= 2) {
      this.comboNode.active = true;
      this.comboLabel.string = `🔥 COMBO x${combo}`;
      this.comboNode.setScale(1.25, 1.25, 1);
      tween(this.comboNode).to(0.22, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' }).start();
    } else {
      this.comboNode.active = false;
    }
  }

  public openPauseModal(): void {
    this.modalRoot.removeAllChildren();
    this.setUiBlocksTouch(true);
    const panel = this.createModalPanel('游戏暂停', 560, 460);

    const b1 = this.createCandyButton('继续理货', 420, 86, '#69F0AE', '#00C853', '#007A33', 30, () => {
      this.modalRoot.removeAllChildren();
      this.setUiBlocksTouch(false);
      this.actions.onPauseToggle(false);
    });
    b1.setPosition(0, 60, 0);
    const b2 = this.createCandyButton('重新挑战本关', 420, 82, '#FFD54F', '#FFB300', '#E65100', 28, () => {
      this.modalRoot.removeAllChildren();
      this.actions.onRestartLevel();
    });
    b2.setPosition(0, -45, 0);
    const b3 = this.createCandyButton('返回超市大厅', 420, 82, '#ECEFF1', '#CFD8DC', '#78909C', 28, () => {
      this.modalRoot.removeAllChildren();
      this.actions.onReturnLobby();
    });
    b3.setPosition(0, -145, 0);

    panel.addChild(b1);
    panel.addChild(b2);
    panel.addChild(b3);
  }

  public openVictoryModal(ev: VictoryEvent): void {
    this.modalRoot.removeAllChildren();
    this.setUiBlocksTouch(true);
    const panel = this.createModalPanel(`🎉 第 ${ev.levelId} 关理货完成！`, 600, 560);

    const starRow = this.createSignboard(
      `${'⭐'.repeat(ev.stars)}${'☆'.repeat(3 - ev.stars)}   🪙 +${ev.coins}`,
      480,
      78,
      '#FFF8E1',
      '#FFE082',
      30
    );
    starRow.node.setPosition(0, 115, 0);
    panel.addChild(starRow.node);

    let doubled = false;
    const dblBtn = this.createCandyButton('▶ 看视频双倍领取奖励', 460, 88, '#FFD54F', '#FF9800', '#BF360C', 28, async () => {
      if (doubled) return;
      const ok = await this.actions.onDoubleRewardAd(ev);
      if (ok) {
        doubled = true;
        starRow.label.string = `${'⭐'.repeat(ev.stars)} x2   🪙 +${ev.coins * 2}`;
      }
    });
    dblBtn.setPosition(0, 5, 0);

    const nextBtn = this.createCandyButton('下一关 →', 460, 92, '#69F0AE', '#00C853', '#007A33', 32, () => {
      this.modalRoot.removeAllChildren();
      this.actions.onNextLevel();
    });
    nextBtn.setPosition(0, -105, 0);

    const lobbyBtn = this.createCandyButton('返回大厅装修超市', 460, 76, '#ECEFF1', '#CFD8DC', '#78909C', 26, () => {
      this.modalRoot.removeAllChildren();
      this.actions.onReturnLobby();
    });
    lobbyBtn.setPosition(0, -205, 0);

    panel.addChild(dblBtn);
    panel.addChild(nextBtn);
    panel.addChild(lobbyBtn);
  }

  public openFailModal(reason: FailReason, canOfferTray: boolean): void {
    this.modalRoot.removeAllChildren();
    this.setUiBlocksTouch(true);
    const title = reason === 'deadlock' ? '📦 货架已摆满！' : '⏰ 时间到啦！';
    const panel = this.createModalPanel(title, 600, canOfferTray && reason === 'deadlock' ? 540 : 440);

    let y = reason === 'deadlock' && canOfferTray ? 85 : 45;
    if (reason === 'deadlock' && canOfferTray) {
      const trayBtn = this.createCandyButton('🧺 看视频解锁临时暂存台', 460, 88, '#FFD54F', '#FF9800', '#BF360C', 27, () => {
        this.modalRoot.removeAllChildren();
        this.actions.onUnlockTrayFromFail();
      });
      trayBtn.setPosition(0, y, 0);
      panel.addChild(trayBtn);
      y -= 105;
    }

    const revBtn = this.createCandyButton('▶ 看视频续命 60 秒', 460, 92, '#FF7043', '#E64A19', '#9E2A00', 30, () => {
      this.modalRoot.removeAllChildren();
      this.actions.onReviveAd();
    });
    revBtn.setPosition(0, y, 0);

    const backBtn = this.createCandyButton('放弃并返回大厅', 460, 78, '#ECEFF1', '#CFD8DC', '#78909C', 26, () => {
      this.modalRoot.removeAllChildren();
      this.actions.onReturnLobby();
    });
    backBtn.setPosition(0, y - 105, 0);

    panel.addChild(revBtn);
    panel.addChild(backBtn);
  }

  /** Cocos 预览模式 3 秒模拟激励视频弹窗 */
  public openMockRewardAd(placement: RewardAdPlacement): Promise<boolean> {
    return new Promise((resolve) => {
      this.modalRoot.removeAllChildren();
      this.setUiBlocksTouch(true);
      const panel = this.createModalPanel(`模拟激励视频 (${placement})`, 580, 420);

      let sec = 3;
      const tip = this.createSignboard(`观看广告中... ${sec}s`, 440, 76, '#263238', '#37474F', 28);
      tip.label.color = new Color().fromHEX('#FFD54F');
      tip.node.setPosition(0, 45, 0);
      panel.addChild(tip.node);

      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        clearInterval(timer);
        this.modalRoot.removeAllChildren();
        this.setUiBlocksTouch(false);
        resolve(ok);
      };

      const closeBtn = this.createCandyButton('中途关闭', 210, 84, '#ECEFF1', '#CFD8DC', '#78909C', 26, () => finish(false));
      closeBtn.setPosition(-120, -110, 0);
      const claimBtn = this.createCandyButton('领取奖励', 220, 84, '#69F0AE', '#00C853', '#007A33', 26, () => {
        if (sec <= 0) finish(true);
      });
      claimBtn.setPosition(120, -110, 0);
      panel.addChild(closeBtn);
      panel.addChild(claimBtn);

      const timer = setInterval(() => {
        sec -= 1;
        tip.label.string = sec <= 0 ? '✓ 已看完，可领取奖励' : `观看广告中... ${sec}s`;
        if (sec <= 0) clearInterval(timer);
      }, 1000);
    });
  }

  private createModalPanel(title: string, w: number, h: number): Node {
    const mask = new Node('ModalMask');
    mask.layer = Layers.Enum.UI_2D;
    mask.addComponent(UITransform).setContentSize(900, 1800);
    const msp = mask.addComponent(Sprite);
    msp.spriteFrame = this.makeCandySprite(64, 64, 'rgba(20,14,12,0.65)', 'rgba(20,14,12,0.65)', 0);
    this.modalRoot.addChild(mask);

    const card = new Node('ModalCard');
    card.layer = Layers.Enum.UI_2D;
    card.addComponent(UITransform).setContentSize(w, h);
    const csp = card.addComponent(Sprite);
    csp.spriteFrame = this.makeCandySprite(w, h, '#FFFDF7', '#FFF0D6', 36, '#D7B18A');
    mask.addChild(card);

    const header = this.createCandyButton(title, w - 70, 84, '#FF9E40', '#FF6D00', '#B24300', 30, () => {});
    header.setPosition(0, h / 2 - 20, 0);
    card.addChild(header);

    card.setScale(0.82, 0.82, 1);
    tween(card).to(0.24, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' }).start();
    return card;
  }

  public showToast(msg: string): void {
    this.toastRoot.removeAllChildren();
    const toast = this.createSignboard(msg, Math.min(640, msg.length * 30 + 90), 68, '#3E2723', '#261815', 24);
    toast.label.color = Color.WHITE;
    toast.node.setPosition(0, 410, 0);
    this.toastRoot.addChild(toast.node);
    tween(toast.node)
      .delay(1.8)
      .to(0.25, { scale: new Vec3(0.01, 0.01, 1) })
      .call(() => toast.node.destroy())
      .start();
  }

  private fmtTime(sec: number): string {
    const s = Math.max(0, Math.ceil(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
}
