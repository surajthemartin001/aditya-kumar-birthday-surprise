// Original Web Audio API ambient celesta & warm pad composer.
// Zero copyrighted audio, zero external asset dependency, graceful fallback.

interface MelodyStep {
  note: number; // Hz
  pad?: number[];
  duration: number; // ms until next step
}

// Gentle original dreamlike arpeggio in D Major / B Minor (warm & celebratory)
const MELODY_SEQUENCE: MelodyStep[] = [
  { note: 587.33, pad: [293.66, 369.99, 440.0], duration: 720 }, // D5
  { note: 739.99, duration: 540 }, // F#5
  { note: 880.0, duration: 540 }, // A5
  { note: 1108.73, duration: 920 }, // C#6
  { note: 880.0, duration: 560 }, // A5
  { note: 739.99, duration: 760 }, // F#5

  { note: 493.88, pad: [246.94, 293.66, 369.99], duration: 720 }, // B4
  { note: 659.25, duration: 540 }, // E5
  { note: 739.99, duration: 540 }, // F#5
  { note: 987.77, duration: 920 }, // B5
  { note: 739.99, duration: 560 }, // F#5
  { note: 659.25, duration: 760 }, // E5

  { note: 392.0, pad: [196.0, 246.94, 293.66], duration: 720 }, // G4
  { note: 587.33, duration: 540 }, // D5
  { note: 739.99, duration: 540 }, // F#5
  { note: 880.0, duration: 920 }, // A5
  { note: 783.99, duration: 560 }, // G5
  { note: 659.25, duration: 760 }, // E5

  { note: 440.0, pad: [220.0, 277.18, 329.63], duration: 720 }, // A4
  { note: 554.37, duration: 540 }, // C#5
  { note: 659.25, duration: 540 }, // E5
  { note: 880.0, duration: 960 }, // A5
  { note: 739.99, duration: 600 }, // F#5
  { note: 659.25, duration: 840 }, // E5
];

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;

  isAvailable(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean(
      window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
    );
  }

  private ensureContext(): AudioContext | null {
    if (!this.isAvailable()) return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playBell(freq: number, ctx: AudioContext, dest: AudioNode) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const hGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    hGain.gain.setValueAtTime(0.09, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(dest);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.4);
    harmonic.stop(now + 2.4);
  }

  private playPad(freqs: number[], ctx: AudioContext, dest: AudioNode) {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.08, now + 1.1);
    padGain.gain.linearRampToValueAtTime(0.0001, now + 4.4);

    filter.connect(padGain);
    padGain.connect(dest);

    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 4.6);
    });
  }

  private scheduleNext = () => {
    if (!this.playing || !this.ctx || !this.masterGain) return;
    const step = MELODY_SEQUENCE[this.stepIndex % MELODY_SEQUENCE.length];
    this.stepIndex = (this.stepIndex + 1) % MELODY_SEQUENCE.length;

    if (step.pad) {
      this.playPad(step.pad, this.ctx, this.masterGain);
    }
    this.playBell(step.note, this.ctx, this.masterGain);

    this.timerId = window.setTimeout(this.scheduleNext, step.duration);
  };

  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.playing = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.linearRampToValueAtTime(0.32, now + 0.9);

      if (this.timerId === null) {
        this.scheduleNext();
      }
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  pause(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  playCelebrationChime(): void {
    if (!this.isAvailable()) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || ctx.state === 'suspended') return;
      const sparkle = [587.33, 739.99, 880.0, 1174.66, 1479.98];
      sparkle.forEach((f, idx) => {
        window.setTimeout(() => {
          if (this.ctx && this.masterGain) {
            const tempGain = this.ctx.createGain();
            tempGain.gain.setValueAtTime(0.26, this.ctx.currentTime);
            tempGain.connect(this.ctx.destination);
            this.playBell(f, this.ctx, tempGain);
          }
        }, idx * 95);
      });
    } catch {
      // Ignore audio errors silently
    }
  }
}

export const musicEngine = new AmbientMusicEngine();
