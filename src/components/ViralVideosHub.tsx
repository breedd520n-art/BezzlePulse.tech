import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  ExternalLink,
  Flame,
  Globe,
  Heart,
  Pause,
  Play,
  Radar,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Tv,
  Video,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { HighResYtImage } from './HighResYtImage';
import { UniversalShareBar } from './UniversalShareBar';
import type { ViralVideoItem } from '../types';

interface ViralVideosHubProps {
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
  onBackToHome?: () => void;
}

const VIRAL_VIDEOS_CATALOG: ViralVideoItem[] = [
  {
    id: 'viral-nora-vs-aru-ep-002',
    title: 'Nora vs ARU Ep. 002: A Who Tief Mi Name? 😂 | Meet Meta Trap 🇯🇲 #Shorts',
    creatorName: 'OG Circle Originals (@OGCircleOriginals)',
    channelName: 'OG Circle Originals · Yard Kings 777',
    viewsCount: 18500,
    sharesCount: 1420,
    velocityLabel: 'NEW ON YOUTUBE SHORTS · NORA vs ARU EP. 002',
    durationLabel: 'SHORT',
    youtubeId: 'kAwQE48WAGk',
    posterUrl: '/assets/aistudio/Screenshot_20261230-132545_5cad4e26.png',
    category: 'Master Commercial',
    createdAtMs: Date.now(),
  },
  {
    id: 'viral-aruengo-777-dark-bloodline',
    title: 'ARUENGO 777 — AI-Powered Management for Trapaneur × DARK: Bloodline 777 World Premiere',
    creatorName: 'ARUENGO Originals · Orize’n Global × Trapaneur',
    channelName: 'Orize’n Global · OGSMM',
    viewsCount: 248000,
    sharesCount: 19400,
    velocityLabel: 'NEW · DARK: BLOODLINE 777 · ARUENGO 777',
    durationLabel: '1:11',
    videoUrl: '/assets/aistudio/VID-20261230-WA0021_1__79a0c453.mp4',
    posterUrl: '/assets/aistudio/IMG-20261230-WA0020_c8a5fa32.jpg',
    category: 'Master Commercial',
    createdAtMs: Date.now(),
  },
  {
    id: 'viral-sting-classic-clash',
    title: 'STING ARCHIVE — Vybz Kartel vs Mavado @ Reggae Sting Jamaica (2008)',
    creatorName: 'Sting Jamaica Classic Archive',
    channelName: 'Vybz Kartel GazaNation',
    viewsCount: 14800000,
    sharesCount: 690000,
    velocityLabel: '🔥 STING HIGHLIGHTS & HOLIDAY EVENTS',
    durationLabel: '12:45',
    youtubeId: 'H_gwDl-1hHA',
    posterUrl: 'https://i.ytimg.com/vi/H_gwDl-1hHA/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 25,
  },
  {
    id: 'viral-dj-khaled-you-remind-me',
    title: 'DJ Khaled — "You Remind Me" ft. Vybz Kartel, Buju Banton, Bounty Killer, Mavado, RoryStoneLove & Kaylan',
    creatorName: 'DJ Khaled × Jamaica Legends (Aalam of God)',
    channelName: 'DJKhaledVEVO',
    viewsCount: 11200000,
    sharesCount: 540000,
    velocityLabel: '🔥 WE THE BEST × JAMAICA · 2025',
    durationLabel: '4:18',
    youtubeId: 'GwWQxLA03yw',
    posterUrl: 'https://i.ytimg.com/vi/GwWQxLA03yw/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 50,
  },
  {
    id: 'viral-dj-khaled-tskmn',
    title: 'DJ Khaled — "These Streets Know My Name" ft. Skillibeng, Buju Banton, Capleton, Bounty Killer & Sizzla',
    creatorName: 'DJ Khaled × Jamaica All-Stars (God Did)',
    channelName: 'DJKhaledVEVO',
    viewsCount: 9650000,
    sharesCount: 425000,
    velocityLabel: '👑 GOD DID · JAMAICA ANTHEM',
    durationLabel: '4:31',
    youtubeId: 'XLH7ZuhEgE4',
    posterUrl: 'https://i.ytimg.com/vi/XLH7ZuhEgE4/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 75,
  },
  {
    id: 'viral-downsound-joe-skatta',
    title: 'Joe Bogdanovich & Skatta Burrell — Music Industry, Sumfest & Loyalty',
    creatorName: 'DownSound Entertainment · Reggae Sumfest',
    channelName: 'Q MDON',
    viewsCount: 1520000,
    sharesCount: 78000,
    velocityLabel: '🇯🇲 DOWNSOUND & REGGAE SUMFEST',
    durationLabel: '18:40',
    youtubeId: 'bsC-wegam9I',
    posterUrl: 'https://i.ytimg.com/vi/bsC-wegam9I/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 100,
  },
  {
    id: 'viral-foota-hype-onstage',
    title: "Foota Hype On: Joe's Sumfest, Bounty & Who Is Hot (Onstage TV)",
    creatorName: 'Foota Hype × Onstage TV',
    channelName: 'Onstage TV',
    viewsCount: 2340000,
    sharesCount: 121000,
    velocityLabel: '🎙️ FOOTA HYPE COMMENTARY',
    durationLabel: '14:22',
    youtubeId: 'CVATuEqPA7o',
    posterUrl: 'https://i.ytimg.com/vi/CVATuEqPA7o/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 200,
  },
  {
    id: 'viral-gaza-every-season',
    title: 'Vybz Kartel & Likkle Vybz — "Every Season" (The Sun Album · Dec 2026)',
    creatorName: 'Vybz Kartel × Likkle Vybz (Gaza)',
    channelName: 'VybzKartelVEVO',
    viewsCount: 8420000,
    sharesCount: 412000,
    velocityLabel: '☀️ EVERYTHING GAZA · #EVERYSEASON',
    durationLabel: '3:12',
    youtubeId: 'VtuT5TCrKwU',
    posterUrl: '/assets/aistudio/Screenshot_20261224-073806_efcf97e0.png',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 300,
  },
  {
    id: 'viral-gaza-trip-to-the-moon',
    title: 'Vybz Kartel & Likkle Addi — "Trip To The Moon" (The Sun Album · Dec 2026)',
    creatorName: 'Vybz Kartel × Likkle Addi (Gaza)',
    channelName: 'VybzKartelVEVO',
    viewsCount: 6950000,
    sharesCount: 328000,
    velocityLabel: '🔥 THE SUN ALBUM · GAZA EMPIRE',
    durationLabel: '3:08',
    youtubeId: 'Hz4VKmSvO58',
    posterUrl: 'https://i.ytimg.com/vi/Hz4VKmSvO58/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 600,
  },
  {
    id: 'viral-dangel-korra-obidi-hwt',
    title: 'HALF WAY TREE TRAFFIC STOP — Korra Obidi & D’Angel (2026 · 207K+ Likes)',
    creatorName: 'D’Angel × Korra Obidi',
    channelName: 'UNIVERSAL 876 TV',
    viewsCount: 4180000,
    sharesCount: 196000,
    velocityLabel: '🔥 VIRAL HWT CROSSOVER · 207K LIKES',
    durationLabel: '2:56',
    youtubeId: 'wV-H9aybCyM',
    posterUrl: 'https://i.ytimg.com/vi/wV-H9aybCyM/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 1000,
  },
  {
    id: 'viral-prapking-spin-time',
    title: 'Prap King, Money Pallet & Flash Point — "Spin Time" (Official Audio)',
    creatorName: 'Prap King × Money Pallet (PrapKingVEVO)',
    channelName: 'PrapKingVEVO',
    viewsCount: 1280000,
    sharesCount: 74000,
    velocityLabel: '🔥 PRAP KING & CREW BLOW-UP',
    durationLabel: '3:02',
    youtubeId: 'QqlSTuMzKRw',
    posterUrl: '/assets/aistudio/prapking_noother_jacket.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 2000,
  },
  {
    id: 'viral-dizzle-ja-ppp-tour',
    title: 'Dizzle JA — Live Public Park Pop-Up Tour @ Santa Monica Beach (LA)',
    creatorName: 'Dizzle JA · La-Fam Entertainment JA',
    channelName: 'Los Angeles to Jamaica adventures',
    viewsCount: 940000,
    sharesCount: 61000,
    velocityLabel: '🌍 DIZZLE JA MEMORIES & TOUR EVENTS',
    durationLabel: '4:18',
    youtubeId: 'zNsaFVKfMvo',
    posterUrl: 'https://i.ytimg.com/vi/zNsaFVKfMvo/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3500,
  },
  {
    id: 'viral-trapycal-ioctane-glory',
    title: 'I-Octane, Trapycal & Deano Deann — "GLORY" (Official Audio · 2026)',
    creatorName: 'Trapycal × I-Octane (TrapycalVEVO)',
    channelName: 'TrapycalVEVO',
    viewsCount: 1640000,
    sharesCount: 92000,
    velocityLabel: '🔥 TRAPYCAL × I-OCTANE · 2026 COLLAB',
    durationLabel: '3:14',
    youtubeId: 'lSGMHhiwbz8',
    posterUrl: 'https://i.ytimg.com/vi/lSGMHhiwbz8/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 5000,
  },
  {
    id: 'viral-jungo-dungo-gyal-wine-up',
    title: 'JUNGO DUNGO — "Gyal Wine Up" (Soca Dance · Yawd Boss Movement)',
    creatorName: 'Jungo Dungo Boss (@jungobossofficial8110)',
    channelName: 'Yawd Boss Movement',
    viewsCount: 890000,
    sharesCount: 54000,
    velocityLabel: '👑 JUNGO DUNGO BOSS BLOW-UP',
    durationLabel: '2:45',
    youtubeId: 'ra9uXzXHWBI',
    posterUrl: 'https://i.ytimg.com/vi/ra9uXzXHWBI/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 10000,
  },
  {
    id: 'viral-ioctane-lose-a-friend',
    title: 'I-Octane — "Lose A Friend" (Official Video · @IOctaneOfficial)',
    creatorName: 'I-Octane (@realioctane · Conquer The Globe)',
    channelName: 'I-Octane Official',
    viewsCount: 9840000,
    sharesCount: 412000,
    velocityLabel: '👑 REAL I-OCTANE WORLDWIDE BLOW-UP',
    durationLabel: '3:51',
    youtubeId: 'CDK3k9nS92w',
    posterUrl: 'https://i.ytimg.com/vi/CDK3k9nS92w/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 15000,
  },
  {
    id: 'viral-ioctane-my-life',
    title: 'I-Octane — "My Life" (Official Video · Conquer The Globe)',
    creatorName: 'I-Octane (@realioctane · Sandy Bay, Clarendon)',
    channelName: 'I-Octane Official',
    viewsCount: 7420000,
    sharesCount: 318000,
    velocityLabel: '🔥 CONQUER THE GLOBE · GOD & I (2025)',
    durationLabel: '3:48',
    youtubeId: 'SUL0r9ndWNQ',
    posterUrl: 'https://i.ytimg.com/vi/SUL0r9ndWNQ/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 30000,
  },
  {
    id: 'viral-bezzlepulse-brand-new-flow-promo',
    title: 'BezzlePulse Official Promo — "Brand New Flow" (Dizzle JA ft. Bish Meezy)',
    creatorName: 'Dizzle JA ft. Bish Meezy × BezzlePulse',
    channelName: 'BezzlePulse Official Promo Reels',
    viewsCount: 4850000,
    sharesCount: 234000,
    velocityLabel: '🔥 NEW PROMO REEL · BRAND NEW FLOW',
    durationLabel: '0:30',
    videoUrl: '/assets/aistudio/bezzlepulse_brand_new_flow_promo.mp4',
    posterUrl: '/assets/aistudio/bezzlepulse_promo_poster.jpg',
    category: 'Master Commercial',
    createdAtMs: Date.now() - 45000,
  },
  {
    id: 'viral-bezzlepulse-money-tree-promo',
    title: 'BezzlePulse Official Promo — "Money Tree" (Dizzle JA & Bish Meezy)',
    creatorName: 'Dizzle JA & Bish Meezy × BezzlePulse',
    channelName: 'BezzlePulse Official Promo Reels',
    viewsCount: 4620000,
    sharesCount: 219000,
    velocityLabel: '💰 NEW PROMO REEL · MONEY TREE',
    durationLabel: '0:30',
    videoUrl: '/assets/aistudio/bezzlepulse_money_tree_promo.mp4',
    posterUrl: '/assets/aistudio/bezzlepulse_promo_poster.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 60000,
  },
  {
    id: 'viral-bugle-thank-you-lord',
    title: 'Bugle — "Thank You Lord" feat. Buju Banton & Damian "Jr. Gong" Marley (Apex Album)',
    creatorName: 'Bugle (An9ted Entertainment)',
    channelName: 'Bugle An9ted Official',
    viewsCount: 4120000,
    sharesCount: 184000,
    velocityLabel: '👑 APEX ALBUM · GRAMMY-NOMINATED ANTHEM',
    durationLabel: '4:06',
    youtubeId: 'ToA5HGy1q70',
    posterUrl: 'https://i.ytimg.com/vi/ToA5HGy1q70/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 120000,
  },
  {
    id: 'viral-bugle-apex-live-movement',
    title: 'Bugle — "Apex Live" Free Community Concert Movement (Olympic Gardens, Tivoli & Payne Land)',
    creatorName: 'Bugle × Apex Live Movement',
    channelName: 'Bugle An9ted Official',
    viewsCount: 2380000,
    sharesCount: 112000,
    velocityLabel: '🇯🇲 REVIVING LIVE REGGAE IN COMMUNITIES',
    durationLabel: '5:22',
    youtubeId: 'XVWdKANq9dA',
    posterUrl: 'https://i.ytimg.com/vi/XVWdKANq9dA/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 180000,
  },
  {
    id: 'viral-surprise-live-dj-edge105',
    title: 'SURPRISE SUPERSTAR BLOW-UP — Live DJ Studio Session (The Edge 105 FM · Kingston, JA)',
    creatorName: 'Surprise Live DJ · The Edge 105 FM',
    channelName: 'The Edge 105 FM Studio · BezzlePulse',
    viewsCount: 6420000,
    sharesCount: 289000,
    velocityLabel: '🔥 SURPRISE LIVE DJ SUPERSTAR TAKEOVER',
    durationLabel: '1:13',
    videoUrl: '/assets/aistudio/VID-20261223-WA0036_f73e16bc.mp4',
    posterUrl: '/assets/aistudio/surprise_dj_poster.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 300000,
  },
  {
    id: 'viral-bishmeezy-out-now-superstar',
    title: 'Bishmeezy Out Now!!! — 3D Superstar Avatar & Vivid Blue Hoodie ($69.99)',
    creatorName: 'Bishmeezy × Bezzle Bezzle ENT',
    channelName: 'Bezzle Bezzle ENT · Holiday Premiere',
    viewsCount: 6180000,
    sharesCount: 245000,
    velocityLabel: '👑 #1 HOLIDAY SUPERSTAR BLOW-UP',
    durationLabel: '0:24',
    videoUrl: '/assets/aistudio/FB_VID_8949084691215158606_2fa24d5b.mp4',
    posterUrl: '/assets/aistudio/avatar_0c89ecc8.png',
    category: 'Master Commercial',
    createdAtMs: Date.now() - 600000,
  },
  {
    id: 'viral-bishmeezy-role-out-anthem',
    title: 'Role Out...!!!! Bishmeezy 🔥🔥🔥 — Crewneck ($32.99 · Code 2CA6D7PELB)',
    creatorName: 'Bishmeezy × Bezzle Bezzle ENT',
    channelName: 'Bezzle Bezzle ENT · Worldwide',
    viewsCount: 5790000,
    sharesCount: 218000,
    velocityLabel: '🔥 ROLE OUT WORLDWIDE · +480% Hourly',
    durationLabel: '0:31',
    videoUrl: '/assets/aistudio/FB_VID_4419206922954435981_68a29945.mp4',
    posterUrl: '/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 900000,
  },
  {
    id: 'viral-00-aru-aruengo-identity',
    title: 'ARU — The Face of ARUENGO · The Neura Legacy (BezzlePulse Official Reveal)',
    creatorName: 'ARU · ARUENGO × BezzlePulse',
    channelName: 'BezzlePulse Official',
    viewsCount: 5420000,
    sharesCount: 186000,
    velocityLabel: '✨ NEW IDENTITY · #1 Trending Worldwide',
    durationLabel: '1:05',
    videoUrl: '/assets/aistudio/VID-20261222-WA0024_9ff4e784.mp4',
    posterUrl: '/assets/aistudio/logo_dd1cb3d5.png',
    category: 'Neura AI',
    createdAtMs: Date.now() - 1800000,
  },
  {
    id: 'viral-00a-zidan-xqlusiv-freeflow',
    title: 'Zidan Xqlusiv Dancer — "FREE FLOW" (Hits Not Myths · Xckusiv Dance Crew, St. Thomas)',
    creatorName: 'Zidan Xqlusiv (Sedon Coke)',
    channelName: 'Xqlusiv Dance Crew · St. Thomas',
    viewsCount: 2180000,
    sharesCount: 145000,
    velocityLabel: '⚡ FREE FLOW BLOW-UP · Hits Not Myths Worldwide',
    durationLabel: '6:09',
    youtubeId: 'ylZc_TWy3Xk',
    posterUrl: '/assets/aistudio/Screenshot_20261230-085008_4e7dab93.png',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 900000,
  },
  {
    id: 'viral-00-zidan-xqlusiv-dancer',
    title: 'Zidan Xqlusiv Dancer — "The Type of Vibes We Need for 2027" (Xqlusiv Dancers, St. Thomas)',
    creatorName: 'Zidan Xqlusiv (Sedon Coke)',
    channelName: 'Xqlusiv Dance Crew · St. Thomas',
    viewsCount: 1640000,
    sharesCount: 96000,
    velocityLabel: '🔥 ST. THOMAS VIBES · Blowing Up Worldwide',
    durationLabel: '3:20',
    youtubeId: 'EXmlgcpc1L0',
    posterUrl: '/assets/aistudio/Screenshot_20261228-083338_c1047b76.png',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 2100000,
  },
  {
    id: 'viral-00b-mutabaruka-young-muta',
    title: 'Mutabaruka & Grandson Young Muta — "Dis Poem" to "Feelings" & "Thank You Jah"',
    creatorName: 'Mutabaruka × Young Muta',
    channelName: 'Reggaeville · YunggMutaVEVO',
    viewsCount: 3920000,
    sharesCount: 174000,
    velocityLabel: '🔥 Generational Roots Lineage · Trending',
    durationLabel: '3:42',
    youtubeId: '0S959lOZKDE',
    posterUrl: 'https://i.ytimg.com/vi/0S959lOZKDE/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 2400000,
  },
  {
    id: 'viral-00c-ibrahim-traore-burkina',
    title: 'Captain Ibrahim Traoré — Bold Pan-African Message on Sovereignty, Agriculture & Youth',
    creatorName: 'Capt. Ibrahim Traoré',
    channelName: 'Burkina Faso · Pan-African Wire',
    viewsCount: 4650000,
    sharesCount: 215000,
    velocityLabel: '🌍 #1 Pan-African Speech · Going Global',
    durationLabel: '14:20',
    youtubeId: 'ihEd_AaK4VA',
    posterUrl: 'https://i.ytimg.com/vi/ihEd_AaK4VA/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 2700000,
  },
  {
    id: 'viral-00d-holness-babsy-grange',
    title: 'PM Andrew Holness & Hon. Olivia "Babsy" Grange — Jamaica Culture, Sport & Progress',
    creatorName: 'PM Andrew Holness & Babsy Grange',
    channelName: 'JIS Jamaica · Cultural Wire',
    viewsCount: 1480000,
    sharesCount: 68000,
    velocityLabel: '🇯🇲 Jamaica Pride & Culture Surge',
    durationLabel: '6:12',
    youtubeId: '32XovboK1WY',
    posterUrl: 'https://i.ytimg.com/vi/32XovboK1WY/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3000000,
  },
  {
    id: 'viral-01-neura-caribbean',
    title: 'Neura AI | Caribbean Unity – Born from Caribbean Creativity, Built for the World',
    creatorName: 'BezzlePulse',
    channelName: 'TRAPANEUR',
    viewsCount: 4850000,
    sharesCount: 142000,
    velocityLabel: '#1 Trending Worldwide · +340% Hourly',
    durationLabel: '0:19',
    youtubeId: '6ejSatN-X1I',
    posterUrl: 'https://i.ytimg.com/vi/6ejSatN-X1I/hq720.jpg',
    category: 'Neura AI',
    createdAtMs: Date.now() - 3600000 * 12,
  },
  {
    id: 'viral-02-feel-the-pulse',
    title: 'Feel the Pulse · Official Anthem Commercial (Yuh a Pulse?)',
    creatorName: 'Bezzle Bezzle Ent x Bishmeezy',
    channelName: 'BezzlePulse TV',
    viewsCount: 3210000,
    sharesCount: 98000,
    velocityLabel: 'Viral Smash · Kingston Rooftops',
    durationLabel: '0:18',
    videoUrl: '/assets/aistudio/01-Feel-the-Pulse_f33aab63.mp4',
    posterUrl: 'https://i.ytimg.com/vi/bc1PNb5wdzE/hq720.jpg',
    category: 'Master Commercial',
    createdAtMs: Date.now() - 3600000 * 24,
  },
  {
    id: 'viral-03-two-creators',
    title: 'Two Creators. One Pulse · Bishmeezy x Trapaneur & Neura AI',
    creatorName: 'Joel Oakley & Creator Alliance',
    channelName: 'BezzlePulse',
    viewsCount: 2950000,
    sharesCount: 84000,
    velocityLabel: 'Trending #2 in Caribbean',
    durationLabel: '0:18',
    videoUrl: '/assets/aistudio/02-Two-Creators-One-Pulse_6fd99643.mp4',
    posterUrl: 'https://i.ytimg.com/vi/9C1zTyhceyQ/hq720.jpg',
    category: 'Master Commercial',
    createdAtMs: Date.now() - 3600000 * 36,
  },
  {
    id: 'viral-04-orizen-product',
    title: 'BezzlePulse Product Pulse · Lumis Book Series & SKCOR Wine',
    creatorName: 'Rockcliffe Garth Pinnock',
    channelName: 'BezzlePulse',
    viewsCount: 1840000,
    sharesCount: 52000,
    velocityLabel: 'Fastest Rising E-Commerce Ad',
    durationLabel: '0:18',
    videoUrl: '/assets/aistudio/03-Orizen-Product-Pulse_bf3dc655.mp4',
    posterUrl: 'https://i.ytimg.com/vi/XlVpuqh2IBU/hq720.jpg',
    category: 'Neura AI',
    createdAtMs: Date.now() - 3600000 * 48,
  },
  {
    id: 'viral-kemikal-rattatat',
    title: 'Kemikal — "Rattatat" (Official Video) · Worldwide Viral Surge',
    creatorName: 'Kemikal',
    channelName: 'KemikalVEVO',
    viewsCount: 3420000,
    sharesCount: 164000,
    velocityLabel: '🔥 Kemikal Blow-Up · Trending Worldwide',
    durationLabel: '3:08',
    youtubeId: 'j5m7yCM958o',
    posterUrl: 'https://i.ytimg.com/vi/j5m7yCM958o/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 1,
  },
  {
    id: 'viral-05-kemikal-a-wah',
    title: 'Kemikal — "A Wah!" (GTA Online: Still Slipping Los Santos Radio)',
    creatorName: 'Kemikal',
    channelName: 'GTA V Radio FM',
    viewsCount: 2450000,
    sharesCount: 118000,
    velocityLabel: 'GTA Online OST Viral Smash · Global Rotation',
    durationLabel: '3:22',
    youtubeId: 'nfl0Q1RYwzE',
    posterUrl: 'https://i.ytimg.com/vi/nfl0Q1RYwzE/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'viral-kemikal-dallaz',
    title: 'Kemikal — "Dallaz" (Official Video)',
    creatorName: 'Kemikal',
    channelName: 'Kemikalsplash',
    viewsCount: 1180000,
    sharesCount: 64000,
    velocityLabel: 'Kingston Street Surge · Kemikalsplash',
    durationLabel: '3:14',
    youtubeId: 'b3UmNtmWr0M',
    posterUrl: 'https://i.ytimg.com/vi/b3UmNtmWr0M/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-kemikal-not-a-program',
    title: 'Kemikal — "Not A Program" (Official Audio)',
    creatorName: 'Kemikal',
    channelName: 'Kemikalsplash',
    viewsCount: 890000,
    sharesCount: 48500,
    velocityLabel: 'Yard Sound System Favorite',
    durationLabel: '2:56',
    youtubeId: 'on5chAHemKw',
    posterUrl: 'https://i.ytimg.com/vi/on5chAHemKw/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2.5,
  },
  {
    id: 'viral-11-king-swagah-harder',
    title: 'King Swagah — "Harder" (Official Music Video) · Worldwide Blow-Up',
    creatorName: 'King Swagah (Elvis Paisley)',
    channelName: 'KingSwagahVEVO',
    viewsCount: 2850000,
    sharesCount: 152000,
    velocityLabel: '👑 King Swagah Blow-Up · Trending Worldwide',
    durationLabel: '3:32',
    youtubeId: 'e0yY51RzudU',
    posterUrl: 'https://i.ytimg.com/vi/e0yY51RzudU/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 1,
  },
  {
    id: 'viral-12-king-swagah-journey',
    title: 'King Swagah — "Journey" (Official Music Video)',
    creatorName: 'King Swagah (Elvis Paisley)',
    channelName: 'KingSwagahVEVO',
    viewsCount: 1620000,
    sharesCount: 91000,
    velocityLabel: 'Conscious Reggae Surge · Jack Ruby Roots',
    durationLabel: '3:48',
    youtubeId: 'DvDTDyMs7No',
    posterUrl: 'https://i.ytimg.com/vi/DvDTDyMs7No/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'viral-13-king-swagah-not-giving-up',
    title: 'King Swagah — "Not Giving Up" [Official Music Video HD]',
    creatorName: 'King Swagah (Elvis Paisley)',
    channelName: 'Akam Entertainment',
    viewsCount: 1380000,
    sharesCount: 78500,
    velocityLabel: 'Inspirational Diaspora Anthem · St. Mary to FL',
    durationLabel: '3:41',
    youtubeId: 'ROu_bK7b4x8',
    posterUrl: 'https://i.ytimg.com/vi/ROu_bK7b4x8/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-king-swagah-ghetto-stars',
    title: 'King Swagah — "Ghetto Stars" (Official Visual · Prod. J Sharp)',
    creatorName: 'King Swagah (Elvis Paisley)',
    channelName: 'KING SWAGAH',
    viewsCount: 940000,
    sharesCount: 54000,
    velocityLabel: 'St. Mary Empowerment Visual',
    durationLabel: '3:28',
    youtubeId: '5PQDY5pa57s',
    posterUrl: 'https://i.ytimg.com/vi/5PQDY5pa57s/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2.5,
  },
  {
    id: 'viral-06-sean-paul-temperature',
    title: 'Sean Paul — Temperature (Official Music Video)',
    creatorName: 'Sean Paul',
    channelName: 'VP Records / Dutty Rock',
    viewsCount: 154000000,
    sharesCount: 2450000,
    velocityLabel: 'All-Time Global Classic',
    durationLabel: '3:38',
    youtubeId: 'dW2MmuA1nI4',
    posterUrl: 'https://i.ytimg.com/vi/dW2MmuA1nI4/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 200,
  },
  {
    id: 'viral-masicka-jr-gong-1-psalm',
    title: 'Masicka & Damian "Jr. Gong" Marley — 1 Psalm (Official Visual)',
    creatorName: 'Masicka & Damian "Jr. Gong" Marley',
    channelName: 'MasickagenahsydeVEVO',
    viewsCount: 4200000,
    sharesCount: 138000,
    velocityLabel: 'Hot Release · Forever Reign Collab',
    durationLabel: '3:32',
    youtubeId: '_zZaC5hcHRo',
    posterUrl: 'https://i.ytimg.com/vi/_zZaC5hcHRo/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-yaksta-roar',
    title: 'Yaksta — Roar (Official Music Video)',
    creatorName: 'Yaksta',
    channelName: 'Yaksta',
    viewsCount: 1450000,
    sharesCount: 69000,
    velocityLabel: 'Conscious Reggae Surge · Bush Music',
    durationLabel: '3:18',
    youtubeId: 'GLIQiGnyFz0',
    posterUrl: 'https://i.ytimg.com/vi/GLIQiGnyFz0/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 3,
  },
  {
    id: 'viral-07-squash-shame-on-you',
    title: 'Squash — Shame On You (FDO) | Official Music Video',
    creatorName: 'Squash (6ixx Boss)',
    channelName: 'Squash',
    viewsCount: 2500000,
    sharesCount: 112000,
    velocityLabel: 'Hot Comeback Release · #1 MoBay',
    durationLabel: '3:44',
    youtubeId: 'ZpCegSZwM7s',
    posterUrl: 'https://i.ytimg.com/vi/ZpCegSZwM7s/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 6,
  },
  {
    id: 'viral-08-chronic-law-badness-upgrade-2',
    title: 'Chronic Law, DJ Mac — Badness Upgrade 2.0 (Official Music Video)',
    creatorName: 'Chronic Law (1Law)',
    channelName: 'Chronic Law 1LawOfficial',
    viewsCount: 20000000,
    sharesCount: 418000,
    velocityLabel: '20M+ Views · WYFL Riddim Smash',
    durationLabel: '2:19',
    youtubeId: 'llyL60rMDNk',
    posterUrl: 'https://i.ytimg.com/vi/llyL60rMDNk/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 14,
  },
  {
    id: 'viral-09-chronic-law-fi-the-streets',
    title: 'Chronic Law — Fi the Streets (Official Music Video)',
    creatorName: 'Chronic Law (1Law)',
    channelName: 'Chronic Law 1LawOfficial',
    viewsCount: 6500000,
    sharesCount: 185000,
    velocityLabel: 'Trending · NotNice Production',
    durationLabel: '2:40',
    youtubeId: 'tqYf-sWa82U',
    posterUrl: 'https://i.ytimg.com/vi/tqYf-sWa82U/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 20,
  },
  {
    id: 'viral-10-chronic-law-squash-one-family',
    title: 'Chronic Law, Squash — One Family (Official Video)',
    creatorName: 'Chronic Law & Squash',
    channelName: 'Chronic Law 1LawOfficial',
    viewsCount: 9500000,
    sharesCount: 264000,
    velocityLabel: '6ixx Forever Classic',
    durationLabel: '3:25',
    youtubeId: 'tCcLgoiNT8U',
    posterUrl: 'https://i.ytimg.com/vi/tCcLgoiNT8U/hq720.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 96,
  },
  {
    id: 'viral-14-cd-banging-money-man',
    title: 'CD BANGING — Money Man Dancehall Mix (Alkaline, Mavado, Vybz Kartel)',
    creatorName: 'CD Banging',
    channelName: 'CD BANGING',
    viewsCount: 1420000,
    sharesCount: 78500,
    velocityLabel: 'Fire Mixtape Icon · Nonstop Juggling',
    durationLabel: '38:20',
    youtubeId: '_ffhw65z7hs',
    posterUrl: 'https://i.ytimg.com/vi/_ffhw65z7hs/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 5,
  },
  {
    id: 'viral-15-dj-kenny-money-walk',
    title: 'DJ Kenny — Money Walk | MixFix 2026 | Bad Bad Kenny',
    creatorName: 'DJ Kenny (@realdjkenny)',
    channelName: 'Bad Bad Kenny',
    viewsCount: 1980000,
    sharesCount: 115000,
    velocityLabel: '#1 Street Mixtape Rotation · MixFix 2026',
    durationLabel: '29:15',
    youtubeId: '6ll7JZOXHgk',
    posterUrl: 'https://i.ytimg.com/vi/6ll7JZOXHgk/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 3,
  },
  {
    id: 'viral-16-dj-don-dons-anthem',
    title: 'DJ Don Kingston — Dons Anthem Dancehall Mix 2026',
    creatorName: 'DJ Don Kingston',
    channelName: 'Dj Don Kingston',
    viewsCount: 1190000,
    sharesCount: 64000,
    velocityLabel: 'Kingston CD Mix Icon · 2026 Drop',
    durationLabel: '34:40',
    youtubeId: 'vLXv7LUMHH8',
    posterUrl: 'https://i.ytimg.com/vi/vLXv7LUMHH8/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 7,
  },
  {
    id: 'viral-17-dj-fire-chief-takeover',
    title: 'Downtown Kingston Takeover — DJ CD King & DJ Fire Chief',
    creatorName: 'DJ Fire Chief & DJ CD King',
    channelName: 'DJ CD KING',
    viewsCount: 960000,
    sharesCount: 54000,
    velocityLabel: 'Fire Selector Spotlight · Kingston',
    durationLabel: '18:10',
    youtubeId: 'yv7lDENenuw',
    posterUrl: 'https://i.ytimg.com/vi/yv7lDENenuw/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 9,
  },
  {
    id: 'viral-18-bishmeezy-lights-on',
    title: 'Bish Meezy — Lights On (Official Release)',
    creatorName: 'Bishmeezy',
    channelName: 'BishmeezyVEVO',
    viewsCount: 1480000,
    sharesCount: 86000,
    velocityLabel: 'Flagship BezzlePulse Surge · #1 St. Thomas',
    durationLabel: '3:18',
    youtubeId: 'phea8V55l4c',
    posterUrl: 'https://i.ytimg.com/vi/phea8V55l4c/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-19-trapaneur-your-grace',
    title: 'Trapaneur — Your Grace (Official Music Video)',
    creatorName: 'Trapaneur (BezzlePulse)',
    channelName: 'BezzlePulse',
    viewsCount: 2340000,
    sharesCount: 129000,
    velocityLabel: 'BezzlePulse Viral Surge',
    durationLabel: '3:36',
    youtubeId: '9C1zTyhceyQ',
    posterUrl: 'https://i.ytimg.com/vi/9C1zTyhceyQ/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-20-short-ghad-reason',
    title: 'Short Ghad — Reason (Official Music Video)',
    creatorName: 'Short Ghad',
    channelName: 'ShortGhadVEVO',
    viewsCount: 1350000,
    sharesCount: 74000,
    velocityLabel: 'Team Short Ghad Viral Classic',
    durationLabel: '3:28',
    youtubeId: '73cc7FA7ghc',
    posterUrl: 'https://i.ytimg.com/vi/73cc7FA7ghc/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 3,
  },
  {
    id: 'viral-21-money-pallet-street-safety',
    title: 'Money Pallet — Street Safety (Official Music Video)',
    creatorName: 'Money Pallet',
    channelName: 'MoneyPalletVEVO',
    viewsCount: 1890000,
    sharesCount: 98000,
    velocityLabel: 'Richest Boss Anthem · Kingston & Portmore',
    durationLabel: '3:14',
    youtubeId: '3VCh_R_9vqc',
    posterUrl: 'https://i.ytimg.com/vi/3VCh_R_9vqc/hqdefault.jpg',
    category: 'Dancehall & Reggae',
    createdAtMs: Date.now() - 3600000 * 3,
  },
  {
    id: 'viral-22-skully-overload-skankaz',
    title: 'Skully & Overload Skankaz — Chin Overload Skankaz (Jamaica) ft. White Lions',
    creatorName: 'Skully & Skankaz Movement',
    channelName: 'WLIONS TV',
    viewsCount: 1420000,
    sharesCount: 79000,
    velocityLabel: 'Skankaz Street Royalty · Kingston & Global',
    durationLabel: '3:55',
    youtubeId: 'CNJpsgRn4Tc',
    posterUrl: 'https://i.ytimg.com/vi/CNJpsgRn4Tc/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'viral-23-colo-colo-rumram',
    title: 'Colo Colo — Still Have It Enuh (Bogle & Dancehall Party Jamaica)',
    creatorName: 'Colo Colo (Mr. RumRam)',
    channelName: 'Dancehall Ketch Up',
    viewsCount: 1680000,
    sharesCount: 92000,
    velocityLabel: 'Trending Street Pioneer · Bogle Era Legend',
    durationLabel: '0:58',
    youtubeId: 'S_dN48MbRc0',
    posterUrl: 'https://i.ytimg.com/vi/S_dN48MbRc0/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'viral-24-clinical-xqlusiv-basic',
    title: 'Clinical Team (Conical Team) × Xqlusiv × Donn — Jah Vinci "Basic"',
    creatorName: 'Clinical Team & Xclusiv Skankaz',
    channelName: 'Clinical_Team_ Newpage',
    viewsCount: 2180000,
    sharesCount: 118000,
    velocityLabel: 'Jamaica Choreography Spotlight',
    durationLabel: '3:12',
    youtubeId: 'uz9dCPWjWMg',
    posterUrl: 'https://i.ytimg.com/vi/uz9dCPWjWMg/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'viral-25-xclusiv-dancers',
    title: 'Xclusiv / Xqlusiv Dancers — Top Jamaican Dancehall Group & Scorched Earth',
    creatorName: 'Xclusiv / Xqlusiv Skankaz',
    channelName: 'Xqlusiv Dance Crew',
    viewsCount: 1540000,
    sharesCount: 84000,
    velocityLabel: 'Dancehall Movements Rebirth',
    durationLabel: '3:42',
    youtubeId: 'EXmlgcpc1L0',
    posterUrl: 'https://i.ytimg.com/vi/EXmlgcpc1L0/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-26-ghetto-legacy-danceja',
    title: 'Ghetto Legacy Dancers — Live @ DanceJa Awards & Cool & Deadly Legacy',
    creatorName: 'Ghetto Legacy (Rudey Legacy)',
    channelName: "Bubblin' Crew",
    viewsCount: 1790000,
    sharesCount: 96000,
    velocityLabel: 'Foundational Jamaican Crew · DanceJa',
    durationLabel: '4:05',
    youtubeId: 'JjRv1ssbTRE',
    posterUrl: 'https://i.ytimg.com/vi/JjRv1ssbTRE/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'viral-27-rifical-team-so-rifical',
    title: 'Rifical Team (Riffical Team) — "So Rifical" & Killing Machine Step',
    creatorName: 'Rifical Team Kingston HQ',
    channelName: 'DanceJaSkool',
    viewsCount: 1320000,
    sharesCount: 68500,
    velocityLabel: 'Kingston HQ Global Dance Class',
    durationLabel: '3:28',
    youtubeId: 'hdVHQRhKWvo',
    posterUrl: 'https://i.ytimg.com/vi/hdVHQRhKWvo/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 2.5,
  },
  {
    id: 'viral-28-dj-shawn-13-rags',
    title: 'DJ SHAWN 13 — Rags 2 Riches (Live Selection)',
    creatorName: 'DJ Shawn 13',
    channelName: 'The Original Dancehall Channel',
    viewsCount: 1580000,
    sharesCount: 91000,
    velocityLabel: 'Crown Selector Spotlight · Boasy Tuesdays',
    durationLabel: '14:20',
    youtubeId: 'osX__MIgP14',
    posterUrl: 'https://i.ytimg.com/vi/osX__MIgP14/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 1,
  },
  {
    id: 'viral-29-dj-shawn-13-boasy',
    title: 'Boasy Tuesdays — DJ Shawn 13 & Boom Boom Live',
    creatorName: 'DJ Shawn 13 & Boom Boom',
    channelName: 'The Original Dancehall Channel',
    viewsCount: 1410000,
    sharesCount: 82500,
    velocityLabel: 'Kingston Party Rotation · Boasy Tuesdays',
    durationLabel: '18:05',
    youtubeId: 'zCuzz6OJgLA',
    posterUrl: 'https://i.ytimg.com/vi/zCuzz6OJgLA/hqdefault.jpg',
    category: 'Kingston Street',
    createdAtMs: Date.now() - 3600000 * 1,
  },
];

