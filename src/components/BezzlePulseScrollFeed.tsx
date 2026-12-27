import { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Flame,
  Heart,
  MessageCircle,
  Radio,
  Share2,
  Smartphone,
  Tv,
  Volume2,
  Zap,
} from 'lucide-react';
import type { NavTab } from '../types';

interface ReelCard {
  id: string;
  badge: string;
  title: string;
  youtubeId: string;
  category: 'music' | 'radio' | 'tv' | 'viral';
}

const FEED_CARDS: ReelCard[] = [
  {
    id: 'music-1',
    badge: '🎵 MUSIC',
    title: 'King Swagah — Harder (KingSwagahVEVO)',
    youtubeId: 'e0yY51RzudU',
    category: 'music',
  },
  {
    id: 'radio-1',
    badge: '📻 RADIO',
    title: 'DJ Kenny — Money Walk (Nonstop Dancehall Heat)',
    youtubeId: '6ll7JZOXHgk',
    category: 'radio',
  },
  {
    id: 'tv-1',
    badge: '📺 TV',
    title: 'Silent Nation JA — Most Wanted (Dream-Sound Media)',
    youtubeId: 'S2j24mPvULc',
    category: 'tv',
  },
  {
    id: 'viral-1',
    badge: '🔥 VIRAL',
    title: 'King Swagah — Not Giving Up (Official Music Video HD)',
    youtubeId: 'ROu_bK7b4x8',
    category: 'viral',
  },
];

interface BezzlePulseScrollFeedProps {
  onNavigateTab: (tab: NavTab) => void;
  onToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function BezzlePulseScrollFeed({
  onNavigateTab,
  onToast,
}: BezzlePulseScrollFeedProps) {
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const [bulletinTitle, setBulletinTitle] = useState('');
  const [bulletinBody, setBulletinBody] = useState('');

  const handleLike = (id: string) => {
    setLikes((prev) => {
      const nextState = !prev[id];
      if (nextState) {
        onToast?.('❤️ Liked! +10 BP added to your explorer balance.', 'success');
      }
      return { ...prev, [id]: nextState };
    });
  };

  const openWhatsApp = (msg: string) => {
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = (title: string) => {
    const text = `💓 BezzlePulse: ${title}\nWatch live at ${window.location.origin}`;
    if (navigator.share) {
      void navigator.share({ title: 'BezzlePulse', text, url: window.location.origin });
    } else {
      openWhatsApp(text);
    }
  };

  const handleBulletinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulletinTitle.trim() || !bulletinBody.trim()) {
      onToast?.('Title and bulletin text are required.', 'error');
      return;
    }
    const msg = `💓 BEZZLEPULSE BULLETIN\nTitle: ${bulletinTitle.trim()}\nDetails: ${bulletinBody.trim()}`;
    openWhatsApp(msg);
    onToast?.('Bulletin opened in WhatsApp for editorial approval!', 'info');
    setBulletinTitle('');
    setBulletinBody('');
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white py-4 px-2 sm:px-4">
      <div className="max-w-md mx-auto space-y-4">
        {/* Top Sticky Header */}
        <div className="sticky top-16 z-20 flex items-center justify-between p-3 rounded-2xl bg-[#070707]/95 backdrop-blur-md border border-[#222] shadow-md">
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight text-white leading-none">
              BEZZLEPULSE
            </span>
            <span className="text-[9px] font-bold tracking-[2.5px] text-[#ff2d55] mt-1">
              MUSIC • RADIO • TV • COMMUNITY
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#ff2d55] text-white font-black text-[11px] tracking-wider animate-pulse">
              ● LIVE
            </span>
            <a
              href="/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#1a1a1a] text-gray-400 hover:text-white"
              title="Open standalone raw feed"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 85/15 Music Distribution Banner directly above feed */}
        <button
          type="button"
          onClick={() => onNavigateTab('distribution')}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#ff2d55] to-[#f5c542] hover:brightness-110 active:scale-98 text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between shadow-[0_4px_24px_rgba(255,45,85,0.4)] transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">💓</span>
            <span className="text-left font-black">
              FREE MUSIC DISTRIBUTION
              <span className="block text-[10px] text-white/90 font-mono font-bold">
                ARTIST 85% / DISTRIBUTION 15% · $0 UPLOAD
              </span>
            </span>
          </div>
          <div className="px-2.5 py-1 rounded-xl bg-black/40 text-white text-xs font-bold flex items-center gap-1">
            <span>UPLOAD</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </button>

