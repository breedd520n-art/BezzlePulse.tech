export type HostSpeaker = 'gemipulse' | 'aru';

interface SpeakOptions {
  text: string;
  speaker: HostSpeaker;
  id?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (msg: string) => void;
}

let activeAudio: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let activeSpeechId: string | null = null;

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/#{1,6}\s*/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 850);
}

export function stopHostSpeech(): void {
  activeSpeechId = null;
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (activeObjectUrl) {
    try {
      URL.revokeObjectURL(activeObjectUrl);
    } catch {
      // ignore
    }
    activeObjectUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function getActiveSpeechId(): string | null {
  return activeSpeechId;
}

function playBrowserFallback(
  text: string,
  speaker: HostSpeaker,
  speechId: string,
  onStart?: () => void,
  onEnd?: () => void,
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const femalePref =
      voices.find((v) =>
        /samantha|karen|zira|aria|jenny|ava|victoria|google us english|natural/i.test(v.name),
      ) || voices.find((v) => /en/i.test(v.lang));
    if (femalePref) utter.voice = femalePref;
    utter.rate = speaker === 'aru' ? 0.97 : 1.04;
    utter.pitch = speaker === 'aru' ? 1.02 : 1.12;
    utter.onstart = () => {
      if (activeSpeechId === speechId) onStart?.();
    };
    utter.onend = () => {
      if (activeSpeechId === speechId) {
        activeSpeechId = null;
        onEnd?.();
      }
    };
    utter.onerror = () => {
      if (activeSpeechId === speechId) {
        activeSpeechId = null;
        onEnd?.();
      }
    };
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export async function speakHostText({
  text,
  speaker,
  id,
  onStart,
  onEnd,
  onError,
}: SpeakOptions): Promise<void> {
  const cleaned = cleanSpeechText(text);
  if (!cleaned) return;

  stopHostSpeech();
  const speechId = id || `${speaker}-${Date.now()}`;
  activeSpeechId = speechId;

  try {
    const res = await fetch('/api/gemipulse/speak', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleaned, speaker }),
    });

    if (activeSpeechId !== speechId) return;

    if (!res.ok) {
      throw new Error(`TTS HTTP ${res.status}`);
    }

    const data = (await res.json()) as { audioBase64?: string; mimeType?: string };
    if (activeSpeechId !== speechId) return;

    if (!data.audioBase64) {
      throw new Error('Missing audio payload');
    }

    const bin = atob(data.audioBase64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
    const url = URL.createObjectURL(blob);
    activeObjectUrl = url;

    const audio = new Audio(url);
    activeAudio = audio;
    audio.onplay = () => {
      if (activeSpeechId === speechId) onStart?.();
    };
    audio.onended = () => {
      if (activeSpeechId === speechId) {
        stopHostSpeech();
        onEnd?.();
      }
    };
    audio.onerror = () => {
      if (activeSpeechId === speechId) {
        stopHostSpeech();
        onEnd?.();
      }
    };

    await audio.play();
  } catch {
    if (activeSpeechId !== speechId) return;
    // Smooth browser voice fallback if backend TTS isn't restarted yet or autoplay blocks fetch
    const fallbackStarted = playBrowserFallback(cleaned, speaker, speechId, onStart, onEnd);
    if (!fallbackStarted) {
      stopHostSpeech();
      onError?.('Tap once on the page to allow voice playback.');
      onEnd?.();
    }
  }
}