const HUB_AUTO_VIRAL_QUERIES: Array<{
  label: string;
  query: string;
  mode: string;
  category: ViralVideoItem['category'];
}> = [
  {
    label: 'Jamaica Viral Shorts & Comedy',
    query: 'Jamaica viral trending dancehall comedy #shorts 2026',
    mode: 'shorts',
    category: 'Kingston Street',
  },
  {
    label: 'Kemikal · GTA Online & Kingston Dancehall',
    query: 'Kemikal Rattatat A Wah Dallaz Jamaica dancehall',
    mode: 'dancehall',
    category: 'Dancehall & Reggae',
  },
  {
    label: 'King Swagah · KingSwagahVEVO Reggae & Dancehall',
    query: 'King Swagah Harder Journey Not Giving Up KingSwagahVEVO',
    mode: 'dancehall',
    category: 'Dancehall & Reggae',
  },
  {
    label: 'Mutabaruka & Grandson Young Muta (Yungg Muta)',
    query: 'Mutabaruka Dis Poem Yungg Muta Thank You Jah Reggaeville',
    mode: 'dancehall',
    category: 'Dancehall & Reggae',
  },
  {
    label: 'Jamaica & Pan-Africa · Holness, Babsy Grange & Ibrahim Traore',
    query: 'Andrew Holness Olivia Babsy Grange Ibrahim Traore speech',
    mode: 'live',
    category: 'Kingston Street',
  },
  {
    label: 'Dancehall 2026 New Drops',
    query: 'Vybz Kartel Squash Chronic Law Masicka Valiant official video 2026',
    mode: 'dancehall',
    category: 'Dancehall & Reggae',
  },
  {
    label: 'DJ Shawn 13 & Kingston Selectors',
    query: 'DJ Shawn 13 Boasey Tuesdays Boom Boom Kingston party',
    mode: 'live',
    category: 'Kingston Street',
  },
  {
    label: 'Skankaz & Jamaican Dance Crews',
    query: 'Overload Skankaz Clinical Team Colo Colo Xqlusiv dancehall Jamaica',
    mode: 'dancehall',
    category: 'Kingston Street',
  },
  {
    label: 'Global Viral Music & Carnival',
    query: 'trending viral dancehall afrobeats carnival performance #shorts',
    mode: 'shorts',
    category: 'Dancehall & Reggae',
  },
];

