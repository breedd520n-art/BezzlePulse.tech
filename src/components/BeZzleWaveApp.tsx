import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Flame,
  Music,
  Radio,
  Sparkles,
  Video,
  Waves,
} from 'lucide-react';
import type { ChatThread, PublicProfile, SocialPost, StoryItem } from '../types';
import { SocialConnectHub } from './SocialConnectHub';

interface BeZzleWaveAppProps {
  isFirebaseSignedIn: boolean;
  currentUserId: string | null;
  currentUserName: string;
  myProfile: PublicProfile | null;
  publicProfiles: PublicProfile[];
  stories: StoryItem[];
  socialPosts: SocialPost[];
  chatThreads: ChatThread[];
  initialSubTab?: any;
  onOpenConnect: () => void;
  onStartCall: (target: any) => void;
  onBackHome: () => void;
  onToast: (msg: string) => void;
  onNavigateTab?: (tab: any) => void;
}

export function BeZzleWaveApp({
  isFirebaseSignedIn,
  currentUserId,
  currentUserName,
  myProfile,
  publicProfiles,
  stories,
  socialPosts,
  chatThreads,
  initialSubTab = 'feed',
  onOpenConnect,
  onStartCall,
  onBackHome,
  onToast,
  onNavigateTab,
}: BeZzleWaveAppProps) {
  const [waveMode, setWaveMode] = useState<'visualizer' | 'social' | 'radio'>('visualizer');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animated soundwave canvas visualizer loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let step = 0;

    const renderWave = () => {
      step += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Draw glowing background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#041412');
      bgGrad.addColorStop(0.5, '#072E24');
      bgGrad.addColorStop(1, '#020C0A');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw multiple wave frequencies
      const frequencies = [
        { color: '#F5C542', alpha: 0.9, freq: 0.02, amp: 35, speed: 1.2 },
        { color: '#10B981', alpha: 0.7, freq: 0.03, amp: 25, speed: -1.5 },
        { color: '#38BDF8', alpha: 0.5, freq: 0.015, amp: 45, speed: 0.8 },
      ];

      frequencies.forEach(({ color, alpha, freq, amp, speed }) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.globalAlpha = isAudioPlaying ? alpha : alpha * 0.4;

        for (let x = 0; x < width; x += 3) {
          const wave = Math.sin(x * freq + step * speed) * Math.cos(step * 0.5) * amp;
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
    <div className="space-y-6">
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
        <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-amber-400/30">
          <Waves className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          BeZzle Wave · Immersive Audio &amp; Social Wave Hub 777
        </span>
      </div>

      {/* Main BeZzle Wave Banner & Visualizer */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061C19] via-[#0B2E29] to-[#041412] text-white border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-extrabold tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              OFFICIAL BEZZLE WAVE AUDIO APP
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
              BeZzle Wave · Soundwaves &amp; Social Audio
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              Experience Kingston's premiere soundwave visualizer, 24/7 OG Radio streaming, and community wave casts. Built by BEZZLE BEZZLE ENT. &amp; powered by BezzlePulse AI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setIsAudioPlaying((prev) => !prev);
                onToast(isAudioPlaying ? 'BeZzle Wave paused.' : 'BeZzle Wave playing live audio frequencies!');
              }}
              className={`min-h-[48px] px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl cursor-pointer ${
                isAudioPlaying
                  ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                  : 'bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-black hover:scale-105'
              }`}
            >
              <Activity className="w-4 h-4" />
              {isAudioPlaying ? 'Pause Wave Frequency' : 'Play Live Wave Audio'}
            </button>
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
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            FREQ: 432Hz · BEZZLE WAVE ENGINE 777 · {isAudioPlaying ? 'LIVE STREAM ACTIVE' : 'STANDBY'}
          </div>
        </div>

        {/* Wave App Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
          {(
            [
              { id: 'visualizer', label: 'Soundwave & Radio Studio', icon: Radio },
              { id: 'social', label: 'Wave Social Feed & DMs', icon: Waves },
              { id: 'radio', label: 'Live Calls & Audio Rooms', icon: Video },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setWaveMode(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                waveMode === id
                  ? 'bg-amber-400 text-black shadow-lg scale-105'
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
                if (onNavigateTab) onNavigateTab('scenes');
              }}
              className="w-full py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
            >
              Tune in to OG Radio →
            </button>
          </div>

          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center font-bold">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0B2523]">DARK: Bloodline 777 Wave</h3>
            <p className="text-xs text-[#526562] leading-relaxed">
              Immerse in ARUENGO Originals action-adventure audio themes and Mission 03 soundscapes.
            </p>
            <button
              type="button"
              onClick={() => {
                if (onNavigateTab) onNavigateTab('scenes');
              }}
              className="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold cursor-pointer"
            >
              Play DARK 777 Wave →
            </button>
          </div>

          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-700 flex items-center justify-center font-bold">
              <Music className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0B2523]">85/15 Distro Waves</h3>
            <p className="text-xs text-[#526562] leading-relaxed">
              Upload your tracks to BezzlePulse Wave distribution and keep 85%–90% of your global streaming royalties.
            </p>
            <button
              type="button"
              onClick={() => {
                if (onNavigateTab) onNavigateTab('distribution');
              }}
              className="w-full py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer"
            >
              Open Distribution Hub →
            </button>
          </div>
        </div>
      )}

      {/* Mode 2 & 3: Integrated Social Feed, Chats & Calls */}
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
            friendships={[]}
            chatThreads={chatThreads}
            initialSubTab={waveMode === 'radio' ? 'chats' : 'feed'}
            onOpenConnect={onOpenConnect}
            onStartCall={onStartCall}
            onBackHome={() => setWaveMode('visualizer')}
            onToast={onToast}
            onNavigateTab={onNavigateTab}
          />
        </div>
      )}
    </div>
  );
}
