/**
 * Gentle, warm felt-piano music engine built with the Web Audio API.
 * Plays a slow, romantic, looping piano progression in F major without requiring external audio files.
 */

interface NoteEvent {
  freq: number;
  timeOffset: number; // seconds from loop start
  duration: number;
  velocity: number;
}

// Note frequencies (Hz)
const NOTE: Record<string, number> = {
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
};

// 8-bar tender romantic piano progression (~25.6 seconds per seamless loop)
const LOOP_DURATION = 25.6;

const MELODY_SEQUENCE: NoteEvent[] = [
  // Bar 1: Fmaj7 (0.0 - 3.2)
  { freq: NOTE.F2, timeOffset: 0.0, duration: 3.1, velocity: 0.28 },
  { freq: NOTE.C3, timeOffset: 0.4, duration: 2.6, velocity: 0.22 },
  { freq: NOTE.A3, timeOffset: 0.8, duration: 2.3, velocity: 0.22 },
  { freq: NOTE.E4, timeOffset: 1.2, duration: 2.0, velocity: 0.24 },
  { freq: NOTE.A4, timeOffset: 1.6, duration: 1.8, velocity: 0.3 },
  { freq: NOTE.G4, timeOffset: 2.4, duration: 1.2, velocity: 0.25 },

  // Bar 2: C/E (3.2 - 6.4)
  { freq: NOTE.E3, timeOffset: 3.2, duration: 3.1, velocity: 0.26 },
  { freq: NOTE.G3, timeOffset: 3.6, duration: 2.6, velocity: 0.2 },
  { freq: NOTE.C4, timeOffset: 4.0, duration: 2.3, velocity: 0.22 },
  { freq: NOTE.G4, timeOffset: 4.4, duration: 2.0, velocity: 0.28 },
  { freq: NOTE.E4, timeOffset: 5.2, duration: 1.6, velocity: 0.24 },
  { freq: NOTE.C4, timeOffset: 5.8, duration: 1.2, velocity: 0.2 },

  // Bar 3: Dm7 (6.4 - 9.6)
  { freq: NOTE.D3, timeOffset: 6.4, duration: 3.1, velocity: 0.28 },
  { freq: NOTE.A3, timeOffset: 6.8, duration: 2.6, velocity: 0.22 },
  { freq: NOTE.C4, timeOffset: 7.2, duration: 2.3, velocity: 0.22 },
  { freq: NOTE.F4, timeOffset: 7.6, duration: 2.0, velocity: 0.3 },
  { freq: NOTE.E4, timeOffset: 8.4, duration: 1.4, velocity: 0.26 },
  { freq: NOTE.D4, timeOffset: 9.0, duration: 1.1, velocity: 0.22 },

  // Bar 4: Bbmaj7 (9.6 - 12.8)
  { freq: NOTE.Bb2, timeOffset: 9.6, duration: 3.1, velocity: 0.28 },
  { freq: NOTE.F3, timeOffset: 10.0, duration: 2.6, velocity: 0.21 },
  { freq: NOTE.A3, timeOffset: 10.4, duration: 2.3, velocity: 0.22 },
  { freq: NOTE.D4, timeOffset: 10.8, duration: 2.0, velocity: 0.26 },
  { freq: NOTE.C4, timeOffset: 11.6, duration: 1.5, velocity: 0.24 },
  { freq: NOTE.F4, timeOffset: 12.2, duration: 1.2, velocity: 0.22 },

  // Bar 5: Fmaj7 (lifted melody) (12.8 - 16.0)
  { freq: NOTE.F2, timeOffset: 12.8, duration: 3.1, velocity: 0.28 },
  { freq: NOTE.C3, timeOffset: 13.2, duration: 2.6, velocity: 0.21 },
  { freq: NOTE.A3, timeOffset: 13.6, duration: 2.3, velocity: 0.22 },
  { freq: NOTE.C5, timeOffset: 14.0, duration: 2.1, velocity: 0.28 },
  { freq: NOTE.A4, timeOffset: 14.8, duration: 1.5, velocity: 0.25 },
  { freq: NOTE.G4, timeOffset: 15.4, duration: 1.2, velocity: 0.23 },

  // Bar 6: Am7 (16.0 - 19.2)
  { freq: NOTE.A2, timeOffset: 16.0, duration: 3.1, velocity: 0.26 },
  { freq: NOTE.E3, timeOffset: 16.4, duration: 2.6, velocity: 0.2 },
  { freq: NOTE.G3, timeOffset: 16.8, duration: 2.3, velocity: 0.21 },
  { freq: NOTE.C4, timeOffset: 17.2, duration: 2.0, velocity: 0.24 },
  { freq: NOTE.A4, timeOffset: 17.6, duration: 1.8, velocity: 0.28 },
  { freq: NOTE.G4, timeOffset: 18.5, duration: 1.3, velocity: 0.22 },

  // Bar 7: Gm7 (19.2 - 22.4)
  { freq: NOTE.G2, timeOffset: 19.2, duration: 3.1, velocity: 0.27 },
  { freq: NOTE.D3, timeOffset: 19.6, duration: 2.6, velocity: 0.21 },
  { freq: NOTE.F3, timeOffset: 20.0, duration: 2.3, velocity: 0.21 },
  { freq: NOTE.Bb3, timeOffset: 20.4, duration: 2.0, velocity: 0.24 },
  { freq: NOTE.F4, timeOffset: 20.8, duration: 1.8, velocity: 0.28 },
  { freq: NOTE.D4, timeOffset: 21.6, duration: 1.4, velocity: 0.23 },

  // Bar 8: C7sus4 -> C9 gentle resolution (22.4 - 25.6)
  { freq: NOTE.C3, timeOffset: 22.4, duration: 3.1, velocity: 0.27 },
  { freq: NOTE.G3, timeOffset: 22.8, duration: 2.6, velocity: 0.21 },
  { freq: NOTE.Bb3, timeOffset: 23.2, duration: 2.3, velocity: 0.2 },
  { freq: NOTE.F4, timeOffset: 23.6, duration: 1.4, velocity: 0.26 },
  { freq: NOTE.E4, timeOffset: 24.4, duration: 1.6, velocity: 0.25 },
];

class RomanticPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;
  private scheduledTimeoutIds: number[] = [];

  private initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    // Warm felt-piano lowpass filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1250;
    filter.Q.value = 0.7;

    // Gentle room echo for intimate piano ambience
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.26;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.22;

    filter.connect(masterGain);
    filter.connect(delay);
    delay.connect(delayFeedback);
    delayFeedback.connect(delay);
    delay.connect(wetGain);
    wetGain.connect(masterGain);

    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.filterNode = filter;
    this.delayNode = delay;
    this.delayFeedback = delayFeedback;
  }

  private playNote(note: NoteEvent, startTime: number) {
    if (!this.ctx || !this.filterNode) return;

    // Fundamental (sine) + warm 2nd harmonic (triangle)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const harmonicGain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(note.freq, startTime);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(note.freq * 2, startTime);

    harmonicGain.gain.setValueAtTime(0.14, startTime);

    const peak = note.velocity * 0.42;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, startTime + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.45, startTime + note.duration * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + note.duration + 0.55);

    osc1.connect(noteGain);
    osc2.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.filterNode);

    osc1.start(startTime);
    osc2.start(startTime);
    const stopAt = startTime + note.duration + 0.65;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  private scheduleLoop() {
    if (!this.isPlaying || !this.ctx) return;

    const baseTime = this.ctx.currentTime + 0.08;
    for (const note of MELODY_SEQUENCE) {
      // Subtle human rubato (~15ms jitter)
      const jitter = (Math.random() - 0.5) * 0.025;
      this.playNote(note, Math.max(baseTime, baseTime + note.timeOffset + jitter));
    }

    this.loopTimer = window.setTimeout(() => {
      this.scheduleLoop();
    }, LOOP_DURATION * 1000);
  }

  public async play(): Promise<boolean> {
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return false;

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      if (this.isPlaying) return true;
      this.isPlaying = true;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.4);

      this.scheduleLoop();
      return true;
    } catch {
      return false;
    }
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.scheduledTimeoutIds.forEach((id) => window.clearTimeout(id));
    this.scheduledTimeoutIds = [];

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const pianoAudio = new RomanticPianoEngine();