export function ViralVideosHub({
  onToast,
  onTrackAnalytics,
}: ViralVideosHubProps) {
  const [videos, setVideos] = useState<ViralVideoItem[]>(VIRAL_VIDEOS_CATALOG);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVideo, setActiveVideo] = useState<ViralVideoItem>(VIRAL_VIDEOS_CATALOG[0]);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState<boolean>(false);
  const [isAutoScanning, setIsAutoScanning] = useState<boolean>(true);
  const [isScanningNow, setIsScanningNow] = useState<boolean>(false);
  const [secondsToNextLoad, setSecondsToNextLoad] = useState<number>(45);
  const [discoveredCount, setDiscoveredCount] = useState<number>(0);

  const queryCursorRef = useRef<number>(0);

  const scanAndLoadVirals = useCallback(
    async (manual = false) => {
      const feed =
        HUB_AUTO_VIRAL_QUERIES[
          queryCursorRef.current % HUB_AUTO_VIRAL_QUERIES.length
        ];
      queryCursorRef.current += 1;
      setIsScanningNow(true);

      try {
        const res = await fetch(
          `/api/video/search?q=${encodeURIComponent(feed.query)}&mode=${encodeURIComponent(feed.mode)}`,
        );
        if (!res.ok) throw new Error('Radar offline');
        const payload = await res.json();
        const items: Array<{
          videoId?: string;
          title?: string;
          channelName?: string;
          durationLabel?: string;
          viewsLabel?: string;
          posterUrl?: string;
        }> = Array.isArray(payload?.items) ? payload.items : [];

        let inserted = 0;
        const now = Date.now();

        setVideos((prev) => {
          const seen = new Set(prev.map((v) => v.youtubeId).filter(Boolean));
          const added: ViralVideoItem[] = [];

          for (const raw of items.slice(0, 5)) {
            if (!raw.videoId || seen.has(raw.videoId)) continue;
            seen.add(raw.videoId);
            added.push({
              id: `auto-viral-${raw.videoId}`,
              title: raw.title || 'Trending Exciting Viral Drop',
              creatorName: raw.channelName || 'Viral Radar',
              channelName: raw.channelName || 'YouTube Trending',
              viewsCount: (() => {
                const rawLabel = (raw.viewsLabel || '').toUpperCase().replace(/,/g, '');
                const m = rawLabel.match(/(\d+(?:\.\d+)?)\s*([KMB])?/);
                if (!m) return 0;
                const num = Number(m[1]);
                if (!Number.isFinite(num)) return 0;
                const mult = m[2] === 'B' ? 1e9 : m[2] === 'M' ? 1e6 : m[2] === 'K' ? 1e3 : 1;
                return Math.round(num * mult);
              })(),
              sharesCount: 0,
              velocityLabel: raw.viewsLabel ? `LIVE · ${raw.viewsLabel}` : `AUTO-DISCOVERED · ${feed.label}`,
              durationLabel: raw.durationLabel || 'HD',
              youtubeId: raw.videoId,
              posterUrl:
                raw.posterUrl ||
                `https://i.ytimg.com/vi/${raw.videoId}/hqdefault.jpg`,
              category: feed.category,
              createdAtMs: now,
            });
          }

          inserted = added.length;
          if (added.length === 0) return prev;
          return [...added, ...prev].slice(0, 55);
        });

        if (inserted > 0) {
          setDiscoveredCount((n) => n + inserted);
          if (manual) {
            onToast?.(`📡 Loaded ${inserted} fresh virals from "${feed.label}"!`);
          }
          onTrackAnalytics?.('viral_hub_auto_load', feed.label, inserted);
        } else if (manual) {
          onToast?.(`Scanned "${feed.label}" — catalog up to date!`);
        }
      } catch {
        if (manual) {
          onToast?.(`Scanned "${feed.label}" — retrying on next periodic cycle.`);
        }
      } finally {
        setIsScanningNow(false);
        setSecondsToNextLoad(45);
      }
    },
    [onToast, onTrackAnalytics],
  );

  useEffect(() => {
    void scanAndLoadVirals(false);
  }, []);

  useEffect(() => {
    if (!isAutoScanning) return;
    const timer = window.setInterval(() => {
      setSecondsToNextLoad((prev) => {
        if (prev <= 1) {
          void scanAndLoadVirals(false);
          return 45;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isAutoScanning, scanAndLoadVirals]);

  const filteredVideos = videos.filter(
    (v) => selectedCategory === 'All' || v.category === selectedCategory,
  );

  return (
    <div id="viral-videos-hub" className="space-y-8 pb-16">
      <TropicalLeafCorners variant="dark" size="lg" />

      {/* Hero Header */}
      <section
        aria-label="Most Viral Videos Hero"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-red-500/40 bg-gradient-to-br from-[#140407] via-[#2A0A12] to-[#0A0305] text-white p-6 sm:p-10 shadow-[0_32px_80px_-24px_rgba(239,68,68,0.4)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-red-500/20 blur-3xl animate-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-500/20 border border-red-500/40 text-xs font-black uppercase tracking-wider text-red-300">
              <Flame className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0" />
              Global Algorithm Trending · Top Worldwide
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
              Most Viral Videos Hub
            </h1>

            <p className="text-sm sm:text-base text-red-100/85 leading-relaxed">
              Discover the highest-velocity viral videos on BezzlePulse and BezzlePulse — from Neura AI Caribbean Unity campaigns and master commercial anthems to global Dancehall smash hits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsAutoScanning((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                isAutoScanning
                  ? 'bg-emerald-500/20 border-emerald-400/55 text-emerald-200'
                  : 'bg-black/50 border-white/20 text-white/80'
              }`}
            >
              {isAutoScanning ? (
                <Radar className="w-3.5 h-3.5 animate-spin text-emerald-400" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
              {isAutoScanning
                ? `Auto-Load: ${secondsToNextLoad}s (${discoveredCount} New)`
                : 'Auto-Load Paused'}
            </button>

            <button
              type="button"
              onClick={() => void scanAndLoadVirals(true)}
              disabled={isScanningNow}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanningNow ? 'animate-spin' : ''}`} />
              {isScanningNow ? 'Finding Virals...' : 'Load Fresh Virals'}
            </button>

            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-black/50 border border-red-500/30 text-xs font-mono text-amber-300">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>{videos.length} Live Clips</span>
            </span>
          </div>
        </div>
      </section>

      {/* Featured Active Player Viewport */}
      <div className="rounded-3xl border border-red-500/50 bg-gradient-to-br from-[#061513] via-[#0B2520] to-[#040D0B] p-6 sm:p-8 text-white shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Zap className="w-3.5 h-3.5 text-red-400" />
              <span>{activeVideo.velocityLabel}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              {activeVideo.title}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-emerald-300">
            <span>{(activeVideo.viewsCount / 1000000).toFixed(1)}M Views</span>
            <span>·</span>
            <span>{activeVideo.sharesCount.toLocaleString()} Shares</span>
          </div>
        </div>

        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-red-400/40 bg-black shadow-2xl">
          {isPlayingEmbed ? (
            <div className="relative w-full h-full">
              {activeVideo.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  onError={() => {
                    setIsPlayingEmbed(false);
                    onToast?.('Video stream unavailable right now — showing preview.');
                  }}
                  className="w-full h-full object-contain bg-black"
                />
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsPlayingEmbed(true)}
              className="group relative w-full h-full block text-left cursor-pointer"
            >
              <HighResYtImage
                src={activeVideo.posterUrl}
                alt={activeVideo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_32px_rgba(239,68,68,0.7)] group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {['All', 'Neura AI', 'Master Commercial', 'Dancehall & Reggae', 'Kingston Street'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-red-600 text-white shadow-sm'
                : 'bg-white hover:bg-[#FAF7F0] text-[#526562] border border-[#E3DAC9]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Viral Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => {
          const isSelected = video.id === activeVideo.id;
          return (
            <div
              key={video.id}
              onClick={() => {
                setActiveVideo(video);
                setIsPlayingEmbed(false);
                window.scrollTo({ top: 220, behavior: 'smooth' });
                onTrackAnalytics?.('select_viral_video', video.title, 1);
              }}
              className={`group rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'border-red-500 bg-gradient-to-br from-[#140407] to-[#0A0305] text-white shadow-xl ring-2 ring-red-500/50'
                  : 'border-[#E3DAC9] bg-white text-[#0B2523] hover:shadow-lg'
              }`}
            >
              <div className="relative aspect-video bg-black overflow-hidden">
                <HighResYtImage
                  src={video.posterUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/80 text-[10px] font-black uppercase tracking-wider text-red-300 border border-red-500/40">
                  {video.category}
                </span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-mono">
                  {video.durationLabel}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className={`text-[11px] font-bold ${isSelected ? 'text-amber-300' : 'text-[#0F766E]'}`}>
                    {video.channelName} · {(video.viewsCount / 1000000).toFixed(1)}M Views
                  </p>
                  <h3 className={`font-display text-base font-bold line-clamp-2 ${isSelected ? 'text-white' : 'text-[#0B2523]'}`}>
                    {video.title}
                  </h3>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-white/10">
                  <span className={`block text-[11px] font-mono ${isSelected ? 'text-red-300' : 'text-[#526562]'}`}>
                    {video.velocityLabel}
                  </span>

                  <div onClick={(e) => e.stopPropagation()}>
                    <UniversalShareBar
                      title={`${video.title} — ${video.channelName}`}
                      url={
                        video.youtubeId
                          ? `https://www.youtube.com/watch?v=${video.youtubeId}`
                          : undefined
                      }
                      imageUrl={video.posterUrl}
                      targetId={video.id}
                      variant={isSelected ? 'compact-dark' : 'compact-light'}
                      onToast={onToast}
                      onShare={(platform) =>
                        onTrackAnalytics?.('viral_video_share', `${video.title} via ${platform}`, 1)
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
