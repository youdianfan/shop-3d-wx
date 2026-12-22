import { ITEM_CATALOG } from '../assets/itemCatalog';
import { drawItemCodexIcon } from '../assets/itemIcons';
import type { GuidedMoveScreen } from '../core/SceneManager';
import type { VictoryEvent } from '../gameplay/GameEngine';
import { SUPERMARKET_ZONES, SaveManager } from '../meta/SaveManager';
import { WX_RELEASE_CONFIG } from '../platform/wxConfig';
import type { FailReason, LevelConfig, PowerUpType } from '../types/game';

export interface UIActions {
  onStartLevel: (levelId: number) => void;
  onUnlockZone: (zoneIndex: number) => void;
  onShareForMagnet: () => void;
  onToggleSound: () => void;
  onToggleHaptics: () => void;
  onUsePowerUp: (type: PowerUpType) => void;
  onPauseToggle: (paused: boolean) => void;
  onRequestHint: () => void;
  onReturnLobby: () => void;
  onRestartLevel: () => void;
  onReviveAd: () => void;
  onUnlockTrayFromFail: () => void;
  onDoubleRewardAd: (ev: VictoryEvent) => Promise<boolean>;
  onNextLevel: () => void;
  onCodexOpenChanged: (open: boolean) => void;
}

const ICONS = {
  star: `<svg viewBox="0 0 24 24" class="svg-ico"><path fill="#FFD54F" stroke="#B26A00" stroke-width="1.6" stroke-linejoin="round" d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>`,
  coin: `<svg viewBox="0 0 24 24" class="svg-ico"><circle cx="12" cy="12" r="9.5" fill="#FFCA28" stroke="#B26A00" stroke-width="1.8"/><circle cx="12" cy="12" r="6.5" fill="#FFE082" stroke="#D48806" stroke-width="1.2"/><text x="12" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#A65E00">¥</text></svg>`,
  clock: `<svg viewBox="0 0 24 24" class="svg-ico"><circle cx="12" cy="13" r="8.5" fill="#FFF8E1" stroke="#BF360C" stroke-width="2"/><path stroke="#BF360C" stroke-width="2.2" stroke-linecap="round" d="M12 8.5V13l3 2M9 2.5h6"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" class="svg-ico"><rect x="6" y="4.5" width="4.5" height="15" rx="2" fill="#5D2E14"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="2" fill="#5D2E14"/></svg>`,
  book: `<svg viewBox="0 0 24 24" class="svg-ico"><path fill="#FF8F00" stroke="#5D2E14" stroke-width="1.6" d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><path fill="#FFF8E1" d="M7 5.5h10.5v11.5H7z"/><path stroke="#5D2E14" stroke-width="1.6" d="M9.5 9h5.5M9.5 12.5h4"/></svg>`,
  soundOn: `<svg viewBox="0 0 24 24" class="svg-ico"><path fill="#5D2E14" d="M4 9v6h4l5 4.5V4.5L8 9H4z"/><path fill="none" stroke="#5D2E14" stroke-width="2" stroke-linecap="round" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`,
  soundOff: `<svg viewBox="0 0 24 24" class="svg-ico"><path fill="#5D2E14" d="M4 9v6h4l5 4.5V4.5L8 9H4z"/><path stroke="#D32F2F" stroke-width="2.2" stroke-linecap="round" d="M16 9l5 6M21 9l-5 6"/></svg>`,
  magnet: `<svg viewBox="0 0 36 36" class="svg-pup"><path fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="butt" d="M9 10v10a9 9 0 0 0 18 0V10"/><path fill="none" stroke="#FFEBEE" stroke-width="4" d="M9 10v4M27 10v4"/><rect x="5.5" y="7" width="7" height="5.5" rx="1.5" fill="#ECEFF1" stroke="#5D2E14" stroke-width="1.3"/><rect x="23.5" y="7" width="7" height="5.5" rx="1.5" fill="#ECEFF1" stroke="#5D2E14" stroke-width="1.3"/><path stroke="#FFE066" stroke-width="2.2" stroke-linecap="round" d="M18 3v4M13 4.5l1.5 2.8M23 4.5l-1.5 2.8"/></svg>`,
  freeze: `<svg viewBox="0 0 36 36" class="svg-pup"><g stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"><path d="M18 4v28M6 11l24 14M30 11L6 25"/><path d="M15 7l3 3 3-3M15 29l3-3 3 3M8 15l4-1-1-4M28 21l-4 1 1 4M28 15l-4-1 1-4M8 21l4 1-1 4"/></g><circle cx="18" cy="18" r="3.5" fill="#E1F5FE"/></svg>`,
  shuffle: `<svg viewBox="0 0 36 36" class="svg-pup"><path fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M6 12h6c4 0 6 12 11 12h6M6 24h6c4 0 6-12 11-12h6"/><path fill="#FFFFFF" d="M27 7.5l6 4.5-6 4.5zM27 19.5l6 4.5-6 4.5z"/></svg>`,
  tray: `<svg viewBox="0 0 36 36" class="svg-pup"><path fill="#FFF8E1" stroke="#FFFFFF" stroke-width="2" d="M6 16h24l-2.5 12a3 3 0 0 1-3 2.5h-13a3 3 0 0 1-3-2.5L6 16z"/><rect x="4" y="13" width="28" height="4.5" rx="2.2" fill="#FFE082"/><path fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" d="M12 13l4-6M24 13l-4-6"/></svg>`,
};

