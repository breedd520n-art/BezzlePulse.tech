import type { RiddimStyle, SoundProfile, SoundtrackItem } from '../types';

export interface SongPlaybackCallbacks {
  volume?: number;
  onEnded?: () => void;
  onTimeUpdate?: (currentSec: number, durationSec: number) => void;
  onError?: () => void;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const BASS_SCALES: Record<RiddimStyle, number[]> = {
  dancehall_bounce: [55.0, 65.41, 73.42, 82.41, 98.0],
  trap_yard: [49.0, 58.27, 65.41, 73.42, 87.31],
  one_drop_roots: [65.41, 73.42, 87.31, 98.0, 110.0],
  dub_steppers: [51.91, 61.74, 77.78, 92.5, 103.83],
  bashment_pulse: [61.74, 73.42, 82.41, 92.5, 110.0],
};

class FieldSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private chimeInterval: number | null = null;
  private activeProfile: SoundProfile | null = null;
  private isPlaying = false;

  private songAudio: HTMLAudioElement | null = null;
  private songVolume = 0.78;
  private activeCallbacks: SongPlaybackCallbacks = {};
  private playGeneration = 0;
  private activeStreamGen = 0;

  private synthInterval: number | null = null;
  private synthGain: GainNode | null = null;
  private synthCurrentSec = 0;
  private synthDurationSec = 30;
  private synthStep = 0;
  private synthActive = false;

