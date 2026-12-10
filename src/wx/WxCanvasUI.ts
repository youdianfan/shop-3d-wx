import * as THREE from 'three';
import { ITEM_CATALOG } from '../assets/itemCatalog';
import type { VictoryEvent } from '../gameplay/GameEngine';
import { SUPERMARKET_ZONES, SaveManager } from '../meta/SaveManager';
import { createOffscreen2DCanvas } from '../platform/canvasFactory';
import type { FailReason, LevelConfig, PowerUpType } from '../types/game';

interface HitRect {
  x: number;
  y: number;
  w: number;
  h: number;
  onClick: () => void;
}

interface FloatingItem {
  x: number;
  y: number;
  text: string;
  color: string;
  age: number;
}

export interface WxUIActions {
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

type ModalType =
  | null
  | { kind: 'pause' }
  | { kind: 'victory'; ev: VictoryEvent; doubled: boolean }
  | { kind: 'fail'; reason: FailReason; canOfferTray: boolean }
  | { kind: 'codex' };

const POWERUP_META: Array<{ type: PowerUpType; icon: string; label: string }> = [
  { type: 'magnet', icon: '🧲', label: '磁铁' },
  { type: 'freeze', icon: '❄️', label: '冻结' },
  { type: 'shuffle', icon: '🔀', label: '打乱' },
  { type: 'tray', icon: '🧺', label: '暂存台' },
];

/**
 * 微信小游戏原生 Canvas 2D UI 渲染层：
 * 通过独立离屏 2D Canvas 绘制全部界面，并作为透明叠加纹理合成到 Three.js 主屏之上。
 * 完全零 DOM / CSS 依赖，直接在微信开发者工具与真机运行。
 */
export class WxCanvasUI {
  private readonly uiCanvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly uiTexture: THREE.CanvasTexture;
  private readonly uiScene = new THREE.Scene();
  private readonly uiCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  private screen: 'lobby' | 'playing' = 'lobby';
  private modal: ModalType = null;
  private levelConfig: LevelConfig | null = null;
  private timeLeft = 120;
  private timeLimit = 120;
  private frozenLeft = 0;
  private combo = 0;
  private hasTempTray = false;

  private toastText: string | null = null;
  private toastExpireAt = 0;
  private readonly floatings: FloatingItem[] = [];
  private hitRects: HitRect[] = [];
  private dirty = true;
  private lastDrawMs = 0;

  constructor(
    private readonly width: number,
    private readonly height: number,
    dpr: number,
    private readonly safeTop: number,
    private readonly safeBottom: number,
    private readonly save: SaveManager,
    private readonly actions: WxUIActions
  ) {
    this.uiCanvas = createOffscreen2DCanvas(Math.round(width * dpr), Math.round(height * dpr));
    this.ctx = this.uiCanvas.getContext('2d')!;
    this.ctx.scale(dpr, dpr);

    this.uiTexture = new THREE.CanvasTexture(this.uiCanvas);
    this.uiTexture.minFilter = THREE.LinearFilter;
    this.uiTexture.magFilter = THREE.LinearFilter;
    this.uiTexture.colorSpace = THREE.SRGBColorSpace;

    const quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.MeshBasicMaterial({
        map: this.uiTexture,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      })
    );
    this.uiScene.add(quad);
  }

  public showLobby(): void {
    this.screen = 'lobby';
    this.modal = null;
    this.dirty = true;
  }

  public showGameHud(config: LevelConfig): void {
    this.screen = 'playing';
    this.levelConfig = config;
    this.timeLeft = config.timeLimitSec;
    this.timeLimit = config.timeLimitSec;
    this.frozenLeft = 0;
    this.combo = 0;
    this.hasTempTray = false;
    this.modal = null;
    this.dirty = true;
  }

  public setTempTrayActive(active: boolean): void {
    this.hasTempTray = active;
    this.dirty = true;
  }

  public updateTimer(timeLeft: number, timeLimit: number, frozenLeft: number): void {
    const prevSec = Math.ceil(this.timeLeft);
    const nextSec = Math.ceil(timeLeft);
    const prevFreeze = Math.ceil(this.frozenLeft);
    const nextFreeze = Math.ceil(frozenLeft);
    this.timeLeft = timeLeft;
    this.timeLimit = timeLimit;
    this.frozenLeft = frozenLeft;
    if (prevSec !== nextSec || prevFreeze !== nextFreeze) {
      this.dirty = true;
    }
  }

  public updateCombo(combo: number): void {
    if (this.combo !== combo) {
      this.combo = combo;
      this.dirty = true;
    }
  }

