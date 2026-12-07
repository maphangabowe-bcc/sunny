import { CritterId } from '../types/game';

const CRITTER_VOICE_PITCH: Record<CritterId, number> = {
  pip: 1.08,
  milo: 0.78,
  luna: 1.25,
  oliver: 0.9,
  hazel: 1.16,
  maple: 1.3,
};

class SoundStudio {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(next: boolean) {
    this.enabled = next;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions before interaction
      });
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delaySec = 0,
    slideToFreq?: number,
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  private playVocalFormant(
    startFreq: number,
    endFreq: number,
    durationSec: number,
    delaySec: number,
    volume: number,
    filterFreq: number,
    wave: OscillatorType = 'triangle',
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, endFreq),
      now + durationSec,
    );

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(2.6, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public playButtonClick() {
    this.playTone(520, 0.06, 'triangle', 0.09, 0, 640);
  }

  public playCatchFruit(combo: number) {
    // Pentatonic C-major scale ascending with combo
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const index = Math.min(Math.max(combo - 1, 0), scale.length - 1);
    this.playTone(scale[index], 0.11, 'sine', 0.09);
  }

  public playCritterGiggle(critterId: CritterId, combo = 1) {
    const pitch = CRITTER_VOICE_PITCH[critterId] ?? 1;
    const base = 510 * pitch;
    const steps = combo >= 5 ? [1.0, 1.14, 1.28, 1.42] : [1.0, 1.13, 1.26];

    steps.forEach((mult, idx) => {
      const f0 = base * mult;
      const delay = 0.03 + idx * 0.072;
      this.playVocalFormant(
        f0,
        f0 * 1.24,
        0.064,
        delay,
        0.13,
        1750 * pitch,
        'triangle',
      );
    });
  }

  public playCritterHurt(critterId: CritterId) {
    const pitch = CRITTER_VOICE_PITCH[critterId] ?? 1;
    const base = 430 * pitch;

    // Gentle impact thud
    this.playTone(155, 0.13, 'triangle', 0.13, 0, 68);

    // Expressive two-part cartoon "ow-uh!" vocal drop
    this.playVocalFormant(
      base * 1.08,
      base * 0.5,
      0.19,
      0.015,
      0.16,
      1350 * pitch,
      'sawtooth',
    );
    this.playVocalFormant(
      base * 0.68,
      base * 0.38,
      0.17,
      0.14,
      0.12,
      1050 * pitch,
      'triangle',
    );
  }

  public playCatchStar() {
    this.playTone(659.25, 0.11, 'sine', 0.14, 0);
    this.playTone(987.77, 0.18, 'triangle', 0.15, 0.07);
  }

  public playPowerUp() {
    this.playTone(523.25, 0.12, 'triangle', 0.13, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.13, 0.07);
    this.playTone(783.99, 0.14, 'triangle', 0.14, 0.14);
    this.playTone(1046.5, 0.24, 'sine', 0.15, 0.21);
  }

  public playOrderComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.15, idx * 0.075);
    });
  }

  public playShieldPop() {
    this.playTone(440, 0.15, 'sine', 0.14, 0, 740);
  }

  public playBonk() {
    this.playTone(240, 0.18, 'triangle', 0.15, 0, 130);
    this.playTone(180, 0.2, 'sine', 0.12, 0.08, 110);
  }

  public playStreakBreak() {
    this.playTone(392, 0.12, 'triangle', 0.09, 0, 293.66);
  }

  public playWindCue() {
    this.playTone(320, 0.28, 'sine', 0.07, 0, 480);
  }

  public playUnlockCritter() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.19, 'triangle', 0.14, idx * 0.065);
    });
  }

  public playGameOver() {
    const notes = [659.25, 587.33, 523.25, 783.99];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.26, 'triangle', 0.12, idx * 0.13);
    });
  }
}

export const soundStudio = new SoundStudio();
