/**
 * Western New Year's Eve festive background music engine (Web Audio API)
 * Warm celesta / electric piano / bass / sparkle arrangement of Auld Lang Syne
 * Zero external dependencies, instant load, smooth fade-in/out, mobile Safari friendly.
 */

// MIDI note number -> frequency (Hz)
function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

interface MelodyEvent {
  /** Beat offset from start of 32-beat loop */
  beat: number;
  /** MIDI note */
  midi: number;
  /** Duration in beats */
  dur: number;
  /** Velocity 0..1 */
  vel?: number;
}

interface ChordEvent {
  beat: number;
  notes: number[];
  bass: number;
  dur: number;
}

// 32-beat loop in F major (classic joyful New Year's Eve Auld Lang Syne)
const LOOP_BEATS = 32;
const BPM = 104;
const SEC_PER_BEAT = 60 / BPM;

const MELODY: MelodyEvent[] = [
  // Pickup & Phrase 1: "Should auld acquaintance be forgot..."
  { beat: 0, midi: 60, dur: 1, vel: 0.72 }, // C4
  { beat: 1, midi: 65, dur: 1.5, vel: 0.9 }, // F4
  { beat: 2.5, midi: 65, dur: 0.5, vel: 0.75 }, // F4
  { beat: 3, midi: 65, dur: 1, vel: 0.85 }, // F4
  { beat: 4, midi: 69, dur: 1, vel: 0.92 }, // A4
  { beat: 5, midi: 67, dur: 1.5, vel: 0.88 }, // G4
  { beat: 6.5, midi: 65, dur: 0.5, vel: 0.76 }, // F4
  { beat: 7, midi: 67, dur: 1, vel: 0.86 }, // G4

  // Phrase 2: "...and never brought to mind?"
  { beat: 8, midi: 69, dur: 1, vel: 0.92 }, // A4
  { beat: 9, midi: 65, dur: 1.5, vel: 0.88 }, // F4
  { beat: 10.5, midi: 65, dur: 0.5, vel: 0.78 }, // F4
  { beat: 11, midi: 69, dur: 1, vel: 0.88 }, // A4
  { beat: 12, midi: 72, dur: 1, vel: 0.95 }, // C5
  { beat: 13, midi: 74, dur: 2.5, vel: 1.0 }, // D5 (soaring!)

  // Phrase 3: "For auld lang syne, my dear..."
  { beat: 16, midi: 74, dur: 1, vel: 0.9 }, // D5
  { beat: 17, midi: 72, dur: 1.5, vel: 0.94 }, // C5
  { beat: 18.5, midi: 69, dur: 0.5, vel: 0.82 }, // A4
  { beat: 19, midi: 69, dur: 1, vel: 0.88 }, // A4
  { beat: 20, midi: 65, dur: 1, vel: 0.86 }, // F4
  { beat: 21, midi: 67, dur: 1.5, vel: 0.88 }, // G4
  { beat: 22.5, midi: 65, dur: 0.5, vel: 0.78 }, // F4
  { beat: 23, midi: 67, dur: 1, vel: 0.85 }, // G4

  // Phrase 4: "...we'll take a cup o' kindness yet, for auld lang syne!"
  { beat: 24, midi: 69, dur: 1, vel: 0.9 }, // A4
  { beat: 25, midi: 65, dur: 1.5, vel: 0.86 }, // F4
  { beat: 26.5, midi: 62, dur: 0.5, vel: 0.78 }, // D4
  { beat: 27, midi: 62, dur: 1, vel: 0.82 }, // D4
  { beat: 28, midi: 60, dur: 1, vel: 0.84 }, // C4
  { beat: 29, midi: 65, dur: 2.8, vel: 0.96 }, // F4 (warm resolution)
];

const CHORDS: ChordEvent[] = [
  { beat: 1, notes: [57, 60, 64, 65], bass: 41, dur: 4 }, // Fmaj7
  { beat: 5, notes: [55, 58, 60, 64], bass: 48, dur: 4 }, // C7
  { beat: 9, notes: [57, 60, 64, 65], bass: 41, dur: 4 }, // Fmaj7
  { beat: 13, notes: [58, 62, 65, 69], bass: 46, dur: 4 }, // Bbmaj7
  { beat: 17, notes: [57, 60, 65, 69], bass: 41, dur: 4 }, // F
  { beat: 21, notes: [55, 58, 60, 64], bass: 48, dur: 4 }, // C7
  { beat: 25, notes: [57, 62, 65, 69], bass: 50, dur: 4 }, // Dm7
  { beat: 29, notes: [57, 60, 64, 65], bass: 41, dur: 4 }, // Fmaj7
];