        {/* Vertical Snap Scroll Container (82vh per card) */}
        <div className="h-[78vh] sm:h-[82vh] overflow-y-auto snap-y snap-mandatory rounded-3xl border border-[#222] bg-[#0c0c0c] no-scrollbar shadow-inner">
          {FEED_CARDS.map((card) => {
            const isLiked = Boolean(likes[card.id]);
            return (
              <div
                key={card.id}
                className="h-[78vh] sm:h-[82vh] snap-start flex flex-col bg-[#111] border-b border-[#222] p-2 sm:p-3 relative"
              >
                {/* Embedded YouTube Player */}
                <div className="flex-1 w-full rounded-2xl overflow-hidden bg-black relative shadow-lg">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${card.youtubeId}?rel=0&autoplay=0&enablejsapi=1`}
                    title={card.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0 absolute inset-0"
                  />
                </div>

                {/* Card Controls & Community Actions */}
                <div className="pt-3 pb-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#ff2d55] text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
                      {card.badge}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">
                      BezzlePulse Official Feed
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                    {card.title}
                  </h3>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleLike(card.id)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        isLiked
                          ? 'bg-red-600 text-white shadow-md'
                          : 'bg-white hover:bg-gray-100 text-black'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
                      <span>{isLiked ? 'Liked' : 'Like'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openWhatsApp(`BezzlePulse Live: ${card.title}`)}
                      className="py-2.5 px-2 rounded-xl bg-[#ff2d55] hover:bg-[#e0264b] text-white text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(card.title)}
                      className="py-2.5 px-2 rounded-xl bg-[#f5c542] hover:bg-[#e5b637] text-black text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Community Box */}
        <div className="p-5 rounded-3xl bg-[#111] border border-[#222] space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">🤝</span>
            <h2 className="text-sm font-black text-[#ff2d55] uppercase tracking-wider">
              COMMUNITY
            </h2>
          </div>
          <p className="text-xs text-gray-300">
            Join the community, request song shoutouts, or get artist promotion directly on WhatsApp.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => openWhatsApp('Hello BezzlePulse, I want to join the community')}
              className="py-3 px-3 rounded-2xl bg-[#ff2d55] hover:brightness-110 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              💬 JOIN
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp('Hello BezzlePulse, I want shoutout/promotion for my music')}
              className="py-3 px-3 rounded-2xl bg-[#f5c542] hover:brightness-110 text-black font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              📣 PROMOTION
            </button>
            <button
              type="button"
              onClick={() => {
                onToast?.('BezzlePulse is an installable PWA. Tap menu ⋮ > Add to Home Screen.', 'info');
              }}
              className="py-3 px-3 rounded-2xl bg-white hover:bg-gray-100 text-black font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              📱 INSTALL APP
            </button>
          </div>
        </div>

        {/* Bulletin Box */}
        <form onSubmit={handleBulletinSubmit} className="p-5 rounded-3xl bg-[#111] border border-[#222] space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">📰</span>
            <h2 className="text-sm font-black text-[#ff2d55] uppercase tracking-wider">
              BULLETIN
            </h2>
          </div>
          <p className="text-xs text-gray-400">
            Submit community news, events, party dates, or music releases for editorial approval.
          </p>
          <input
            type="text"
            required
            value={bulletinTitle}
            onChange={(e) => setBulletinTitle(e.target.value)}
            placeholder="Title *"
            className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-xs focus:outline-none focus:border-[#ff2d55]"
          />
          <textarea
            required
            rows={3}
            value={bulletinBody}
            onChange={(e) => setBulletinBody(e.target.value)}
            placeholder="What, where, when? *"
            className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-xs focus:outline-none focus:border-[#ff2d55]"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#ff2d55] hover:bg-[#e0264b] text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
          >
            SEND FOR APPROVAL
          </button>
        </form>

        {/* Credits Box */}
        <div className="text-center p-5 rounded-3xl bg-[#100004] border-2 border-[#ff2d55]">
          <b className="text-[#ff2d55] text-xs tracking-widest uppercase block mb-1">
            👑 CREDITS
          </b>
          <p className="text-xs font-bold text-white">BezzlePulse Feed &amp; Distribution Engine</p>
          <p className="text-[11px] text-gray-400 mt-1">
            Created by <b className="text-[#ff2d55]">Bishmeezy Bezzle Bezzle</b>
          </p>
          <p className="text-[10px] text-gray-500 mt-1">© 2026 Bishmeezy Bezzle Bezzle</p>
        </div>
      </div>
    </div>
  );
}
