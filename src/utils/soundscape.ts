import type { SoundProfile } from '../types';

export interface SongPlaybackCallbacks {
  volume?: number;
  onEnded?: () => void;
  onTimeUpdate?: (currentSec: number, durationSec: number) => void;
  onError?: () => void;
}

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

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private ensureSongElement(): HTMLAudioElement {
    if (!this.songAudio) {
      const el = new Audio();
      el.preload = 'auto';
      el.volume = this.songVolume;
      el.addEventListener('timeupdate', () => {
        this.activeCallbacks.onTimeUpdate?.(
          el.currentTime || 0,
          Number.isFinite(el.duration) ? el.duration : 0,
        );
      });
      el.addEventListener('ended', () => {
        this.activeCallbacks.onEnded?.();
      });
      el.addEventListener('error', () => {
        this.activeCallbacks.onError?.();
      });
      this.songAudio = el;
    }
    return this.songAudio;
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
    this.ensureContext();
    if (!this.ctx) return;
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
  }

  public async playSongUrl(
    url: string,
    callbacks: SongPlaybackCallbacks = {},
  ): Promise<boolean> {
    const audio = this.ensureSongElement();
    this.activeCallbacks = callbacks;
    if (typeof callbacks.volume === 'number') {
      this.songVolume = Math.max(0, Math.min(1, callbacks.volume));
    }
    audio.volume = this.songVolume;

    if (audio.src !== url) {
      audio.src = url;
      audio.currentTime = 0;
    }

    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  public setSongVolume(volume: number) {
    this.songVolume = Math.max(0, Math.min(1, volume));
    if (this.songAudio) {
      this.songAudio.volume = this.songVolume;
    }
  }

  public seekSong(seconds: number) {
    if (this.songAudio && Number.isFinite(seconds)) {
      this.songAudio.currentTime = Math.max(0, seconds);
    }
  }

  public stopTrack() {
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
      this.songAudio.src = '';
    }
  }

  public getStatus() {
    return { isPlaying: this.isPlaying, activeProfile: this.activeProfile };
  }
}

export const fieldSoundEngine = new FieldSoundEngine();
