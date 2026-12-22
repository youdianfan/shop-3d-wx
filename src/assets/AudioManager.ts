/**
 * Web Audio API ASMR 音效合成引擎（完全兼容微信小游戏 wx.createWebAudioContext 与浏览器 WebAudio）
 * 注意：微信小游戏 AudioNode.connect() 返回 undefined（不支持链式调用），且 resume/suspend 可能不返回 Promise，
 * 因此所有连接拆分写法并全程 try/catch 兜底，确保音效永不阻塞任何交互逻辑。
 */
export class AudioManager {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public suspend(): void {
    try {
      if (this.ctx && typeof this.ctx.suspend === 'function') {
        const res = this.ctx.suspend();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  public resume(): void {
    try {
      if (this.enabled && this.ctx && typeof this.ctx.resume === 'function') {
        const res = this.ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const g = globalThis as unknown as {
          wx?: { createWebAudioContext?: () => AudioContext };
          AudioContext?: typeof AudioContext;
          webkitAudioContext?: typeof AudioContext;
        };
        if (g.wx && typeof g.wx.createWebAudioContext === 'function') {
          this.ctx = g.wx.createWebAudioContext();
        } else {
          const AudioCtx = g.AudioContext || g.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
        const res = this.ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    duration: number,
    peakGain: number,
    delay = 0
  ): void {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, t);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + duration);
      }
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(peakGain, t + Math.min(0.015, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      // 必须拆分 connect，不能链式调用（微信小游戏 connect 返回 undefined）
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    } catch {
      // 任何音频异常都不应影响游戏交互
    }
  }

  /** 清脆“啵”拾取音效 */
  public playPickup(): void {
    this.playTone('sine', 340, 680, 0.08, 0.18);
  }

  /** 货架落位轻脆“哒” */
  public playPlace(): void {
    this.playTone('triangle', 280, 160, 0.075, 0.16);
  }

  /** 无效放置回弹音 */
  public playBounceBack(): void {
    this.playTone('sine', 220, 150, 0.11, 0.1);
  }

  /** 三消连击阶梯升调和弦 */
  public playMatch(combo: number): void {
    const semitoneShift = Math.min(Math.max(0, combo - 1), 10);
    const baseFreq = 523.25 * Math.pow(2, semitoneShift / 12);
    [baseFreq, baseFreq * 1.25, baseFreq * 1.5].forEach((freq, idx) => {
      this.playTone('triangle', freq, freq, 0.24, 0.16, idx * 0.045);
    });
  }

  /** 后排补位滑动音 */
  public playShelfSlide(): void {
    this.playTone('sine', 180, 310, 0.14, 0.06);
  }

  /** 碎冰解冻音 */
  public playIceBreak(): void {
    [1320, 1760, 2240].forEach((freq, i) => {
      this.playTone('sine', freq, freq * 0.7, 0.095, 0.11, i * 0.025);
    });
  }

  /** 锁链解锁 / 盲盒翻开 */
  public playUnlock(): void {
    [440, 659.25, 880].forEach((freq, i) => {
      this.playTone('sine', freq, freq, 0.18, 0.14, i * 0.05);
    });
  }

  /** 胜利号角 */
  public playVictory(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      this.playTone('triangle', freq, freq, 0.34, 0.18, idx * 0.09);
    });
  }

  /** 失败提示音 */
  public playFail(): void {
    [330, 293.66, 246.94].forEach((freq, idx) => {
      this.playTone('sawtooth', freq, freq * 0.94, 0.22, 0.08, idx * 0.12);
    });
  }

  /** 按钮点击 */
  public playClick(): void {
    this.playTone('sine', 580, 420, 0.05, 0.09);
  }
}