  public openVictory(ev: VictoryEvent): void {
    this.modal = { kind: 'victory', ev, doubled: false };
    this.dirty = true;
  }

  public openFail(reason: FailReason, canOfferTray: boolean): void {
    this.modal = { kind: 'fail', reason, canOfferTray };
    this.dirty = true;
  }

  public closeModal(): void {
    this.modal = null;
    this.dirty = true;
  }

  public showToast(msg: string): void {
    this.toastText = msg;
    this.toastExpireAt = Date.now() + 2000;
    this.dirty = true;
  }

  public spawnFloatingText(x: number, y: number, text: string, color = '#FF9800'): void {
    this.floatings.push({ x, y, text, color, age: 0 });
    this.dirty = true;
  }

  public markDirty(): void {
    this.dirty = true;
  }

  /** 返回 true 表示点击命中了 UI 按钮（不再穿透给 3D 货架） */
  public handleTap(x: number, y: number): boolean {
    for (let i = this.hitRects.length - 1; i >= 0; i--) {
      const r = this.hitRects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        r.onClick();
        return true;
      }
    }
    // 弹窗打开时拦截一切点击穿透
    return this.modal !== null || this.screen === 'lobby';
  }

  public renderOverlay(renderer: THREE.WebGLRenderer): void {
    const now = Date.now();
    const dt = Math.min(0.05, (now - (this.lastDrawMs || now)) / 1000);
    this.lastDrawMs = now;

    if (this.floatings.length > 0) {
      for (let i = this.floatings.length - 1; i >= 0; i--) {
        this.floatings[i].age += dt;
        if (this.floatings[i].age > 0.95) {
          this.floatings.splice(i, 1);
        }
      }
      this.dirty = true;
    }

    if (this.toastText && now > this.toastExpireAt) {
      this.toastText = null;
      this.dirty = true;
    }

    if (this.dirty) {
      this.redraw();
      this.uiTexture.needsUpdate = true;
      this.dirty = false;
    }

    renderer.render(this.uiScene, this.uiCamera);
  }

  private redraw(): void {
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    ctx.clearRect(0, 0, W, H);
    this.hitRects = [];

    if (this.screen === 'lobby') {
      this.drawLobby(ctx, W, H);
    } else {
      this.drawHud(ctx, W, H);
    }

    // 漂浮连击文字
    for (const f of this.floatings) {
      const t = f.age / 0.95;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t);
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#FFFFFF';
      const fy = f.y - t * 55;
      ctx.strokeText(f.text, f.x, fy);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, fy);
      ctx.restore();
    }

    if (this.modal) {
      this.drawModal(ctx, W, H);
    }

    if (this.toastText) {
      this.drawToast(ctx, W);
    }
  }

  private drawLobby(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    const state = this.save.getState();
    const topY = this.safeTop + 14;

    // 顶部货币与功能按钮
    this.drawPill(ctx, 14, topY, 82, 34, 'rgba(255,255,255,0.86)');
    this.drawText(ctx, `⭐ ${state.stars}`, 55, topY + 17, '#3E2723', 14, true);

    this.drawPill(ctx, 104, topY, 90, 34, 'rgba(255,255,255,0.86)');
    this.drawText(ctx, `🪙 ${state.coins}`, 149, topY + 17, '#3E2723', 14, true);

    // 图鉴按钮 & 音效按钮
    this.drawButton(ctx, W - 96, topY, 38, 34, '📖', 'rgba(255,255,255,0.88)', '#3E2723', 17, () => {
      this.modal = { kind: 'codex' };
      this.dirty = true;
    });
    this.drawButton(
      ctx,
      W - 50,
      topY,
      38,
      34,
      state.soundEnabled ? '🔊' : '🔇',
      'rgba(255,255,255,0.88)',
      '#3E2723',
      17,
      () => this.actions.onToggleSound()
    );

    // 标题
    this.drawText(ctx, '爆款理货员', W / 2, topY + 62, '#4E2A1E', 26, true);
    this.drawText(ctx, '3D 超市三消 · 打造梦想超市', W / 2, topY + 86, '#8D5B4C', 12, true);

    // 底部 4 区域卡片 + 开始按钮
    const botPad = this.safeBottom + 66;
    const playH = 52;
    const playY = H - botPad - playH;

    // 开始按钮 + 每日分享按钮
    const shareW = 112;
    const playW = W - 28 - shareW - 8;
    this.drawButton(
      ctx,
      14,
      playY,
      playW,
      playH,
      `▶ 开始第 ${state.currentLevel} 关`,
      '#FF6B35',
      '#FFFFFF',
      17,
      () => this.actions.onStartLevel(state.currentLevel)
    );

    const canShare = this.save.canClaimDailyShareReward();
    this.drawButton(
      ctx,
      14 + playW + 8,
      playY,
      shareW,
      playH,
      canShare ? '🎁 分享领磁铁' : '✓ 今日已领',
      canShare ? '#FFB300' : '#D7CCC8',
      '#4E2A00',
      12,
      () => {
        if (canShare) this.actions.onShareForMagnet();
      }
    );

    // 4 个区域翻新卡片 (2x2)
    const cardW = (W - 36) / 2;
    const cardH = 66;
    const gridStartY = playY - 12 - cardH * 2 - 8;

    SUPERMARKET_ZONES.forEach((zone, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = 14 + col * (cardW + 8);
      const cy = gridStartY + row * (cardH + 8);
      const unlocked = state.unlockedZones.includes(zone.index);
      const canAfford = state.stars >= zone.costStars;

      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 14, 'rgba(255,255,255,0.88)', unlocked ? '#4CAF50' : '#FFFFFF');
      this.drawText(ctx, zone.name, cx + 10, cy + 18, '#3E2723', 13, true, 'left');
      this.drawText(ctx, zone.subtitle, cx + 10, cy + 36, '#795548', 10, false, 'left');

      if (unlocked) {
        this.drawText(ctx, '✓ 已开业', cx + cardW - 10, cy + 18, '#2E7D32', 11, true, 'right');
      } else {
        this.drawText(ctx, `⭐${zone.costStars}`, cx + cardW - 10, cy + 18, '#E65100', 11, true, 'right');
        this.drawButton(
          ctx,
          cx + 8,
          cy + 44,
          cardW - 16,
          18,
          canAfford ? '一键翻新解锁' : `还差 ${zone.costStars - state.stars} 颗星`,
          canAfford ? '#FFD54F' : '#E0E0E0',
          canAfford ? '#4E2A00' : '#757575',
          10,
          () => {
            if (canAfford) this.actions.onUnlockZone(zone.index);
          }
        );
      }
    });
  }

  private drawHud(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    const topY = this.safeTop + 10;

    // 结霜边框
    if (this.frozenLeft > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(79, 195, 247, 0.72)';
      ctx.lineWidth = 14;
      ctx.strokeRect(0, 0, W, H);
      ctx.restore();
    }

    // 关卡号
    const lvl = this.levelConfig?.levelId ?? 1;
    this.drawPill(ctx, 12, topY, 82, 36, 'rgba(255,255,255,0.88)');
    this.drawText(ctx, `第 ${lvl} 关`, 53, topY + 18, '#3E2723', 14, true);

    // 倒计时条
    const timerX = 102;
    const timerW = W - 156;
    this.drawPill(ctx, timerX, topY, timerW, 36, 'rgba(255,255,255,0.88)');
    const isFrozen = this.frozenLeft > 0;
    const isDanger = !isFrozen && this.timeLeft <= 30;
    const label = isFrozen ? `❄️ ${Math.ceil(this.frozenLeft)}s` : `⏱ ${this.formatTime(this.timeLeft)}`;
    this.drawText(
      ctx,
      label,
      timerX + timerW / 2,
      topY + 13,
      isFrozen ? '#0277BD' : isDanger ? '#D32F2F' : '#3E2723',
      12,
      true
    );
    const pct = Math.max(0, Math.min(1, this.timeLeft / Math.max(1, this.timeLimit)));
    this.drawRoundRect(ctx, timerX + 12, topY + 24, timerW - 24, 6, 3, 'rgba(0,0,0,0.12)');
    this.drawRoundRect(
      ctx,
      timerX + 12,
      topY + 24,
      (timerW - 24) * pct,
      6,
      3,
      isFrozen ? '#29B6F6' : isDanger ? '#EF5350' : '#43A047'
    );

    // 暂停按钮
    this.drawButton(ctx, W - 46, topY, 36, 36, '⏸', 'rgba(255,255,255,0.9)', '#3E2723', 16, () => {
      this.actions.onPauseToggle(true);
      this.modal = { kind: 'pause' };
      this.dirty = true;
    });

    // 连击徽章或教学提示
    if (this.combo >= 2) {
      this.drawPill(ctx, W / 2 - 64, topY + 44, 128, 26, '#FF6B35');
      this.drawText(ctx, `🔥 COMBO x${this.combo}`, W / 2, topY + 57, '#FFFFFF', 13, true);
    } else if (lvl === 1) {
      this.drawPill(ctx, W / 2 - 115, topY + 44, 230, 26, 'rgba(62,39,35,0.78)');
      this.drawText(ctx, '拖拽相同商品凑齐 3 个即可消除！', W / 2, topY + 57, '#FFFFFF', 11, true);
    }

    // 底部 4 个道具按钮
    const barH = 62;
    const barY = H - this.safeBottom - barH - 12;
    const btnW = (W - 24 - 24) / 4;

    POWERUP_META.forEach((meta, idx) => {
      const bx = 12 + idx * (btnW + 8);
      const count = this.save.getPowerUpCount(meta.type);
      const disabledTray = meta.type === 'tray' && this.hasTempTray;

      this.drawButton(
        ctx,
        bx,
        barY,
        btnW,
        barH,
        '',
        disabledTray ? 'rgba(220,220,220,0.7)' : 'rgba(255,252,247,0.92)',
        '#3E2723',
        12,
        () => {
          if (!disabledTray) this.actions.onUsePowerUp(meta.type);
        }
      );

      this.drawText(ctx, meta.icon, bx + btnW / 2, barY + 24, '#3E2723', 22, false);
      this.drawText(ctx, meta.label, bx + btnW / 2, barY + 48, '#3E2723', 11, true);

      // 角标
      const badgeText = disabledTray ? '已用' : count > 0 ? `${count}` : '▶视频';
      const badgeColor = disabledTray ? '#9E9E9E' : count > 0 ? '#2ECC71' : '#FF7043';
      const bw = count > 0 ? 24 : 38;
      this.drawPill(ctx, bx + btnW - bw + 2, barY - 6, bw, 18, badgeColor);
      this.drawText(ctx, badgeText, bx + btnW - bw / 2 + 2, barY + 3, '#FFFFFF', 10, true);
    });
  }

  private drawModal(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    ctx.fillStyle = 'rgba(24, 18, 16, 0.62)';
    ctx.fillRect(0, 0, W, H);

    const cardW = Math.min(320, W - 36);
    const cx = (W - cardW) / 2;

    if (this.modal?.kind === 'pause') {
      const cardH = 260;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9');
      this.drawText(ctx, '游戏暂停', W / 2, cy + 34, '#3E2723', 20, true);

      this.drawButton(ctx, cx + 20, cy + 68, cardW - 40, 44, '继续理货', '#FF6B35', '#FFFFFF', 15, () => {
        this.modal = null;
        this.actions.onPauseToggle(false);
        this.dirty = true;
      });
      this.drawButton(ctx, cx + 20, cy + 124, cardW - 40, 42, '重新挑战本关', '#FFE0B2', '#3E2723', 14, () => {
        this.modal = null;
        this.actions.onRestartLevel();
      });
      this.drawButton(ctx, cx + 20, cy + 178, cardW - 40, 42, '返回超市大厅', '#EFEBE9', '#3E2723', 14, () => {
        this.modal = null;
        this.actions.onReturnLobby();
      });
    } else if (this.modal?.kind === 'victory') {
      const m = this.modal;
      const cardH = 310;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9');
      this.drawText(ctx, `🎉 第 ${m.ev.levelId} 关理货完成！`, W / 2, cy + 34, '#3E2723', 18, true);
      const stars = '⭐'.repeat(m.ev.stars) + '☆'.repeat(3 - m.ev.stars);
      this.drawText(ctx, stars, W / 2, cy + 74, '#FFB300', 28, false);

      const mult = m.doubled ? 2 : 1;
      this.drawRoundRect(ctx, cx + 20, cy + 102, cardW - 40, 40, 12, '#FFF3E0');
      this.drawText(
        ctx,
        `⭐ +${m.ev.stars * mult}   🪙 +${m.ev.coins * mult}`,
        W / 2,
        cy + 122,
        '#3E2723',
        15,
        true
      );

      this.drawButton(
        ctx,
        cx + 20,
        cy + 156,
        cardW - 40,
        42,
        m.doubled ? '✓ 已领取双倍奖励' : '▶ 看视频双倍领取奖励',
        m.doubled ? '#CFD8DC' : '#FFB300',
        '#4E2A00',
        14,
        async () => {
          if (m.doubled) return;
          const ok = await this.actions.onDoubleRewardAd(m.ev);
          if (ok && this.modal?.kind === 'victory') {
            this.modal.doubled = true;
            this.dirty = true;
          }
        }
      );

      this.drawButton(ctx, cx + 20, cy + 208, cardW - 40, 44, '下一关 →', '#FF6B35', '#FFFFFF', 15, () => {
        this.modal = null;
        this.actions.onNextLevel();
      });
      this.drawButton(ctx, cx + 20, cy + 260, cardW - 40, 36, '返回大厅装修超市', '#EFEBE9', '#3E2723', 13, () => {
        this.modal = null;
        this.actions.onReturnLobby();
      });
    } else if (this.modal?.kind === 'fail') {
      const m = this.modal;
      const isDeadlock = m.reason === 'deadlock';
      const cardH = isDeadlock && m.canOfferTray ? 290 : 240;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9');
      this.drawText(ctx, isDeadlock ? '📦 货架已摆满！' : '⏰ 时间到啦！', W / 2, cy + 36, '#3E2723', 20, true);
      this.drawText(ctx, '看视频即可破局续命继续理货！', W / 2, cy + 68, '#795548', 13, false);

      let curY = cy + 96;
      if (isDeadlock && m.canOfferTray) {
        this.drawButton(
          ctx,
          cx + 20,
          curY,
          cardW - 40,
          44,
          '🧺 看视频解锁临时暂存台',
          '#FFB300',
          '#4E2A00',
          14,
          () => this.actions.onUnlockTrayFromFail()
        );
        curY += 54;
      }

      this.drawButton(
        ctx,
        cx + 20,
        curY,
        cardW - 40,
        44,
        '▶ 看视频续命 60 秒',
        '#FF6B35',
        '#FFFFFF',
        15,
        () => this.actions.onReviveAd()
      );
      this.drawButton(ctx, cx + 20, curY + 54, cardW - 40, 40, '放弃并返回大厅', '#EFEBE9', '#3E2723', 14, () => {
        this.modal = null;
        this.actions.onReturnLobby();
      });
    } else if (this.modal?.kind === 'codex') {
      const discovered = new Set(this.save.getState().discoveredItems);
      const cardH = Math.min(460, H - 120);
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9');
      this.drawText(
        ctx,
        `📖 商品图鉴 (${discovered.size}/${ITEM_CATALOG.length})`,
        cx + 18,
        cy + 28,
        '#3E2723',
        16,
        true,
        'left'
      );
      this.drawButton(ctx, cx + cardW - 46, cy + 12, 32, 32, '✕', '#EFEBE9', '#3E2723', 15, () => {
        this.modal = null;
        this.dirty = true;
      });

      const cols = 3;
      const cellW = (cardW - 44) / cols;
      const cellH = 44;
      ITEM_CATALOG.slice(0, 18).forEach((item, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const ix = cx + 14 + col * (cellW + 8);
        const iy = cy + 56 + row * (cellH + 6);
        const seen = discovered.has(item.id);
        this.drawRoundRect(ctx, ix, iy, cellW, cellH, 10, seen ? '#FFF3E0' : '#EEEEEE');
        ctx.fillStyle = seen ? item.primaryColor : '#BDBDBD';
        ctx.beginPath();
        ctx.arc(ix + 16, iy + 22, 9, 0, Math.PI * 2);
        ctx.fill();
        this.drawText(ctx, seen ? item.name.slice(0, 4) : '???', ix + 30, iy + 22, '#3E2723', 10, true, 'left');
      });
    }
  }

  private drawToast(ctx: CanvasRenderingContext2D, W: number): void {
    const text = this.toastText!;
    const tw = Math.min(W - 40, text.length * 14 + 34);
    this.drawPill(ctx, (W - tw) / 2, this.safeTop + 78, tw, 32, 'rgba(38,30,28,0.88)');
    this.drawText(ctx, text, W / 2, this.safeTop + 94, '#FFFFFF', 12, true);
  }

  private drawButton(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    text: string,
    bg: string,
    fg: string,
    fontSize: number,
    onClick: () => void
  ): void {
    this.drawRoundRect(ctx, x, y, w, h, Math.min(16, h / 2), bg);
    if (text) {
      this.drawText(ctx, text, x + w / 2, y + h / 2, fg, fontSize, true);
    }
    this.hitRects.push({ x, y, w, h, onClick });
  }

  private drawPill(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    bg: string
  ): void {
    this.drawRoundRect(ctx, x, y, w, h, h / 2, bg);
  }

  private drawRoundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string,
    stroke?: string
  ): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  private drawText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    color: string,
    size: number,
    bold = false,
    align: CanvasTextAlign = 'center'
  ): void {
    ctx.fillStyle = color;
    ctx.font = `${bold ? 'bold ' : ''}${size}px sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }

  private formatTime(sec: number): string {
    const s = Math.max(0, Math.ceil(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }
}
