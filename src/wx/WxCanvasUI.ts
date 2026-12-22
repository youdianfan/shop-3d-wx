import * as THREE from 'three';
import { ITEM_CATALOG } from '../assets/itemCatalog';
import { drawItemCodexIcon } from '../assets/itemIcons';
import type { GuidedMoveScreen } from '../core/SceneManager';
import type { VictoryEvent } from '../gameplay/GameEngine';
import { SUPERMARKET_ZONES, SaveManager } from '../meta/SaveManager';
import { createOffscreen2DCanvas } from '../platform/canvasFactory';
import { WX_RELEASE_CONFIG } from '../platform/wxConfig';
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
  onRequestHint: () => void;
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
  | { kind: 'codex'; page: number }
  | { kind: 'howto' }
  | { kind: 'ageRating' };

const POWERUP_META: Array<{ type: PowerUpType; icon: string; label: string; bg: string }> = [
  { type: 'magnet', icon: '🧲', label: '强力磁铁', bg: '#EF5350' },
  { type: 'freeze', icon: '❄️', label: '时间冻结', bg: '#29B6F6' },
  { type: 'shuffle', icon: '🔀', label: '全部打乱', bg: '#AB47BC' },
  { type: 'tray', icon: '🧺', label: '暂存台', bg: '#26A69A' },
];