// Gentle sparkling New Year chimes on key downbeats
const SPARKLES: MelodyEvent[] = [
  { beat: 1, midi: 81, dur: 0.6, vel: 0.25 },
  { beat: 1.5, midi: 84, dur: 0.6, vel: 0.2 },
  { beat: 13, midi: 86, dur: 0.8, vel: 0.28 },
  { beat: 13.5, midi: 89, dur: 0.8, vel: 0.22 },
  { beat: 17, midi: 84, dur: 0.6, vel: 0.24 },
  { beat: 29, midi: 81, dur: 0.8, vel: 0.26 },
  { beat: 29.5, midi: 84, dur: 0.8, vel: 0.22 },
  { beat: 30, midi: 89, dur: 1.2, vel: 0.25 },
];

class NewYearMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayGain: GainNode | null = null;
  private playing = false;
  private schedulerId: number | null = null;
  private nextLoopStart = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Subtle warm stereo echo for starry New Year's Eve atmosphere
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = SEC_PER_BEAT * 0.75;

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 2400;

      this.delayGain = this.ctx.createGain();
      this.delayGain.gain.value = 0.26;

      this.masterGain.connect(this.ctx.destination);
      this.masterGain.connect(this.delayNode);
      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayGain);
      this.delayGain.connect(this.ctx.destination);
    }

    return this.ctx;
  }

  private playBellNote(time: number, midi: number, durBeats: number, vel: number) {
    if (!this.ctx || !this.masterGain) return;
    const freq = midiToFreq(midi);
    const durSec = durBeats * SEC_PER_BEAT;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    // Soft octave shimmer for celesta / music-box warmth
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.22, time);

    const peak = 0.14 * vel;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(peak * 0.35, time + durSec * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.35);

    osc1.connect(gain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + durSec + 0.4);
    osc2.stop(time + durSec + 0.4);
  }

  private playChordPad(time: number, notes: number[], bass: number, durBeats: number) {
    if (!this.ctx || !this.masterGain) return;
    const durSec = durBeats * SEC_PER_BEAT;

    // Warm electric piano / pad chord
    notes.forEach((midi) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(midi), time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.045, time + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.015, time + durSec * 0.85);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.25);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + durSec + 0.3);
    });

    // Smooth bass note
    const bassOsc = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(midiToFreq(bass), time);

    bassGain.gain.setValueAtTime(0.0001, time);
    bassGain.gain.linearRampToValueAtTime(0.11, time + 0.06);
    bassGain.gain.exponentialRampToValueAtTime(0.03, time + durSec * 0.9);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.2);

    bassOsc.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(time);
    bassOsc.stop(time + durSec + 0.25);
  }

  private scheduleLoop(loopStartTime: number) {
    MELODY.forEach((ev) => {
      this.playBellNote(
        loopStartTime + ev.beat * SEC_PER_BEAT,
        ev.midi,
        ev.dur,
        ev.vel ?? 0.85
      );
    });

    CHORDS.forEach((ch) => {
      this.playChordPad(
        loopStartTime + ch.beat * SEC_PER_BEAT,
        ch.notes,
        ch.bass,
        ch.dur
      );
    });

    SPARKLES.forEach((sp) => {
      this.playBellNote(
        loopStartTime + sp.beat * SEC_PER_BEAT,
        sp.midi,
        sp.dur,
        sp.vel ?? 0.22
      );
    });
  }

  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (ctx.state !== 'running') return false;
    if (this.playing) return true;

    this.playing = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.75, now + 0.6);

    const loopDurationSec = LOOP_BEATS * SEC_PER_BEAT;
    this.nextLoopStart = now + 0.08;
    this.scheduleLoop(this.nextLoopStart);
    this.nextLoopStart += loopDurationSec;

    this.schedulerId = window.setInterval(() => {
      if (!this.ctx || !this.playing) return;
      if (this.ctx.currentTime + 2.0 >= this.nextLoopStart) {
        this.scheduleLoop(this.nextLoopStart);
        this.nextLoopStart += loopDurationSec;
      }
    }, 500);

    return true;
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;

    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  async toggle(): Promise<boolean> {
    if (this.playing) {
      this.stop();
      return false;
    }
    return this.start();
  }

  isPlaying(): boolean {
    return this.playing;
  }
}

export const newYearMusic = new NewYearMusicEngine();
