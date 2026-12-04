/**
 * Lightweight Web Audio API micro-sound synthesizer.
 * Zero external audio assets. Muted by default until enabled in the header.
 */
class PixelSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (next) {
      this.ensureContext();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    delaySec = 0
  ) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  public hover() {
    this.tone(920, 740, 0.024, 0.025, 'triangle');
  }

  public click() {
    this.tone(540, 820, 0.042, 0.045, 'sine');
  }

  public toggleTheme(isDark: boolean) {
    if (isDark) {
      this.tone(620, 420, 0.07, 0.045, 'triangle');
      this.tone(420, 310, 0.09, 0.035, 'sine', 0.045);
    } else {
      this.tone(440, 680, 0.07, 0.045, 'triangle');
      this.tone(680, 920, 0.09, 0.035, 'sine', 0.045);
    }
  }

  public modalOpen() {
    this.tone(380, 640, 0.08, 0.04, 'sine');
  }

  public modalClose() {
    this.tone(560, 320, 0.065, 0.035, 'sine');
  }

  public pixelPaint(seed = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = scale[Math.abs(seed) % scale.length];
    this.tone(freq, freq * 1.06, 0.035, 0.035, 'square');
  }

  public success() {
    this.tone(523.25, 523.25, 0.07, 0.04, 'triangle', 0);
    this.tone(659.25, 659.25, 0.07, 0.04, 'triangle', 0.07);
    this.tone(783.99, 1046.5, 0.14, 0.045, 'sine', 0.14);
  }
}

export const soundEngine = new PixelSoundEngine();