/**
 * 微信小游戏原生 Canvas 2D UI 渲染层（符合微信提审规范）：
 * - 自动避让右上角微信系统胶囊（menuBottom）
 * - 内置《健康游戏忠告》与可点击的 CADPA 8+ 适龄提示弹窗
 * - 完整同步 H5 端：动态手指箭头指引、💡提示、? 玩法卡、30 件商品分页图鉴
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

  private guidedMove: GuidedMoveScreen | null = null;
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
    private readonly menuBottom: number,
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

  /** 顶部栏安全起始 Y：严格避开微信右上角胶囊和刘海安全区 */
  private get topBarY(): number {
    return Math.max(this.safeTop + 8, this.menuBottom + 8);
  }

  public showLobby(): void {
    this.screen = 'lobby';
    this.modal = null;
    this.guidedMove = null;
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

  public showHandGuide(move: GuidedMoveScreen): void {
    this.guidedMove = move;
    this.dirty = true;
  }

  public hideHandGuide(): void {
    if (this.guidedMove) {
      this.guidedMove = null;
      this.dirty = true;
    }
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

  public openPause(): void {
    this.modal = { kind: 'pause' };
    this.dirty = true;
  }

  public openVictory(ev: VictoryEvent): void {
    this.guidedMove = null;
    this.modal = { kind: 'victory', ev, doubled: false };
    this.dirty = true;
  }

  public openFail(reason: FailReason, canOfferTray: boolean): void {
    this.guidedMove = null;
    this.modal = { kind: 'fail', reason, canOfferTray };
    this.dirty = true;
  }

  public closeModal(): void {
    this.modal = null;
    this.dirty = true;
  }

  public showToast(msg: string): void {
    this.toastText = msg;
    this.toastExpireAt = Date.now() + 2200;
    this.dirty = true;
  }

  public spawnFloatingText(x: number, y: number, text: string, color = '#FF9800'): void {
    this.floatings.push({ x, y, text, color, age: 0 });
    this.dirty = true;
  }

  public markDirty(): void {
    this.dirty = true;
  }

  public handleTap(x: number, y: number): boolean {
    for (let i = this.hitRects.length - 1; i >= 0; i--) {
      const r = this.hitRects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        try {
          r.onClick();
        } catch (err) {
          console.error('[WxCanvasUI] tap handler error:', err);
        }
        return true;
      }
    }
    return this.modal !== null || this.screen === 'lobby';
  }

  public renderOverlay(renderer: THREE.WebGLRenderer): void {
    const now = Date.now();
    const dt = Math.min(0.05, (now - (this.lastDrawMs || now)) / 1000);
    this.lastDrawMs = now;

    if (this.floatings.length > 0) {
      for (let i = this.floatings.length - 1; i >= 0; i--) {
        this.floatings[i].age += dt;
        if (this.floatings[i].age > 0.95) this.floatings.splice(i, 1);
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
      if (this.guidedMove && !this.modal) {
        this.drawGuidedMove(ctx, W, H, this.guidedMove);
      }
    }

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
    const topY = this.topBarY;

    // 顶部货币与功能按钮（已整体避让微信右上角胶囊）
    this.drawPill(ctx, 14, topY, 80, 34, 'rgba(255,255,255,0.92)');
    this.drawText(ctx, `⭐ ${state.stars}`, 54, topY + 17, '#4A2311', 14, true);

    this.drawPill(ctx, 102, topY, 88, 34, 'rgba(255,255,255,0.92)');
    this.drawText(ctx, `🪙 ${state.coins}`, 146, topY + 17, '#4A2311', 14, true);

    // CADPA 8+ 适龄提示图标（微信提审必查，可点击看说明）
    this.drawButton(ctx, W - 142, topY, 38, 34, WX_RELEASE_CONFIG.compliance.ageRating, '#2ECC71', '#FFFFFF', 13, () => {
      this.modal = { kind: 'ageRating' };
      this.dirty = true;
    });
    this.drawButton(ctx, W - 96, topY, 38, 34, '📖', 'rgba(255,255,255,0.92)', '#4A2311', 16, () => {
      this.modal = { kind: 'codex', page: 0 };
      this.dirty = true;
    });
    this.drawButton(
      ctx,
      W - 50,
      topY,
      38,
      34,
      state.soundEnabled ? '🔊' : '🔇',
      'rgba(255,255,255,0.92)',
      '#4A2311',
      16,
      () => this.actions.onToggleSound()
    );

    // 招牌标题（与微信注册名保持完全一致，确保小游戏备案与提审一次通过）
    const plaqueW = Math.min(276, W - 40);
    this.drawRoundRect(ctx, (W - plaqueW) / 2, topY + 46, plaqueW, 56, 18, '#FF7043', '#FFE082');
    this.drawText(ctx, '温馨货架理货员', W / 2, topY + 66, '#FFFFFF', 22, true);
    this.drawText(ctx, '暖心超市货架整理三消', W / 2, topY + 89, '#FFE082', 11, true);

    // 底部《健康游戏忠告》（微信审核硬性要求）
    const healthH = 34;
    const bannerOffset = WX_RELEASE_CONFIG.adEnabled ? 58 : 8;
    const healthY = H - this.safeBottom - bannerOffset - healthH;
    this.drawText(ctx, WX_RELEASE_CONFIG.compliance.healthAdviceLines[0], W / 2, healthY + 8, '#7D4C32', 9, false);
    this.drawText(ctx, WX_RELEASE_CONFIG.compliance.healthAdviceLines[1], W / 2, healthY + 22, '#7D4C32', 9, false);

    // 开始按钮 + 推荐好友按钮（柔和非诱导文案）
    const playH = 50;
    const playY = healthY - 10 - playH;
    const shareW = 108;
    const playW = W - 28 - shareW - 8;

    this.drawButton(ctx, 14, playY, playW, playH, `▶ 开始第 ${state.currentLevel} 关`, '#00C853', '#FFFFFF', 17, () => {
      this.actions.onStartLevel(state.currentLevel);
    });

    const canShare = this.save.canClaimDailyShareReward();
    this.drawButton(
      ctx,
      14 + playW + 8,
      playY,
      shareW,
      playH,
      canShare ? '🎁 推荐好友' : '✓ 已推荐',
      canShare ? '#FFB300' : '#D7CCC8',
      '#4E2A00',
      13,
      () => {
        if (canShare) this.actions.onShareForMagnet();
      }
    );

    // 4 个区域翻新卡片 (2x2)
    const cardW = (W - 36) / 2;
    const cardH = 62;
    const gridStartY = playY - 10 - cardH * 2 - 8;

    SUPERMARKET_ZONES.forEach((zone, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = 14 + col * (cardW + 8);
      const cy = gridStartY + row * (cardH + 8);
      const unlocked = state.unlockedZones.includes(zone.index);
      const canAfford = state.stars >= zone.costStars;

      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 14, 'rgba(255,252,245,0.92)', unlocked ? '#4CAF50' : '#FFFFFF');
      this.drawText(ctx, zone.name, cx + 10, cy + 16, '#4A2311', 13, true, 'left');
      this.drawText(ctx, zone.subtitle, cx + 10, cy + 33, '#7D4C32', 10, false, 'left');

      if (unlocked) {
        this.drawText(ctx, '✓ 已开业', cx + cardW - 10, cy + 16, '#2E7D32', 11, true, 'right');
      } else {
        this.drawText(ctx, `⭐${zone.costStars}`, cx + cardW - 10, cy + 16, '#E65100', 11, true, 'right');
        this.drawButton(
          ctx,
          cx + 8,
          cy + 41,
          cardW - 16,
          17,
          canAfford ? '一键翻新开业' : `还差 ${zone.costStars - state.stars} 颗星`,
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
    const topY = this.topBarY;

    if (this.frozenLeft > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(79, 195, 247, 0.72)';
      ctx.lineWidth = 12;
      ctx.strokeRect(0, 0, W, H);
      ctx.restore();
    }

    const lvl = this.levelConfig?.levelId ?? 1;
    this.drawPill(ctx, 10, topY, 68, 34, 'rgba(255,255,255,0.92)');
    this.drawText(ctx, `第${lvl}关`, 44, topY + 17, '#4A2311', 13, true);

    // 倒计时条 + 右侧 3 个功能键（💡 / ? / ⏸）
    const rightBlockW = 122;
    const timerX = 84;
    const timerW = Math.max(96, W - timerX - rightBlockW - 12);
    this.drawPill(ctx, timerX, topY, timerW, 34, 'rgba(255,255,255,0.92)');
    const isFrozen = this.frozenLeft > 0;
    const isDanger = !isFrozen && this.timeLeft <= 30;
    const label = isFrozen ? `❄️ ${Math.ceil(this.frozenLeft)}s` : `⏱ ${this.formatTime(this.timeLeft)}`;
    this.drawText(
      ctx,
      label,
      timerX + timerW / 2,
      topY + 12,
      isFrozen ? '#0277BD' : isDanger ? '#D32F2F' : '#4A2311',
      12,
      true
    );
    const pct = Math.max(0, Math.min(1, this.timeLeft / Math.max(1, this.timeLimit)));
    this.drawRoundRect(ctx, timerX + 10, topY + 23, timerW - 20, 6, 3, 'rgba(93,46,20,0.16)');
    this.drawRoundRect(
      ctx,
      timerX + 10,
      topY + 23,
      (timerW - 20) * pct,
      6,
      3,
      isFrozen ? '#29B6F6' : isDanger ? '#EF5350' : '#00C853'
    );

    const btnY = topY;
    this.drawButton(ctx, W - 124, btnY, 34, 34, '💡', 'rgba(255,255,255,0.94)', '#4A2311', 15, () => {
      this.actions.onRequestHint();
    });
    this.drawButton(ctx, W - 85, btnY, 34, 34, '?', 'rgba(255,255,255,0.94)', '#4A2311', 16, () => {
      this.actions.onPauseToggle(true);
      this.modal = { kind: 'howto' };
      this.dirty = true;
    });
    this.drawButton(ctx, W - 46, btnY, 36, 34, '⏸', 'rgba(255,255,255,0.94)', '#4A2311', 15, () => {
      this.actions.onPauseToggle(true);
      this.modal = { kind: 'pause' };
      this.dirty = true;
    });

    if (this.combo >= 2) {
      this.drawPill(ctx, W / 2 - 64, topY + 40, 128, 24, '#FF6B35');
      this.drawText(ctx, `🔥 COMBO x${this.combo}`, W / 2, topY + 52, '#FFFFFF', 12, true);
    } else {
      const tipW = Math.min(W - 24, 290);
      this.drawPill(ctx, (W - tipW) / 2, topY + 40, tipW, 24, 'rgba(94,52,26,0.82)');
      this.drawText(ctx, '亮色前排可拖/点选 · 绿色「+」空位可放', W / 2, topY + 52, '#FFF8E7', 11, true);
    }

    // 底部柔和奶油道具坞 + 4 个彩色道具键
    const barH = 66;
    const barY = H - this.safeBottom - barH - 12;
    this.drawRoundRect(ctx, 8, barY - 8, W - 16, barH + 16, 22, 'rgba(255,250,242,0.92)', '#FFFFFF');

    const btnW = (W - 28 - 24) / 4;
    const freeTag = WX_RELEASE_CONFIG.adEnabled ? '▶视频' : '免费';

    POWERUP_META.forEach((meta, idx) => {
      const bx = 14 + idx * (btnW + 8);
      const count = this.save.getPowerUpCount(meta.type);
      const disabledTray = meta.type === 'tray' && this.hasTempTray;

      this.drawButton(
        ctx,
        bx,
        barY,
        btnW,
        barH,
        '',
        disabledTray ? '#CFD8DC' : meta.bg,
        '#FFFFFF',
        12,
        () => {
          if (!disabledTray) this.actions.onUsePowerUp(meta.type);
        }
      );

      this.drawText(ctx, meta.icon, bx + btnW / 2, barY + 25, '#FFFFFF', 22, false);
      this.drawText(ctx, meta.label, bx + btnW / 2, barY + 50, '#FFFFFF', 10, true);

      const badgeText = disabledTray ? '已开' : count > 0 ? `${count}` : freeTag;
      const badgeColor = disabledTray ? '#78909C' : count > 0 ? '#2ECC71' : '#FF8F00';
      const bw = count > 0 ? 22 : 34;
      this.drawPill(ctx, bx + btnW - bw + 2, barY - 6, bw, 18, badgeColor);
      this.drawText(ctx, badgeText, bx + btnW - bw / 2 + 2, barY + 3, '#FFFFFF', 10, true);
    });
  }

  /** 在微信 Canvas 2D 叠加层绘制绿色虚线箭头与推荐步骤提示 */
  private drawGuidedMove(ctx: CanvasRenderingContext2D, W: number, H: number, move: GuidedMoveScreen): void {
    ctx.save();
    ctx.strokeStyle = '#69F0AE';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(move.fromX, move.fromY);
    ctx.lineTo(move.toX, move.toY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 起点金圈 & 终点绿圈
    ctx.fillStyle = 'rgba(255, 224, 102, 0.32)';
    ctx.strokeStyle = '#FFE066';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(move.fromX, move.fromY, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(105, 240, 174, 0.32)';
    ctx.strokeStyle = '#69F0AE';
    ctx.beginPath();
    ctx.arc(move.toX, move.toY, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    this.drawText(ctx, '👆', (move.fromX + move.toX) / 2, (move.fromY + move.toY) / 2, '#FFFFFF', 26, false);

    const bw = Math.min(W - 24, 320);
    const by = H - this.safeBottom - 122;
    this.drawPill(ctx, (W - bw) / 2, by, bw, 28, 'rgba(74,38,18,0.92)');
    this.drawText(ctx, `💡 把【${move.itemName}】拖到绿色「+」空位`, W / 2, by + 14, '#FFFFFF', 11, true);
    ctx.restore();
  }

  private drawModal(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    ctx.fillStyle = 'rgba(24, 16, 12, 0.65)';
    ctx.fillRect(0, 0, W, H);

    const cardW = Math.min(330, W - 32);
    const cx = (W - cardW) / 2;
    const adLabelPrefix = WX_RELEASE_CONFIG.adEnabled ? '▶ 看视频' : '✨ 免费';

    if (this.modal?.kind === 'pause') {
      const cardH = 260;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9', '#E8C59E');
      this.drawText(ctx, '游戏暂停', W / 2, cy + 34, '#4A2311', 20, true);
      this.drawButton(ctx, cx + 20, cy + 68, cardW - 40, 44, '▶ 继续理货', '#00C853', '#FFFFFF', 15, () => {
        this.modal = null;
        this.actions.onPauseToggle(false);
        this.dirty = true;
      });
      this.drawButton(ctx, cx + 20, cy + 124, cardW - 40, 42, '重新挑战本关', '#FFE082', '#4A2311', 14, () => {
        this.modal = null;
        this.actions.onRestartLevel();
      });
      this.drawButton(ctx, cx + 20, cy + 178, cardW - 40, 42, '返回超市大厅', '#EFEBE9', '#4A2311', 14, () => {
        this.modal = null;
        this.actions.onReturnLobby();
      });
    } else if (this.modal?.kind === 'howto') {
      const cardH = 340;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9', '#E8C59E');
      this.drawText(ctx, '📖 3 秒学会怎么玩', W / 2, cy + 32, '#4A2311', 19, true);

      this.drawRoundRect(ctx, cx + 16, cy + 58, cardW - 32, 68, 12, '#E8F5E9');
      this.drawText(ctx, '✅ 可以移动：最前排亮色商品', cx + 26, cy + 78, '#2E7D32', 13, true, 'left');
      this.drawText(ctx, '按住拖到绿色「+」空位，或先点商品再点空位', cx + 26, cy + 104, '#4A2311', 11, false, 'left');

      this.drawRoundRect(ctx, cx + 16, cy + 136, cardW - 32, 68, 12, '#FFEBEE');
      this.drawText(ctx, '⛔ 暂不可动：暗色后排 / 冰块 / 铁链', cx + 26, cy + 156, '#C62828', 13, true, 'left');
      this.drawText(ctx, '清空本格前排自动滑出后排，消除相邻即可破冰', cx + 26, cy + 182, '#4A2311', 11, false, 'left');

      this.drawRoundRect(ctx, cx + 16, cy + 214, cardW - 32, 52, 12, '#FFF3E0');
      this.drawText(ctx, '🎉 同格凑齐 3 个相同商品立刻消除！', W / 2, cy + 240, '#E65100', 13, true);

      this.drawButton(ctx, cx + 24, cy + 280, cardW - 48, 44, '明白啦，马上试一手！', '#00C853', '#FFFFFF', 15, () => {
        this.modal = null;
        this.actions.onPauseToggle(false);
        this.actions.onRequestHint();
        this.dirty = true;
      });
    } else if (this.modal?.kind === 'ageRating') {
      const cardH = 310;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9', '#2ECC71');
      this.drawText(ctx, WX_RELEASE_CONFIG.compliance.ageTitle, W / 2, cy + 32, '#2E7D32', 17, true);
      let y = cy + 68;
      for (const line of WX_RELEASE_CONFIG.compliance.ageDetails) {
        y = this.drawWrappedText(ctx, line, cx + 18, y, cardW - 36, 17, '#4A2311', 12) + 8;
      }
      this.drawButton(ctx, cx + 40, cy + cardH - 56, cardW - 80, 40, '我知道了', '#2ECC71', '#FFFFFF', 14, () => {
        this.modal = null;
        this.dirty = true;
      });
    } else if (this.modal?.kind === 'victory') {
      const m = this.modal;
      const cardH = 310;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9', '#E8C59E');
      this.drawText(ctx, `🎉 第 ${m.ev.levelId} 关理货完成！`, W / 2, cy + 34, '#4A2311', 18, true);
      this.drawText(ctx, '⭐'.repeat(m.ev.stars) + '☆'.repeat(3 - m.ev.stars), W / 2, cy + 74, '#FFB300', 28, false);

      const mult = m.doubled ? 2 : 1;
      this.drawRoundRect(ctx, cx + 20, cy + 102, cardW - 40, 40, 12, '#FFF3E0');
      this.drawText(ctx, `⭐ +${m.ev.stars * mult}   🪙 +${m.ev.coins * mult}`, W / 2, cy + 122, '#4A2311', 15, true);

      this.drawButton(
        ctx,
        cx + 20,
        cy + 156,
        cardW - 40,
        42,
        m.doubled ? '✓ 已领取双倍奖励' : `${adLabelPrefix}双倍领取奖励`,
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

      this.drawButton(ctx, cx + 20, cy + 208, cardW - 40, 44, '下一关 →', '#00C853', '#FFFFFF', 15, () => {
        this.modal = null;
        this.actions.onNextLevel();
      });
      this.drawButton(ctx, cx + 20, cy + 260, cardW - 40, 36, '返回大厅装修超市', '#EFEBE9', '#4A2311', 13, () => {
        this.modal = null;
        this.actions.onReturnLobby();
      });
    } else if (this.modal?.kind === 'fail') {
      const m = this.modal;
      const isDeadlock = m.reason === 'deadlock';
      const cardH = isDeadlock && m.canOfferTray ? 290 : 240;
      const cy = (H - cardH) / 2;
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 22, '#FFFDF9', '#E8C59E');
      this.drawText(ctx, isDeadlock ? '📦 货架已摆满！' : '⏰ 时间到啦！', W / 2, cy + 36, '#4A2311', 20, true);
      this.drawText(ctx, '续命 60 秒并自动清走 1 组商品继续挑战！', W / 2, cy + 68, '#7D4C32', 12, false);

      let curY = cy + 96;
      if (isDeadlock && m.canOfferTray) {
        this.drawButton(
          ctx,
          cx + 20,
          curY,
          cardW - 40,
          44,
          `${adLabelPrefix}解锁 3 格临时暂存台`,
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
        `${adLabelPrefix}续命 60 秒`,
        '#FF7043',
        '#FFFFFF',
        15,
        () => this.actions.onReviveAd()
      );
      this.drawButton(ctx, cx + 20, curY + 54, cardW - 40, 40, '放弃并返回大厅', '#EFEBE9', '#4A2311', 14, () => {
        this.modal = null;
        this.actions.onReturnLobby();
      });
    } else if (this.modal?.kind === 'codex') {
      const page = this.modal.page;
      const pageSize = 9;
      const totalPages = Math.ceil(ITEM_CATALOG.length / pageSize);
      const discovered = new Set(this.save.getState().discoveredItems);
      const cardH = Math.min(488, H - 110);
      const cy = (H - cardH) / 2;

      // 收藏册卡片主体
      this.drawRoundRect(ctx, cx, cy, cardW, cardH, 24, '#FFFBF4', '#E5BC8A');
      // 暖橙色顶部丝带栏
      this.drawRoundRect(ctx, cx + 10, cy + 10, cardW - 20, 46, 16, '#FF8A4C');
      this.drawText(ctx, '📖 超市商品图鉴', cx + 24, cy + 33, '#FFFFFF', 17, true, 'left');
      this.drawButton(ctx, cx + cardW - 46, cy + 17, 32, 32, '✕', 'rgba(255,255,255,0.9)', '#4A2311', 15, () => {
        this.modal = null;
        this.dirty = true;
      });

      // 收集进度条
      const progY = cy + 64;
      const progW = cardW - 32;
      this.drawText(
        ctx,
        `已收集 ${discovered.size} / ${ITEM_CATALOG.length} 种精选商品`,
        cx + 16,
        progY + 6,
        '#7D4C32',
        11,
        true,
        'left'
      );
      const pct = Math.min(1, discovered.size / ITEM_CATALOG.length);
      this.drawRoundRect(ctx, cx + 16, progY + 18, progW, 8, 4, '#EFE2D1');
      if (pct > 0) {
        this.drawRoundRect(ctx, cx + 16, progY + 18, Math.max(12, progW * pct), 8, 4, '#FFB300');
      }

      // 3x3 精致收藏卡网格（已发现彩色高光插画 / 未发现高级灰剪影预览图）
      const cols = 3;
      const gap = 9;
      const cellW = (cardW - 32 - gap * 2) / cols;
      const gridTop = progY + 34;
      const availH = cardH - (gridTop - cy) - 56;
      const cellH = Math.min(104, Math.floor((availH - gap * 2) / 3));
      const slice = ITEM_CATALOG.slice(page * pageSize, (page + 1) * pageSize);

      slice.forEach((item, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const ix = cx + 16 + col * (cellW + gap);
        const iy = gridTop + row * (cellH + gap);
        const seen = discovered.has(item.id);

        if (seen) {
          this.drawRoundRect(ctx, ix, iy, cellW, cellH, 14, '#FFFDF9', '#F0C892');
          // 柔和背景光晕
          ctx.fillStyle = 'rgba(255, 224, 150, 0.25)';
          ctx.beginPath();
          ctx.arc(ix + cellW / 2, iy + cellH * 0.42, Math.min(cellW, cellH) * 0.28, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // 未解锁：柔和灰底 + 虚线边框 + 灰色商品外形剪影预览图
          this.drawRoundRect(ctx, ix, iy, cellW, cellH, 14, '#F1F3F6', '#D5DBE2');
        }

        const iconSize = Math.min(cellW * 0.62, cellH * 0.56);
        drawItemCodexIcon(ctx, item, ix + cellW / 2, iy + cellH * 0.42, iconSize, !seen);

        // 底部名称条
        const nameY = iy + cellH - 14;
        this.drawText(
          ctx,
          seen ? item.name.slice(0, 5) : '未解锁',
          ix + cellW / 2,
          nameY,
          seen ? '#4A2311' : '#949CA6',
          11,
          seen
        );
      });

      // 分页栏（完整查看 30 种商品）
      const footY = cy + cardH - 44;
      this.drawButton(
        ctx,
        cx + 16,
        footY,
        88,
        32,
        '← 上一页',
        page > 0 ? '#FFD54F' : '#ECEFF1',
        page > 0 ? '#4A2311' : '#9E9E9E',
        12,
        () => {
          if (page > 0) {
            this.modal = { kind: 'codex', page: page - 1 };
            this.dirty = true;
          }
        }
      );
      this.drawText(ctx, `${page + 1} / ${totalPages}`, W / 2, footY + 16, '#7D4C32', 13, true);
      this.drawButton(
        ctx,
        cx + cardW - 104,
        footY,
        88,
        32,
        '下一页 →',
        page < totalPages - 1 ? '#FFD54F' : '#ECEFF1',
        page < totalPages - 1 ? '#4A2311' : '#9E9E9E',
        12,
        () => {
          if (page < totalPages - 1) {
            this.modal = { kind: 'codex', page: page + 1 };
            this.dirty = true;
          }
        }
      );
    }
  }

  private drawWrappedText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number,
    color: string,
    fontSize: number
  ): number {
    ctx.fillStyle = color;
    ctx.font = `${fontSize}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    let line = '';
    let curY = y;
    for (const ch of text) {
      if (ctx.measureText(line + ch).width > maxWidth) {
        ctx.fillText(line, x, curY);
        line = ch;
        curY += lineHeight;
      } else {
        line += ch;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  private drawToast(ctx: CanvasRenderingContext2D, W: number): void {
    const text = this.toastText!;
    const tw = Math.min(W - 30, text.length * 13 + 34);
    const ty = this.topBarY + 72;
    this.drawPill(ctx, (W - tw) / 2, ty, tw, 32, 'rgba(62,32,16,0.92)');
    this.drawText(ctx, text, W / 2, ty + 16, '#FFFFFF', 12, true);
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
    if (text) this.drawText(ctx, text, x + w / 2, y + h / 2, fg, fontSize, true);
    this.hitRects.push({ x, y, w, h, onClick });
  }

  private drawPill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, bg: string): void {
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
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
}