const POWERUP_META: Array<{ type: PowerUpType; icon: string; label: string; theme: string }> = [
  { type: 'magnet', icon: ICONS.magnet, label: '强力磁铁', theme: 'pup-red' },
  { type: 'freeze', icon: ICONS.freeze, label: '时间冻结', theme: 'pup-blue' },
  { type: 'shuffle', icon: ICONS.shuffle, label: '全部打乱', theme: 'pup-purple' },
  { type: 'tray', icon: ICONS.tray, label: '暂存台', theme: 'pup-teal' },
];

export class UIManager {
  private readonly frostOverlay: HTMLDivElement;
  private readonly guideOverlay: HTMLDivElement;
  private timerTextEl: HTMLElement | null = null;
  private timerFillEl: HTMLElement | null = null;
  private timerHeaderEl: HTMLElement | null = null;
  private comboBadgeEl: HTMLElement | null = null;
  private powerUpButtons = new Map<PowerUpType, HTMLButtonElement>();

  constructor(
    private readonly uiLayer: HTMLElement,
    private readonly fxLayer: HTMLElement,
    private readonly modalLayer: HTMLElement,
    private readonly save: SaveManager,
    private readonly actions: UIActions
  ) {
    this.frostOverlay = document.createElement('div');
    this.frostOverlay.className = 'frost-overlay';
    this.guideOverlay = document.createElement('div');
    this.guideOverlay.className = 'guide-overlay hidden';
    this.fxLayer.appendChild(this.frostOverlay);
    this.fxLayer.appendChild(this.guideOverlay);
  }

  /** 在屏幕上画出从「可拖商品」到「绿色+空位」的动态手指引导动画！ */
  public showHandGuide(move: GuidedMoveScreen): void {
    const dx = move.toX - move.fromX;
    const dy = move.toY - move.fromY;
    this.guideOverlay.classList.remove('hidden');
    this.guideOverlay.innerHTML = `
      <svg class="guide-svg" width="100%" height="100%">
        <defs>
          <marker id="guide-arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#69F0AE" />
          </marker>
        </defs>
        <line x1="${move.fromX}" y1="${move.fromY}" x2="${move.toX}" y2="${move.toY}"
          stroke="#69F0AE" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"
          marker-end="url(#guide-arrow)" />
        <circle cx="${move.fromX}" cy="${move.fromY}" r="22" fill="rgba(255,224,102,0.32)" stroke="#FFE066" stroke-width="3.5" />
        <circle cx="${move.toX}" cy="${move.toY}" r="22" fill="rgba(105,240,174,0.32)" stroke="#69F0AE" stroke-width="3.5" />
      </svg>
      <div class="guide-hand" style="left:${move.fromX}px;top:${move.fromY}px;--dx:${dx}px;--dy:${dy}px;">👆</div>
      <div class="guide-banner">💡 把亮色【${move.itemName}】拖到绿色「+」空位（或点选再点空位）</div>
    `;
  }

