/**
 * Módulo de áudio retrô 32-bit (Web Audio API) para a Festa de São Sebastião.
 * Gera um arranjo instrumental chiptune-synth próprio inspirado em "É o Amor"
 * (sem depender de arquivos externos), com sincronização de batimento (BPM)
 * para pulsar as caixas de som e luzes do palco.
 *
 * Também suporta `audioTrackUrl` opcional (arquivo local em public/audio/ etc.)
 * caso seja configurado em `src/data/story.ts`.
 */

type BeatListener = (beatIndex: number) => void;

const BPM = 92;
const STEP_MS = Math.round((60 / BPM / 2) * 1000); // colcheia (~326ms)

// Frequências em Hz (Dó Maior / Sol Maior — clima romântico sertanejo retrô)
const NOTES: Record<string, number> = {
  _: 0,
  C3: 130.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
};

// Melodia instrumental 32-bit em 32 passos (loop contínuo suave)
const LEAD_PATTERN: string[] = [
  'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', '_',
  'D4', 'E4', 'F4', 'E4', 'D4', 'C4', 'D4', '_',
  'G4', 'A4', 'B4', 'C5', 'B4', 'A4', 'G4', '_',
  'F4', 'E4', 'D4', 'E4', 'C4', '_', 'C4', '_',
];

const BASS_PATTERN: string[] = [
  'C3', '_', 'C3', '_', 'G3', '_', 'G3', '_',
  'F3', '_', 'F3', '_', 'G3', '_', 'G3', '_',
  'A3', '_', 'A3', '_', 'G3', '_', 'G3', '_',
  'F3', '_', 'G3', '_', 'C3', '_', 'C3', '_',
];

class PrologueAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private isPlaying = false;
  private isMuted = false;
  private customAudio: HTMLAudioElement | null = null;
  private beatListeners = new Set<BeatListener>();

  onBeat(listener: BeatListener): () => void {
    this.beatListeners.add(listener);
    return () => this.beatListeners.delete(listener);
  }

  getMuted(): boolean {
    return this.isMuted;
  }

  setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.16,
        this.ctx.currentTime,
        0.04
      );
    }
    if (this.customAudio) {
      this.customAudio.muted = muted;
    }
  }

  toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  /**
   * Inicia o áudio após interação do usuário (respeita autoplay policy).
   */
  start(customTrackUrl?: string): void {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.step = 0;

    if (customTrackUrl && customTrackUrl.trim().length > 0) {
      try {
        const audio = new Audio(customTrackUrl);
        audio.loop = true;
        audio.volume = 0.45;
        audio.muted = this.isMuted;
        audio.play().catch(() => {
          // Se o arquivo local falhar ou não existir, cai para o synth 32-bit
          this.startSynth();
        });
        this.customAudio = audio;
        this.startBeatClockOnly();
        return;
      } catch {
        // Fallback para synth
      }
    }

    this.startSynth();
  }

  stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio.currentTime = 0;
      this.customAudio = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
    }
  }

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
      this.masterGain.gain.value = this.isMuted ? 0 : 0.16;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private startBeatClockOnly(): void {
    if (this.timerId !== null) window.clearInterval(this.timerId);
    this.timerId = window.setInterval(() => {
      if (!this.isPlaying) return;
      if (this.step % 2 === 0) {
        const beat = Math.floor(this.step / 2);
        this.beatListeners.forEach((fn) => fn(beat));
      }
      this.step = (this.step + 1) % LEAD_PATTERN.length;
    }, STEP_MS);
  }

  private startSynth(): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      this.startBeatClockOnly();
      return;
    }

    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.16,
        ctx.currentTime,
        0.04
      );
    }

    if (this.timerId !== null) window.clearInterval(this.timerId);
    this.timerId = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;

      const idx = this.step % LEAD_PATTERN.length;
      const leadFreq = NOTES[LEAD_PATTERN[idx]] ?? 0;
      const bassFreq = NOTES[BASS_PATTERN[idx]] ?? 0;

      if (leadFreq > 0) {
        this.playTone(leadFreq, 'square', 0.24, 0.22);
      }
      if (bassFreq > 0) {
        this.playTone(bassFreq, 'triangle', 0.28, 0.35);
      }

      if (idx % 2 === 0) {
        const beat = Math.floor(idx / 2);
        this.playKick();
        this.beatListeners.forEach((fn) => fn(beat));
      }

      this.step = (this.step + 1) % LEAD_PATTERN.length;
    }, STEP_MS);
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    gainLevel: number
  ): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playKick(): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.11);
  }
}

export const prologueAudio = new PrologueAudioEngine();