  private ensureContext() {
    try {
      if (!this.ctx || this.ctx.state === 'closed') {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // Autoplay policy may keep context suspended until user gesture
        });
      }
    } catch {
      this.ctx = null;
    }
  }

  /**
   * Call synchronously inside a click/tap handler before any async fetch
   * so browsers keep autoplay permission unlocked for both MP3/M4A previews and Web Audio.
   * Pass skipSilentClip=true when immediately invoking playSongUrl() with a known URL.
   */
  public unlock(skipSilentClip = false) {
    this.ensureContext();
    this.ensureSongElement();
    try {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // Ignore if browser rejects outside gesture
        });
      }
      if (skipSilentClip) return;
      const el = this.songAudio;
      if (el && !el.getAttribute('src')) {
        const unlockGen = this.playGeneration;
        el.muted = true;
        el.src =
          'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
        const p = el.play();
        if (p && typeof p.then === 'function') {
          void p
            .then(() => {
              // Never pause if a real song already took over the audio element
              if (this.playGeneration !== unlockGen) return;
              el.pause();
              el.muted = false;
            })
            .catch(() => {
              if (this.playGeneration !== unlockGen) return;
              el.muted = false;
            });
        } else {
          el.muted = false;
        }
      }
    } catch {
      // Non-fatal
    }
  }

  private ensureSongElement(): HTMLAudioElement {
    if (!this.songAudio) {
      const el = new Audio();
      el.preload = 'auto';
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.volume = this.songVolume;
      el.addEventListener('timeupdate', () => {
        if (this.activeStreamGen !== this.playGeneration) return;
        this.activeCallbacks.onTimeUpdate?.(
          el.currentTime || 0,
          Number.isFinite(el.duration) ? el.duration : 0,
        );
      });
      el.addEventListener('ended', () => {
        if (this.activeStreamGen !== this.playGeneration) return;
        const src = el.getAttribute('src') || '';
        if (!src || src.startsWith('data:audio/wav')) {
          return;
        }
        this.activeCallbacks.onEnded?.();
      });
      el.addEventListener('error', () => {
        if (this.activeStreamGen !== this.playGeneration) return;
        const src = el.getAttribute('src') || '';
        // Ignore spurious errors fired when src is empty, cleared, or silent unlock clip
        if (!src || src.startsWith('data:audio/wav')) return;
        this.activeCallbacks.onError?.();
      });
      this.songAudio = el;
    }
    return this.songAudio;
  }

  private stopSynthTrack() {
    this.synthActive = false;
    if (this.synthInterval !== null) {
      window.clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
    if (this.synthGain) {
      try {
        this.synthGain.disconnect();
      } catch {
        // ignore
      }
      this.synthGain = null;
    }
  }

  public start(profile: SoundProfile, volume = 0.22) {
    this.stopAmbient();
    this.ensureContext();
    if (!this.ctx) return;

    this.activeProfile = profile;
    this.isPlaying = true;

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.001, this.ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(
      Math.max(0.02, volume),
      this.ctx.currentTime + 0.6,
    );
    master.connect(this.ctx.destination);
    this.masterGain = master;

    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.14;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    const isOcean =
      profile === 'negril_surf' ||
      profile === 'stlucia_lagoon' ||
      profile === 'bali_cliff' ||
      profile === 'tulum_bonfire';

    if (profile === 'stlucia_lagoon' || profile === 'negril_surf') {
      filter.type = 'bandpass';
      filter.frequency.value = 520;
      filter.Q.value = 0.7;
    } else if (isOcean) {
      filter.type = 'lowpass';
      filter.frequency.value = 440;
    } else {
      filter.type = 'lowpass';
      filter.frequency.value = 560;
    }

    noise.connect(filter);
    filter.connect(master);
    noise.start();
    this.noiseSource = noise;

    this.chimeInterval = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      this.playOrganicCue(profile);
    }, isOcean ? 3600 : 4400);
  }

  private playOrganicCue(profile: SoundProfile) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (profile === 'bali_cliff' || profile === 'stlucia_lagoon') {
      const baseFreq = 1180 + Math.random() * 440;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.15, now + 0.12);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.4);
    } else {
      const freq = profile === 'oahu_luau' ? 440 : 587.33;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.6);
    }
  }

  public playDiscoveryChime() {
    try {
      this.ensureContext();
      if (!this.ctx || this.ctx.state === 'closed') return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.001, now + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.38);
      });
    } catch {
      // Non-fatal in restricted audio environments
    }
  }

  public async playSongUrl(
    url: string,
    callbacks: SongPlaybackCallbacks = {},
  ): Promise<boolean> {
    const gen = ++this.playGeneration;
    this.activeStreamGen = gen;
    this.stopSynthTrack();
    const audio = this.ensureSongElement();
    this.activeCallbacks = callbacks;
    audio.muted = false;
    if (typeof callbacks.volume === 'number') {
      this.songVolume = Math.max(0, Math.min(1, callbacks.volume));
    }
    audio.volume = this.songVolume;

    const resolvedUrl = (() => {
      try {
        return new URL(url, window.location.href).href;
      } catch {
        return url;
      }
    })();

    const needsReload =
      audio.src !== resolvedUrl || Boolean(audio.error) || audio.ended;
    if (needsReload) {
      audio.pause();
      audio.src = resolvedUrl;
      audio.load();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore before metadata loads
      }
    }

    try {
      await audio.play();
      if (gen !== this.playGeneration) {
        audio.pause();
        return false;
      }
      return true;
    } catch (err) {
      if (gen !== this.playGeneration) return false;
      const errName = (err as { name?: string } | null)?.name || '';
      if (
        errName !== 'AbortError' &&
        errName !== 'NotAllowedError' &&
        errName !== 'NotSupportedError' &&
        !audio.error
      ) {
        try {
          audio.load();
          await audio.play();
          if (gen !== this.playGeneration) {
            audio.pause();
            return false;
          }
          return true;
        } catch {
          return false;
        }
      }
      return false;
    }
  }

  public playSynthesizedTrack(
    track: SoundtrackItem,
    callbacks: SongPlaybackCallbacks = {},
  ): boolean {
    this.playGeneration += 1;
    this.activeStreamGen = 0;
    if (this.songAudio) {
      this.songAudio.pause();
    }
    this.stopSynthTrack();
    this.ensureContext();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Will reflect below if still suspended
      });
    }

    this.activeCallbacks = callbacks;
    if (typeof callbacks.volume === 'number') {
      this.songVolume = Math.max(0, Math.min(1, callbacks.volume));
    }

    const out = this.ctx.createGain();
    out.gain.setValueAtTime(this.songVolume * 0.45, this.ctx.currentTime);
    out.connect(this.ctx.destination);
    this.synthGain = out;

    const seed = hashSeed(`${track.id}:${track.artist}:${track.title}`);
    const scale = BASS_SCALES[track.riddimStyle] || BASS_SCALES.dancehall_bounce;
    const pitchShift = 0.92 + ((seed % 17) / 100); // unique key per song
    const pattern = Array.from({ length: 8 }, (_, idx) => {
      const pick = (seed >> (idx * 3)) % scale.length;
      return scale[pick] * pitchShift;
    });

    const stepMs = Math.max(125, Math.round((60_000 / Math.max(70, track.bpm || 98)) / 2));
    this.synthCurrentSec = 0;
    this.synthDurationSec = 30;
    this.synthStep = 0;
    this.synthActive = true;

    const triggerStep = () => {
      if (!this.synthActive || !this.ctx || !this.synthGain || this.ctx.state === 'closed') {
        this.stopSynthTrack();
        return;
      }
      try {
        const now = this.ctx.currentTime;
        const s = this.synthStep % 8;

        // Sub-bass / Dancehall-Reggae kick & bass hit
        if (s === 0 || s === 3 || s === 4 || (track.riddimStyle === 'bashment_pulse' && s === 6)) {
          const bassOsc = this.ctx.createOscillator();
          const bassEnv = this.ctx.createGain();
          bassOsc.type = track.riddimStyle === 'one_drop_roots' ? 'sine' : 'triangle';
          bassOsc.frequency.setValueAtTime(pattern[s], now);
          bassEnv.gain.setValueAtTime(0.001, now);
          bassEnv.gain.linearRampToValueAtTime(0.55, now + 0.015);
          bassEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          bassOsc.connect(bassEnv);
          bassEnv.connect(this.synthGain);
          bassOsc.start(now);
          bassOsc.stop(now + 0.26);
        }

        // Off-beat Reggae / Dancehall chord skank
        if (s === 2 || s === 6) {
          const root = pattern[s] * 4;
          [root, root * 1.2, root * 1.5].forEach((freq) => {
            if (!this.ctx || !this.synthGain) return;
            const chordOsc = this.ctx.createOscillator();
            const chordEnv = this.ctx.createGain();
            chordOsc.type = 'triangle';
            chordOsc.frequency.setValueAtTime(freq, now);
            chordEnv.gain.setValueAtTime(0.001, now);
            chordEnv.gain.linearRampToValueAtTime(0.11, now + 0.01);
            chordEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
            chordOsc.connect(chordEnv);
            chordEnv.connect(this.synthGain);
            chordOsc.start(now);
            chordOsc.stop(now + 0.16);
          });
        }

        // Snare / rimshot accent on Dancehall "dem bow" beat (3 and 6)
        if ((track.riddimStyle !== 'one_drop_roots' && (s === 3 || s === 6)) || (track.riddimStyle === 'one_drop_roots' && s === 4)) {
          const snareOsc = this.ctx.createOscillator();
          const snareEnv = this.ctx.createGain();
          snareOsc.type = 'square';
          snareOsc.frequency.setValueAtTime(210 + (seed % 70), now);
          snareOsc.frequency.exponentialRampToValueAtTime(95, now + 0.06);
          snareEnv.gain.setValueAtTime(0.001, now);
          snareEnv.gain.linearRampToValueAtTime(0.18, now + 0.005);
          snareEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          snareOsc.connect(snareEnv);
          snareEnv.connect(this.synthGain);
          snareOsc.start(now);
          snareOsc.stop(now + 0.09);
        }
      } catch {
        this.stopSynthTrack();
        return;
      }

      this.synthStep += 1;
      this.synthCurrentSec = Math.min(
        this.synthDurationSec,
        this.synthCurrentSec + stepMs / 1000,
      );
      this.activeCallbacks.onTimeUpdate?.(
        this.synthCurrentSec,
        this.synthDurationSec,
      );

      if (this.synthCurrentSec >= this.synthDurationSec) {
        this.stopSynthTrack();
        this.activeCallbacks.onEnded?.();
      }
    };

    triggerStep();
    this.synthInterval = window.setInterval(triggerStep, stepMs);
    return true;
  }

  public setSongVolume(volume: number) {
    this.songVolume = Math.max(0, Math.min(1, volume));
    if (this.songAudio) {
      this.songAudio.volume = this.songVolume;
    }
    if (this.synthGain && this.ctx) {
      this.synthGain.gain.setValueAtTime(
        this.songVolume * 0.45,
        this.ctx.currentTime,
      );
    }
  }

  public seekSong(seconds: number) {
    if (this.synthActive) {
      this.synthCurrentSec = Math.max(0, Math.min(this.synthDurationSec, seconds));
      this.activeCallbacks.onTimeUpdate?.(
        this.synthCurrentSec,
        this.synthDurationSec,
      );
      return;
    }
    if (this.songAudio && Number.isFinite(seconds)) {
      this.songAudio.currentTime = Math.max(0, seconds);
    }
  }

  public stopTrack() {
    this.playGeneration += 1;
    this.activeStreamGen = 0;
    this.stopSynthTrack();
    if (this.songAudio) {
      this.songAudio.pause();
    }
  }

  public stopAmbient() {
    this.isPlaying = false;
    this.activeProfile = null;
    if (this.chimeInterval !== null) {
      window.clearInterval(this.chimeInterval);
      this.chimeInterval = null;
    }
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // Ignore
      }
      this.noiseSource = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // Ignore
      }
      this.masterGain = null;
    }
  }

  public stop() {
    this.stopAmbient();
    this.stopTrack();
    if (this.songAudio) {
      this.songAudio.removeAttribute('src');
      this.songAudio.load();
    }
  }

  public getStatus() {
    return { isPlaying: this.isPlaying, activeProfile: this.activeProfile };
  }
}

export const fieldSoundEngine = new FieldSoundEngine();