  public hideHandGuide(): void {
    this.guideOverlay.classList.add('hidden');
    this.guideOverlay.innerHTML = '';
  }

  public showToast(message: string): void {
    const el = document.createElement('div');
    el.className = 'toast-pill';
    el.textContent = message;
    this.fxLayer.appendChild(el);
    window.setTimeout(() => el.remove(), 2100);
  }

  public spawnFloatingText(x: number, y: number, text: string, color = '#FFD54F'): void {
    const el = document.createElement('div');
    el.className = 'floating-text';
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = color;
    this.fxLayer.appendChild(el);
    window.setTimeout(() => el.remove(), 980);
  }

  public setFrostActive(active: boolean): void {
    this.frostOverlay.classList.toggle('active', active);
  }

  public clearModals(): void {
    this.modalLayer.innerHTML = '';
  }

  // ==================== 豪华精品超市大厅 UI ====================

  public renderLobby(): void {
    this.setFrostActive(false);
    this.hideHandGuide();
    this.clearModals();
    const state = this.save.getState();

    const zoneCardsHtml = SUPERMARKET_ZONES.map((z) => {
      const unlocked = state.unlockedZones.includes(z.index);
      const canAfford = state.stars >= z.costStars;
      return `
        <div class="zone-card ${unlocked ? 'unlocked' : ''}">
          <div class="zone-card-head">
            <span>${z.name}</span>
            ${
              unlocked
                ? `<span class="zone-badge-ok">✓ 已开业</span>`
                : `<span class="zone-cost">${ICONS.star} ${z.costStars}</span>`
            }
          </div>
          <div class="zone-card-sub">${z.subtitle}</div>
          ${
            unlocked
              ? ''
              : `<button class="zone-unlock-btn" data-unlock-zone="${z.index}" ${
                  canAfford ? '' : 'disabled'
                }>${canAfford ? '✨ 一键翻新开业' : `还差 ${z.costStars - state.stars} 颗星`}</button>`
          }
        </div>
      `;
    }).join('');

    const canShare = this.save.canClaimDailyShareReward();

    this.uiLayer.innerHTML = `
      <div class="lobby-screen">
        <div class="ui-constrain">
          <div class="lobby-header">
            <div class="currency-group">
              <div class="candy-pill currency-pill">${ICONS.star}<span>${state.stars}</span></div>
              <div class="candy-pill currency-pill">${ICONS.coin}<span>${state.coins}</span></div>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="icon-btn age-badge-btn" data-role="age" title="CADPA 适龄提示">${WX_RELEASE_CONFIG.compliance.ageRating}</button>
              <button class="icon-btn" data-role="codex" title="商品图鉴">${ICONS.book}</button>
              <button class="icon-btn" data-role="sound" title="音效开关">${
                state.soundEnabled ? ICONS.soundOn : ICONS.soundOff
              }</button>
            </div>
          </div>

          <div class="lobby-title-block">
            <div class="title-plaque">
              <div class="lobby-title">温馨货架理货员</div>
              <div class="lobby-subtitle">暖心超市货架整理三消</div>
            </div>
          </div>
        </div>

        <div class="ui-constrain lobby-bottom">
          <div class="zones-strip">${zoneCardsHtml}</div>
          <div class="lobby-cta-row">
            <button class="btn-primary play-btn shine-sweep" data-role="play">
              ▶ 开始第 ${state.currentLevel} 关
            </button>
            <button class="btn-gold share-btn" data-role="share" ${canShare ? '' : 'disabled'}>
              ${canShare ? '🎁 推荐好友' : '✓ 今日已推'}
            </button>
          </div>
          <div class="health-advice">
            ${WX_RELEASE_CONFIG.compliance.healthAdviceLines[0]}<br/>
            ${WX_RELEASE_CONFIG.compliance.healthAdviceLines[1]}
          </div>
        </div>
      </div>
    `;

    this.uiLayer.querySelector('[data-role="age"]')?.addEventListener('click', () => {
      this.openAgeRatingModal();
    });

    this.uiLayer.querySelector('[data-role="play"]')?.addEventListener('click', () => {
      this.actions.onStartLevel(state.currentLevel);
    });
    this.uiLayer.querySelector('[data-role="share"]')?.addEventListener('click', () => {
      this.actions.onShareForMagnet();
    });
    this.uiLayer.querySelector('[data-role="sound"]')?.addEventListener('click', () => {
      this.actions.onToggleSound();
    });
    this.uiLayer.querySelector('[data-role="codex"]')?.addEventListener('click', () => {
      this.openCodexModal();
    });
    this.uiLayer.querySelectorAll<HTMLButtonElement>('[data-unlock-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.unlockZone || '0', 10);
        this.actions.onUnlockZone(idx);
      });
    });
  }

  // ==================== 局内沉浸式全屏 HUD ====================

  public renderGameHud(config: LevelConfig): void {
    this.clearModals();
    this.powerUpButtons.clear();

    const tagLabel =
      config.difficultyTag === 'tutorial'
        ? '教学'
        : config.difficultyTag === 'hard'
          ? '困难'
          : config.difficultyTag === 'bonus'
            ? '爽关'
            : '';

    const mechanicsHint =
      config.levelId === 1
        ? '亮色前排可拖/点选 · 绿色「+」空位可放'
        : config.levelId === 2
          ? '清空前排 3 格，暗色后排自动补位！'
          : config.levelId === 5
            ? '❄️ 冰冻商品暂不可动，消相邻货架破冰！'
            : config.levelId === 12
              ? '🔒 铁链货架需累计消除指定组数解锁！'
              : config.levelId === 20
                ? '顶部传送带持续循环移动，眼疾手快！'
                : config.levelId === 30
                  ? '拖拽盲盒或消除旁边即可揭晓真身！'
                  : '亮色前排可拖 · 绿色「+」可放 · 冰块/后排不可动';

    this.uiLayer.innerHTML = `
      <div class="hud-screen">
        <div class="ui-constrain hud-top">
          <div class="hud-row">
            <div class="candy-pill level-pill">
              <span>第${config.levelId}关</span>
              ${tagLabel ? `<span class="diff-tag ${config.difficultyTag}">${tagLabel}</span>` : ''}
            </div>
            <div class="candy-pill timer-wrap">
              <div class="timer-header" data-role="timer-header">
                <span class="timer-left-label">${ICONS.clock}</span>
                <span data-role="timer-text">${this.formatTime(config.timeLimitSec)}</span>
              </div>
              <div class="timer-track">
                <div class="timer-fill" data-role="timer-fill"></div>
              </div>
            </div>
            <button class="icon-btn hint-top-btn" data-role="hint" title="演示一步怎么移">💡</button>
            <button class="icon-btn help-top-btn" data-role="help" title="怎么玩说明">?</button>
            <button class="icon-btn" data-role="pause" title="暂停">${ICONS.pause}</button>
          </div>

          <div class="hud-sub-row">
            <div class="combo-badge" data-role="combo-badge">🔥 COMBO x2</div>
            ${mechanicsHint ? `<div class="tutorial-tip" data-role="tut-tip">${mechanicsHint}</div>` : ''}
          </div>
        </div>

        <div class="ui-constrain">
          <div class="powerup-bar" data-role="powerup-bar"></div>
        </div>
      </div>
    `;

    this.timerHeaderEl = this.uiLayer.querySelector('[data-role="timer-header"]');
    this.timerTextEl = this.uiLayer.querySelector('[data-role="timer-text"]');
    this.timerFillEl = this.uiLayer.querySelector('[data-role="timer-fill"]');
    this.comboBadgeEl = this.uiLayer.querySelector('[data-role="combo-badge"]');

    this.uiLayer.querySelector('[data-role="hint"]')?.addEventListener('click', () => {
      this.actions.onRequestHint();
    });
    this.uiLayer.querySelector('[data-role="help"]')?.addEventListener('click', () => {
      this.actions.onPauseToggle(true);
      this.openHowToPlayModal();
    });
    this.uiLayer.querySelector('[data-role="pause"]')?.addEventListener('click', () => {
      this.actions.onPauseToggle(true);
      this.openPauseModal();
    });

    this.renderPowerUpButtons(false);
  }

  public openHowToPlayModal(): void {
    this.hideHandGuide();
    this.modalLayer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-ribbon">📖 3 秒学会怎么玩</div>
          <div class="howto-list">
            <div class="howto-item ok">
              <div class="howto-tag green">✅ 可以移动</div>
              <div class="howto-desc"><b>最前排亮色商品</b>（鼠标移上去会浮起发亮）：<br/>方式 1：按住直接拖到绿色「<b>+</b>」空位<br/>方式 2：轻点选中它，再点任意绿色「<b>+</b>」空位！</div>
            </div>
            <div class="howto-item no">
              <div class="howto-tag red">⛔ 暂不可动</div>
              <div class="howto-desc"><b>暗色后排商品</b>（需清空本格前排 3 格才会滑出）<br/><b>❄️ 冰块商品</b>（消除旁边货架自动碎冰）<br/><b>🔒 铁链货架</b>（累计消除指定组数解锁）</div>
            </div>
            <div class="howto-item win">
              <div class="howto-tag gold">🎉 三消规则</div>
              <div class="howto-desc">把 <b>3 个完全相同的商品</b> 放到同一个货架格，立刻消除！清空所有货架即可通关！</div>
            </div>
          </div>
          <button class="btn-primary" data-role="gotit">明白啦，马上试一手！</button>
        </div>
      </div>
    `;
    this.modalLayer.querySelector('[data-role="gotit"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onPauseToggle(false);
      this.actions.onRequestHint();
    });
  }

  public renderPowerUpButtons(hasTempTray: boolean): void {
    const bar = this.uiLayer.querySelector('[data-role="powerup-bar"]');
    if (!bar) return;
    bar.innerHTML = '';
    this.powerUpButtons.clear();

    for (const meta of POWERUP_META) {
      const count = this.save.getPowerUpCount(meta.type);
      const btn = document.createElement('button');
      const disabledTray = meta.type === 'tray' && hasTempTray;
      btn.className = `powerup-btn ${meta.theme} ${disabledTray ? 'used' : ''}`;
      if (disabledTray) btn.disabled = true;

      const badgeHtml =
        disabledTray
          ? `<span class="powerup-badge done">已开启</span>`
          : count > 0
            ? `<span class="powerup-badge">${count}</span>`
            : `<span class="powerup-badge ad">▶ 视频</span>`;

      btn.innerHTML = `
        ${badgeHtml}
        <span class="powerup-icon">${meta.icon}</span>
        <span class="powerup-label">${meta.label}</span>
      `;
      btn.addEventListener('click', () => {
        if (!disabledTray) this.actions.onUsePowerUp(meta.type);
      });
      bar.appendChild(btn);
      this.powerUpButtons.set(meta.type, btn);
    }
  }

  public updateTimer(timeLeft: number, timeLimit: number, frozenLeft: number, idleSeconds: number): void {
    if (!this.timerTextEl || !this.timerFillEl || !this.timerHeaderEl) return;
    const isFrozen = frozenLeft > 0;
    const isDanger = !isFrozen && timeLeft <= 30;

    this.timerTextEl.textContent = isFrozen
      ? `❄️ ${Math.ceil(frozenLeft)}s`
      : this.formatTime(Math.ceil(timeLeft));

    const pct = Math.max(0, Math.min(100, (timeLeft / Math.max(1, timeLimit)) * 100));
    this.timerFillEl.style.width = `${pct}%`;

    this.timerHeaderEl.classList.toggle('danger', isDanger);
    this.timerHeaderEl.classList.toggle('frozen', isFrozen);
    this.timerFillEl.classList.toggle('danger', isDanger);
    this.timerFillEl.classList.toggle('frozen', isFrozen);
    this.setFrostActive(isFrozen);

    const magnetBtn = this.powerUpButtons.get('magnet');
    if (magnetBtn) magnetBtn.classList.toggle('hint-wiggle', idleSeconds >= 8);
    const freezeBtn = this.powerUpButtons.get('freeze');
    if (freezeBtn) freezeBtn.classList.toggle('hint-pulse', isDanger);
  }

  public updateCombo(combo: number): void {
    if (!this.comboBadgeEl) return;
    const tutTip = this.uiLayer.querySelector<HTMLElement>('[data-role="tut-tip"]');
    if (combo >= 2) {
      this.comboBadgeEl.textContent = `🔥 COMBO x${combo}`;
      this.comboBadgeEl.classList.add('visible');
      if (tutTip) tutTip.style.display = 'none';
    } else {
      this.comboBadgeEl.classList.remove('visible');
    }
  }

  // ==================== 商业糖果弹窗 ====================

  public openPauseModal(): void {
    const state = this.save.getState();
    this.modalLayer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-ribbon">游戏暂停</div>
          <div class="modal-actions">
            <button class="btn-primary" data-role="resume">▶ 继续理货</button>
            <button class="btn-secondary" data-role="sound">音效：${state.soundEnabled ? '开启' : '关闭'}</button>
            <button class="btn-secondary" data-role="haptics">震动：${state.hapticsEnabled ? '开启' : '关闭'}</button>
            <button class="btn-gold" data-role="restart">重新挑战本关</button>
            <button class="btn-secondary" data-role="lobby">返回超市大厅</button>
          </div>
        </div>
      </div>
    `;

    this.modalLayer.querySelector('[data-role="resume"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onPauseToggle(false);
    });
    this.modalLayer.querySelector('[data-role="sound"]')?.addEventListener('click', () => {
      this.actions.onToggleSound();
      this.openPauseModal();
    });
    this.modalLayer.querySelector('[data-role="haptics"]')?.addEventListener('click', () => {
      this.actions.onToggleHaptics();
      this.openPauseModal();
    });
    this.modalLayer.querySelector('[data-role="restart"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onRestartLevel();
    });
    this.modalLayer.querySelector('[data-role="lobby"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onReturnLobby();
    });
  }

  public openVictoryModal(ev: VictoryEvent): void {
    const starStr = '⭐'.repeat(ev.stars) + '☆'.repeat(3 - ev.stars);
    this.modalLayer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-ribbon">🎉 第 ${ev.levelId} 关理货大胜！</div>
          <div class="stars-row">${starStr}</div>
          <div class="reward-summary" data-role="reward-box">
            <span>${ICONS.star} +${ev.stars}</span>
            <span>${ICONS.coin} +${ev.coins}</span>
            <span>🔥 x${Math.max(1, ev.maxCombo)}</span>
          </div>
          <div class="modal-actions">
            <button class="btn-gold shine-sweep" data-role="double">▶ 看视频双倍领取奖励</button>
            <button class="btn-primary" data-role="next">下一关 →</button>
            <button class="btn-secondary" data-role="lobby">返回大厅装修超市</button>
          </div>
        </div>
      </div>
    `;

    const doubleBtn = this.modalLayer.querySelector<HTMLButtonElement>('[data-role="double"]')!;
    const rewardBox = this.modalLayer.querySelector<HTMLElement>('[data-role="reward-box"]')!;

    doubleBtn.addEventListener('click', async () => {
      doubleBtn.disabled = true;
      const ok = await this.actions.onDoubleRewardAd(ev);
      if (ok) {
        doubleBtn.textContent = '✓ 已领取双倍奖励';
        rewardBox.innerHTML = `
          <span>${ICONS.star} +${ev.stars * 2}</span>
          <span>${ICONS.coin} +${ev.coins * 2}</span>
          <span>🔥 x${Math.max(1, ev.maxCombo)}</span>
        `;
      } else {
        doubleBtn.disabled = false;
      }
    });

    this.modalLayer.querySelector('[data-role="next"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onNextLevel();
    });
    this.modalLayer.querySelector('[data-role="lobby"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onReturnLobby();
    });
  }

  public openFailModal(reason: FailReason, canOfferTempTray: boolean): void {
    const isDeadlock = reason === 'deadlock';
    this.modalLayer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-ribbon danger">${isDeadlock ? '货架已摆满！' : '时间到啦！'}</div>
          <div class="modal-sub">
            ${
              isDeadlock
                ? '前排没有空槽位了，启用临时暂存台或清走 1 组商品立刻破局！'
                : '只差一点就能清完货架，续命 60 秒并自动吸走 1 组商品！'
            }
          </div>
          <div class="modal-actions">
            ${
              isDeadlock && canOfferTempTray
                ? `<button class="btn-gold" data-role="tray">▶ 看视频解锁 3 格临时暂存台</button>`
                : ''
            }
            <button class="btn-primary shine-sweep" data-role="revive">▶ 只差一点！看视频续命 60 秒</button>
            <button class="btn-secondary" data-role="giveup">放弃并返回大厅</button>
          </div>
        </div>
      </div>
    `;

    this.modalLayer.querySelector('[data-role="tray"]')?.addEventListener('click', () => {
      this.actions.onUnlockTrayFromFail();
    });
    this.modalLayer.querySelector('[data-role="revive"]')?.addEventListener('click', () => {
      this.actions.onReviveAd();
    });
    this.modalLayer.querySelector('[data-role="giveup"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onReturnLobby();
    });
  }

  public openAgeRatingModal(): void {
    this.modalLayer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-ribbon" style="background:linear-gradient(180deg,#43d66b,#1b9e3e);border-bottom-color:#0f6b28;">
            ${WX_RELEASE_CONFIG.compliance.ageTitle}
          </div>
          <div class="howto-list">
            ${WX_RELEASE_CONFIG.compliance.ageDetails
              .map((line) => `<div class="howto-item"><div class="howto-desc">${line}</div></div>`)
              .join('')}
          </div>
          <button class="btn-primary" data-role="close-age">我知道了</button>
        </div>
      </div>
    `;
    this.modalLayer.querySelector('[data-role="close-age"]')?.addEventListener('click', () => {
      this.clearModals();
    });
  }

  public openCodexModal(): void {
    const discovered = new Set(this.save.getState().discoveredItems);
    this.actions.onCodexOpenChanged(true);
    const pct = Math.round((discovered.size / ITEM_CATALOG.length) * 100);

    const itemsHtml = ITEM_CATALOG.map((item) => {
      const seen = discovered.has(item.id);
      return `
        <div class="codex-item ${seen ? 'unlocked' : 'locked'}">
          <canvas class="codex-thumb" width="96" height="96" data-item-id="${item.id}" data-locked="${seen ? '0' : '1'}"></canvas>
          <div class="codex-name">${seen ? item.name : '未解锁'}</div>
        </div>
      `;
    }).join('');

    this.modalLayer.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card codex-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div class="modal-title">📖 超市商品图鉴 (${discovered.size}/${ITEM_CATALOG.length})</div>
            <button class="icon-btn" data-role="close-codex">✕</button>
          </div>
          <div class="codex-prog-track"><div class="codex-prog-fill" style="width:${pct}%"></div></div>
          <div class="codex-grid">${itemsHtml}</div>
        </div>
      </div>
    `;

    // 渲染每件商品的彩色/灰色剪影微缩插画
    this.modalLayer.querySelectorAll<HTMLCanvasElement>('.codex-thumb').forEach((canvas) => {
      const id = canvas.dataset.itemId;
      const locked = canvas.dataset.locked === '1';
      const item = ITEM_CATALOG.find((i) => i.id === id);
      const ctx = canvas.getContext('2d');
      if (item && ctx) {
        drawItemCodexIcon(ctx, item, 48, 48, 74, locked);
      }
    });

    this.modalLayer.querySelector('[data-role="close-codex"]')?.addEventListener('click', () => {
      this.clearModals();
      this.actions.onCodexOpenChanged(false);
    });
  }

  private formatTime(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }
}
