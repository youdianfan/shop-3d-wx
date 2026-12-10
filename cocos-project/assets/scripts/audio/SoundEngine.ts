declare const wx: any;

/**
 * 微信小游戏 wx.createWebAudioContext + 浏览器 WebAudio ASMR 音效引擎
 */
export class SoundEngine {
  private ctx: any = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  private getCtx(): any {
    if (!this.enabled) return null;
    if (!this.ctx) {
      if (typeof wx !== 'undefined' && typeof wx.createWebAudioContext === 'function') {
        try {
          this.ctx = wx.createWebAudioContext();
        } catch {
          this.ctx = null;
        }
      } else if (typeof window !== 'undefined') {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended' && this.ctx.resume) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freqStart: number, freqEnd: number, dur: number, type = 'sine', vol = 0.16, delay = 0): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  public playPickup(): void { this.tone(360, 720, 0.075, 'sine', 0.16); }
  public playPlace(): void { this.tone(280, 150, 0.065, 'triangle', 0.15); }
  public playBounce(): void { this.tone(220, 140, 0.1, 'sine', 0.1); }
  public playSlide(): void { this.tone(190, 320, 0.12, 'sine', 0.07); }
  public playClick(): void { this.tone(580, 420, 0.04, 'sine', 0.09); }
  public playIceBreak(): void {
    [1320, 1760, 2240].forEach((f, i) => this.tone(f, f * 0.72, 0.08, 'sine', 0.1, i * 0.025));
  }
  public playUnlock(): void {
    [440, 660, 880].forEach((f, i) => this.tone(f, f, 0.16, 'sine', 0.13, i * 0.05));
  }
  public playMatch(combo: number): void {
    const base = 523.25 * Math.pow(2, Math.min(combo - 1, 10) / 12);
    [base, base * 1.25, base * 1.5].forEach((f, i) => this.tone(f, f, 0.22, 'triangle', 0.16, i * 0.045));
  }
  public playVictory(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, f, 0.3, 'triangle', 0.17, i * 0.09));
  }
  public playFail(): void {
    [330, 293.66, 246.94].forEach((f, i) => this.tone(f, f * 0.92, 0.2, 'sawtooth', 0.08, i * 0.12));
  }
}
