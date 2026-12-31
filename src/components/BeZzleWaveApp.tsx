import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Flame,
  Music,
  Pause,
  Play,
  Radio,
  Sparkles,
  Video,
  Waves,
} from 'lucide-react';
import type {
  ChatThread,
  Friendship,
  NavTab,
  PublicProfile,
  SocialPost,
  StoryItem,
} from '../types';
import type { OutgoingCallTarget } from './CallOverlay';
import { SocialConnectHub, type SocialSubTab } from './SocialConnectHub';

interface BeZzleWaveAppProps {
  isFirebaseSignedIn: boolean;
  currentUserId: string | null;
  currentUserName: string;
  myProfile: PublicProfile | null;
  publicProfiles: PublicProfile[];
  stories: StoryItem[];
  socialPosts: SocialPost[];
  friendships: Friendship[];
  chatThreads: ChatThread[];
  initialSubTab?: SocialSubTab;
  onOpenConnect: () => void;
  onStartCall: (target: OutgoingCallTarget) => void;
  onBackHome: () => void;
  onToast: (msg: string) => void;
  onNavigateTab?: (tab: NavTab) => void;
  onJumpToOgRadio?: () => void;
  isOgRadioPlaying?: boolean;
}

export function BeZzleWaveApp({
  isFirebaseSignedIn,
  currentUserId,
  currentUserName,
  myProfile,
  publicProfiles,
  stories,
  socialPosts,
  friendships,
  chatThreads,
  initialSubTab = 'feed',
  onOpenConnect,
  onStartCall,
  onBackHome,
  onToast,
  onNavigateTab,
  onJumpToOgRadio,
  isOgRadioPlaying = false,
}: BeZzleWaveAppProps) {
  const [waveMode, setWaveMode] = useState<'visualizer' | 'social' | 'radio'>(() =>
    initialSubTab === 'chats' ? 'radio' : initialSubTab === 'feed' ? 'visualizer' : 'social',
  );
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (initialSubTab === 'chats') {
      setWaveMode('radio');
    } else if (initialSubTab === 'friends' || initialSubTab === 'profile' || initialSubTab === 'apps') {
      setWaveMode('social');
    }
  }, [initialSubTab]);

  // Clean up Web Audio harmonic wave engine on unmount
  useEffect(() => {
    return () => {
      oscNodesRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped
        }
      });
      oscNodesRef.current = [];
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      analyserRef.current = null;
      gainNodeRef.current = null;
    };
  }, []);

  const stopWaveAudio = () => {
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    oscNodesRef.current = [];
    if (gainNodeRef.current && audioCtxRef.current) {
      try {
        gainNodeRef.current.disconnect();
      } catch {
        // ignore
      }
    }
    gainNodeRef.current = null;
    setIsAudioPlaying(false);
  };

  const handleToggleWaveAudio = async () => {
    if (isAudioPlaying) {
      stopWaveAudio();
      onToast('BeZzle Wave audio paused.');
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        onToast('Web Audio is not supported on this browser.');
        return;
      }
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.6);

      // Gentle 432Hz + 216Hz + 648Hz ambient Caribbean chord wave
      const freqs = [216, 432, 648];
      const oscs = freqs.map((hz, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 1 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(hz, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.45 : idx === 1 ? 0.4 : 0.15, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
        return osc;
      });

      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      oscNodesRef.current = oscs;
      gainNodeRef.current = masterGain;
      analyserRef.current = analyser;
      setIsAudioPlaying(true);
      onToast('BeZzle Wave live 432Hz frequency active.');
    } catch {
      onToast('Could not start live wave audio right now.');
    }
  };

  // Animated soundwave canvas visualizer driven by real AnalyserNode when active
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let step = 0;
    const dataArray = new Uint8Array(128);

    const renderWave = () => {
      step += isAudioPlaying ? 0.065 : 0.025;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#041412');
      bgGrad.addColorStop(0.5, '#072E24');
      bgGrad.addColorStop(1, '#020C0A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      let audioEnergy = 0;
      if (isAudioPlaying && analyserRef.current) {
        analyserRef.current.getByteTimeDomainData(dataArray);
        for (let i = 0; i < dataArray.length; i += 1) {
          audioEnergy += Math.abs(dataArray[i] - 128);
        }
        audioEnergy = Math.min(2.2, (audioEnergy / dataArray.length) / 14);
      }

      const activeScale = isAudioPlaying ? 0.9 + audioEnergy : 0.45;

      const frequencies = [
        { color: '#F5C542', alpha: 0.92, freq: 0.018, amp: 46 * activeScale, speed: 1.3 },
        { color: '#10B981', alpha: 0.8, freq: 0.028, amp: 32 * activeScale, speed: -1.6 },
        { color: '#38BDF8', alpha: 0.65, freq: 0.013, amp: 56 * activeScale, speed: 0.9 },
      ];

      frequencies.forEach(({ color, alpha, freq, amp, speed }) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = isAudioPlaying ? 3.5 : 2.5;
        ctx.globalAlpha = isAudioPlaying ? alpha : alpha * 0.5;

        for (let x = 0; x < width; x += 3) {
          let ripple = 0;
          if (isAudioPlaying && analyserRef.current) {
            const sampleIdx = Math.floor((x / width) * dataArray.length);
            ripple = ((dataArray[sampleIdx] - 128) / 128) * 34;
          }
          const wave = Math.sin(x * freq + step * speed) * Math.cos(step * 0.45) * amp + ripple;
          const y = centerY + wave;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(renderWave);
    };

    renderWave();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isAudioPlaying]);

  return (
    <div id="bezzle-wave-app" className="space-y-6">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Live Feed
        </button>
        <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 bg-[#061C19] px-3 py-1 rounded-full border border-amber-400/40">
          <Waves className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          BeZzle Wave · Audio, Social &amp; Live Calls
        </span>
      </div>

      {/* Main BeZzle Wave Banner & Visualizer */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061C19] via-[#0B2E29] to-[#041412] text-white border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-xl">
            <img
              src="/assets/aistudio/logo_neon_pulse.gif"
              alt="BeZzle Wave pulsing logo"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-amber-400/60 shadow-[0_0_24px_rgba(16,185,129,0.45)] shrink-0"
            />
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[11px] font-extrabold tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                OFFICIAL BEZZLE WAVE APP
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-white tracking-tight">
                BeZzle Wave
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                Live 432Hz soundwave studio, 24/7 OG Radio streaming, community feed, direct messages, and face-to-face video calls — all in one hub.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleToggleWaveAudio()}
              className={`min-h-[46px] px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl cursor-pointer ${
                isAudioPlaying
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-black hover:scale-105'
              }`}
            >
              {isAudioPlaying ? <Pause className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
              {isAudioPlaying ? 'Pause Wave Audio' : 'Play Live Wave Audio'}
            </button>
            {onJumpToOgRadio && (
              <button
                type="button"
                onClick={onJumpToOgRadio}
                className={`min-h-[46px] px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 border transition-all cursor-pointer ${
                  isOgRadioPlaying
                    ? 'bg-red-600 text-white border-red-400 animate-pulse'
                    : 'bg-white/10 hover:bg-white/20 text-amber-300 border-amber-400/50'
                }`}
              >
                {isOgRadioPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-amber-300" />}
                {isOgRadioPlaying ? 'OG Radio On Air' : 'Play OG Radio 24/7'}
              </button>
            )}
          </div>
        </div>

        {/* Live Audio Visualizer Canvas Container */}
        <div className="relative z-10 w-full aspect-[21/9] sm:aspect-[3/1] bg-black/60 rounded-2xl overflow-hidden border border-emerald-500/30 shadow-inner flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={900}
            height={300}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[11px] font-mono text-amber-300 flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isAudioPlaying ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'
              }`}
            />
            FREQ: 432Hz · BEZZLE WAVE · {isAudioPlaying ? 'LIVE AUDIO ACTIVE' : 'STANDBY'}
          </div>
        </div>

        {/* Wave App Mode Switcher */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
          {(
            [
              { id: 'visualizer', label: 'Soundwave & Radio Studio', icon: Radio },
              { id: 'social', label: 'Wave Feed, Stories & Friends', icon: Waves },
              { id: 'radio', label: 'Live Calls & DMs', icon: Video },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setWaveMode(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                waveMode === id
                  ? 'bg-amber-400 text-black shadow-lg'
                  : 'bg-white/10 text-emerald-100 hover:bg-white/20'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Mode 1: Soundwave & Radio Studio */}
      {waveMode === 'visualizer' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-600 flex items-center justify-center font-bold">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0B2523]">OG Radio 24/7 Wave</h3>
            <p className="text-xs text-[#526562] leading-relaxed">
              Non-stop clean reggae &amp; dancehall rotation spinning live with instant royalty rewards (+0.05 USDC per stream).
            </p>
            <button
              type="button"
              onClick={() => {
                if (onJumpToOgRadio) {
                  onJumpToOgRadio();
                } else {
                  onNavigateTab?.('scenes');
                }
              }}
              className="w-full py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
            >
              {isOgRadioPlaying ? 'Pause OG Radio' : 'Tune in to OG Radio →'}
            </button>
          </div>

          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center font-bold">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0B2523]">DARK: Bloodline 777</h3>
            <p className="text-xs text-[#526562] leading-relaxed">
              Jump directly to ARUENGO Originals&apos; action-adventure game reveal and Mission 03 showcase.
            </p>
            <button
              type="button"
              onClick={() => {
                onNavigateTab?.('scenes');
                window.setTimeout(() => {
                  document.getElementById('dark-bloodline-777')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 120);
              }}
              className="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold cursor-pointer"
            >
              Open DARK 777 →
            </button>
          </div>

          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-700 flex items-center justify-center font-bold">
              <Music className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0B2523]">85/15 Distro Waves</h3>
            <p className="text-xs text-[#526562] leading-relaxed">
              Upload your tracks to BezzlePulse distribution and keep 85%–90% of your global streaming royalties.
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab?.('distribution')}
              className="w-full py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer"
            >
              Open Distribution Hub →
            </button>
          </div>
        </div>
      )}

      {/* Mode 2 & 3: Integrated Social Feed, Stories, Friends, Chats & Calls */}
      {(waveMode === 'social' || waveMode === 'radio') && (
        <div className="bg-white border border-[#E3DAC9] rounded-3xl p-4 sm:p-6 shadow-lg">
          <SocialConnectHub
            isFirebaseSignedIn={isFirebaseSignedIn}
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            myProfile={myProfile}
            publicProfiles={publicProfiles}
            stories={stories}
            socialPosts={socialPosts}
            friendships={friendships}
            chatThreads={chatThreads}
            initialSubTab={waveMode === 'radio' ? 'chats' : initialSubTab === 'apps' ? 'apps' : 'feed'}
            onOpenConnect={onOpenConnect}
            onStartCall={onStartCall}
            onBackHome={() => setWaveMode('visualizer')}
            onToast={onToast}
            onNavigateTab={onNavigateTab}
            onJumpToSection={(sectionId) => {
              onNavigateTab?.('scenes');
              window.setTimeout(() => {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 120);
            }}
          />
        </div>
      )}
    </div>
  );
}
