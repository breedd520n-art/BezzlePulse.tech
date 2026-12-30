import { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  BellRing,
  ExternalLink,
  Flame,
  Globe,
  Heart,
  Newspaper,
  Play,
  Radio,
  RefreshCw,
  Sparkles,
  Trophy,
  Tv,
  X,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';
import type { LiveNewsRssItem } from '../hooks/useRealtimePulse';
import type { NewsArticle } from '../types';

interface NewsAndSportsHubProps {
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
  onBackToHome?: () => void;
  liveRssNews?: LiveNewsRssItem[];
}

const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-dark-bloodline-777-press-release',
    title: 'Jamaican-led ARUENGO Originals unveils first look at DARK: Bloodline 777 (Trapaneur × Orize’n Global)',
    source: 'OGSMM | Orize’n Global · FOR IMMEDIATE RELEASE',
    category: 'BezzlePulse',
    summary: 'Orize’n Global introduces DARK — From Darkness Comes Light, a browser-based action-adventure game led by Rockcliffe Pinnock (Trapaneur), featuring Mission 03: Bloodline 777 with EFF and brother Ugly Head (Bishmeezy).',
    content: 'KINGSTON, JAMAICA — December 30, 2026 — Orize’n Global, through its ARUENGO Originals creative division, has revealed a first look at DARK — From Darkness Comes Light, an original action-adventure game in development led by Jamaican recording artist and entrepreneur Rockcliffe Pinnock (Trapaneur — The Opportunity Architect). The development-build screenshot introduces Bloodline 777, a story mission in which EFF encounters his brother, Ugly Head, associated with Bishmeezy: "Same blood, same purpose. 777." Roadmap includes vehicle exploration, in-game radio, and expanded missions, with global outreach led by OGSMM (aru@orizenglobal.com · orizenglobal.com · trapaneur.com).',
    imageUrl: '/assets/aistudio/IMG-20261230-WA0020_c8a5fa32.jpg',
    mp4Url: '/assets/aistudio/VID-20261230-WA0021_1__79a0c453.mp4',
    externalUrl: 'https://orizenglobal.com',
    publishedAtLabel: 'DEC 30, 2026 · PRESS RELEASE',
    likesCount: 12450,
    sharesCount: 5180,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 9000,
  },
  {
    id: 'news-orbital-ai-spacex-silicon-valley',
    title: 'Computers in Space: SpaceX Starmind, NVIDIA Kyber Galaxy, Starcloud & Google Suncatcher Lead the Orbital AI Shift',
    source: 'BezzlePulse World, Space & Silicon Valley Desk',
    category: 'World & Markets',
    summary: 'Facing Earth grid caps and water-heavy cooling, tech giants are testing orbital AI compute powered by 24/7 sunlight and deep-space infrared radiators — alongside late-2026 Elon Musk, Tesla/SpaceX, and semiconductor news.',
    content: 'Orbit & Silicon Valley — As terrestrial data centers hit power-grid bottlenecks, SpaceX (Starmind + Starship), NVIDIA (Space Computing / Kyber Galaxy packing 72 GPUs & 36 CPUs into 1/3 Earth-rack size), Starcloud (Starcloud-1 H100s in LEO), and Google (Project Suncatcher TPUs with Planet Labs) are testing AI computing in Low Earth Orbit with continuous dawn-dusk solar energy and closed-loop radiative vacuum cooling. In corporate markets, Tesla and SpaceX ended mega-merger talks Dec 7, 2026 over valuation — leaving TSLA focused on ~480K Q4 delivery targets, 1.7M+ FSD users, Robotaxi & Optimus — while semiconductor stocks (AMD, Micron, Marvell, Intel) digest autumn pullbacks, Intel pitches Crescent Island AI chips into China amid Nvidia export hurdles, and TSMC holds ~90% of leading-edge AI silicon production.',
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1000&q=80',
    externalUrl: 'https://www.space.com/',
    publishedAtLabel: 'FEATURE BLOW-UP · WORLD & TECH WIRE',
    likesCount: 9840,
    sharesCount: 4210,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 5000,
  },
  {
    id: 'news-mutabaruka-young-muta-journey',
    title: 'Generational Torch: From Mutabaruka’s “Dis Poem” & Cutting Edge to Grandson Young Muta (Yungg Muta)',
    source: 'BezzlePulse Roots & Culture Wire · OG Radio',
    category: 'Jamaica & Diaspora',
    summary: 'Exploring the musical journey connecting legendary Rae Town dub poet Mutabaruka with his grandson Young Muta (Tafari Campbell), who stepped off St. Andrew football pitches onto the conscious reggae stage.',
    content: 'Kingston & St. Andrew, Jamaica — Born Allan Hope in Rae Town, Mutabaruka forged the global dub poetry era with Check It! (1983), "Every Time A Ear De Sound", "Dis Poem", and IRIE FM’s The Cutting Edge. Today his grandson Young Muta (Yungg Muta · Tafari Campbell) — after playing football for Cavalier FC, Real Mona FC, and Constant Spring FC — carries the family torch worldwide on OG Radio ("Omnipresent"), YunggMutaVEVO ("Thank You Jah", "H.I.M"), and Reggaeville ("Feelings" with Imeru Tafari).',
    imageUrl: 'https://orizenglobal.com/assets/images/releases/yungg-muta-omnipresent-cover.png',
    youtubeId: '0S959lOZKDE',
    publishedAtLabel: 'GENERATIONAL LINEAGE · FEATURE STORY',
    likesCount: 8420,
    sharesCount: 3150,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 4200,
  },
  {
    id: 'news-holness-babsy-grange-jamaica',
    title: 'PM Andrew Holness & Culture Minister Olivia “Babsy” Grange Spotlight Jamaican Governance, Reggae & Sport',
    source: 'BezzlePulse National & Cultural Desk · JIS',
    category: 'Jamaica & Diaspora',
    summary: 'Prime Minister Dr. Andrew Holness and Hon. Olivia "Babsy" Grange champion national growth, UNESCO Reggae heritage, Reggae Sumfest, youth opportunity, and Jamaica’s global sporting icons.',
    content: 'Kingston, Jamaica — Alongside infrastructure expansion, digital transformation, and CARICOM/UN diplomacy championed by Prime Minister Andrew Holness, Minister of Culture, Gender, Entertainment and Sport Hon. Olivia "Babsy" Grange continues strengthening Jamaica’s creative economy, Reggae Month & Sumfest growth, and athlete welfare from the Sunshine Girls to track stars worldwide.',
    imageUrl: 'https://i.ytimg.com/vi/32XovboK1WY/hqdefault.jpg',
    youtubeId: '32XovboK1WY',
    publishedAtLabel: 'JAMAICA NATIONAL & CULTURE WIRE',
    likesCount: 6890,
    sharesCount: 2410,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 4000,
  },
  {
    id: 'news-ibrahim-traore-pan-africa',
    title: 'Captain Ibrahim Traoré’s Burkina Faso Transformation: Food Sovereignty, Youth Engineering & Pan-African Unity',
    source: 'BezzlePulse World & Pan-African Desk',
    category: 'World & Markets',
    summary: 'How Burkina Faso’s young President Captain Ibrahim Traoré captured global diaspora attention through mechanized agriculture drives, domestic resource sovereignty, and fearless speeches to youth.',
    content: 'Ouagadougou, Burkina Faso — Widely shared across Africa and the Caribbean Diaspora, Captain Ibrahim Traoré’s speeches emphasize self-reliance, modernizing local farming to achieve food security, processing raw minerals domestically, and rallying young engineers and creators to build self-determined nations.',
    imageUrl: 'https://i.ytimg.com/vi/ihEd_AaK4VA/hqdefault.jpg',
    youtubeId: 'ihEd_AaK4VA',
    publishedAtLabel: 'PAN-AFRICAN SPOTLIGHT · WORLD WIRE',
    likesCount: 9640,
    sharesCount: 4120,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 3900,
  },
  {
    id: 'news-aruengo-neura-evolution',
    title: 'Meet ARU — The Face of ARUENGO: Neura’s Official Evolution With BezzlePulse (“We Create Opportunity”)',
    source: "BezzlePulse · Official Joint Launch",
    category: 'BezzlePulse',
    summary: '"Neura was the beginning. ARUENGO is the evolution." BezzlePulse unveils its official joint-project emblem and introduces ARU — empowering creators, entrepreneurs, and businesses worldwide.',
    content: 'Kingston, Jamaica · Worldwide — BezzlePulse officially launches ARU, the face of ARUENGO ("The Neura Legacy"). Tracing the journey from July 2026 and Caribbean Unity to passing the torch forward, ARUENGO helps creators, entrepreneurs, and businesses turn ideas into reality across branding, marketing, technology, and global opportunity — united under BezzlePulse’s official sun-arrow logo across all joint ventures.',
    imageUrl: '/assets/aistudio/logo_dd1cb3d5.png',
    mp4Url: '/assets/aistudio/VID-20261222-WA0024_9ff4e784.mp4',
    externalUrl: 'https://bezzlepulse.tech',
    publishedAtLabel: 'WORLD PREMIERE · NEW IDENTITY',
    likesCount: 7240,
    sharesCount: 2590,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 3600,
  },
  {
    id: 'news-pulse-doc-spvzo-14-shots-and-back',
    title: '14 Shots and Back!!! Story That Touches Our Hearts — Spvzo / Spazzo: Beyond the Bullet Holes (Franklyn Town, Kingston)',
    source: "BezzlePulse TV · Viral News Documentary",
    category: 'Breaking',
    summary: 'Like 50 Cent, but the Jamaican artist from Franklyn Town, Kingston — Spvzo / Spazzo survives 14 gunshots, chooses faith & music over revenge, and uplifts his community.',
    content: 'Franklyn Town, Kingston — Filmed on location with zero reconstruction, BezzlePulse TV present "14 Shots and Back!!!" featuring Jamaican artist Spvzo / Spazzo. After surviving fourteen gunshots, Spvzo puts revenge aside ("Music is life. Just don’t give up"), teaming with Trapaneur and DJ Fresh Air on "Wicked and Bad" alongside ARU CORE support toward medical care for his foot.',
    imageUrl: '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg',
    mp4Url: '/assets/aistudio/VID-20261222-WA0000_38a83ccf.mp4',
    publishedAtLabel: 'PULSE DOCUMENTARY HEADLINE · VIRAL NEWS TV',
    likesCount: 6420,
    sharesCount: 2180,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 3200,
  },
  {
    id: 'news-kemikal-global-blowup',
    title: 'Kemikal Surges Across Viral, BezzlePulse TV & AI Magazine With "Rattatat", "A Wah!" (GTA Online OST) & "Dallaz"',
    source: 'BezzlePulse Viral, TV & Magazine Desk',
    category: 'Jamaica & Diaspora',
    summary: 'Kingston dancehall standout Kemikal (GTA Online: Still Slipping Los Santos Radio) takes over BezzlePulse TV, Viral Videos Hub, Pulse Reels, and AI Magazine Issue 01.',
    content: 'Kingston, Jamaica — From Rockstar Games’ Grand Theft Auto Online (Still Slipping Los Santos Radio) with "A Wah!" to heavy-hitting Kingston street records "Rattatat" (Knackoutt Production), "Dallaz", "Not A Program", and "Vaccine", Kemikal is now featured front and center across BezzlePulse TV, Viral Hub, and Best of Pulse Magazine.',
    imageUrl: 'https://orizenglobal.com/assets/images/kemikal/rattatat.png',
    youtubeId: 'j5m7yCM958o',
    publishedAtLabel: 'WORLDWIDE BLOW-UP · TV, VIRAL & MAGAZINE',
    likesCount: 5180,
    sharesCount: 1890,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 3000,
  },
  {
    id: 'news-og-radio-live-royalties',
    title: 'OG Radio Live 24/7 on BezzlePulse — Stream BezzlePulse & Earn Instant USDC Royalties',
    source: 'OG Radio · BezzlePulse',
    category: 'BezzlePulse',
    summary: 'Tune into Clean & Positive, Reggae & Dancehall, Gospel & Inspirational, and Competition Spotlight directly on the front page to earn +$0.05 USDC + 10 XP every stream and every 30s of airtime.',
    content: 'Kingston, Jamaica · BezzlePulse — OG Radio is now live right on the BezzlePulse front page with verified audio rotations from Trapaneur, Niarbym, Yungg Muta, Triple D Lava Dan, Rod Pinnock, Mr. Gallimore, and Kemikal — paying automated streaming royalties directly into user wallets.',
    imageUrl: 'https://orizenglobal.com/assets/images/radio/more-money-official-cover.webp',
    externalUrl: 'https://orizenglobal.com/orizen-radio',
    publishedAtLabel: 'ON AIR · Royalties Live',
    likesCount: 4690,
    sharesCount: 1640,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 2400,
  },
  {
    id: 'news-orizen-college-classroom-002',
    title: 'Orize’n College Classroom 002: Dr. Elvis Paisley (King Swagah), Rockcliffe Pinnock, Bishmeezy & Kemikal Lead Business & AI Session',
    source: 'Orize’n College · Classroom 002',
    category: 'BezzlePulse',
    summary: 'Completed Dec 20, 2026 founding session on self-development, financial literacy, discipline, and responsible AI — "Your attitude is your altitude."',
    content: 'Orize’n College Founding Classroom 002 — Lead presenter Dr. Elvis Paisley (King Swagah) led an uplifting session on spiritual, mental, and financial self-development, joined by BezzlePulse founder Rockcliffe Pinnock (Trapaneur), Bishmeezy (BeZzle Pulse Entertainment), and recording artist Kemikal, with documentation compiled by Neura.',
    imageUrl: 'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg',
    externalUrl: 'https://orizen-global-app.skcorock.chatgpt.site/college/classroom-002?utm_source=chatgpt.com',
    publishedAtLabel: 'Dec 20, 2026 · Completed Archive',
    likesCount: 3860,
    sharesCount: 1120,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 2000,
  },
  {
    id: 'news-big-four-bishmeezy-trapaneur-short-ghad-money-pallet',
    title: 'Bishmeezy, Trapaneur, Short Ghad & Money Pallet Headline Worldwide Viral Surge on BezzlePulse',
    source: 'BezzlePulse Flagship Wire',
    category: 'Jamaica & Diaspora',
    summary: 'Kingston & St. Thomas leaders Bishmeezy ("Lights On"), Trapaneur ("God Save Mi Soul" & "Your Grace"), Short Ghad ("Reason"), and Money Pallet ("Street Safety") explode across playlists and shares.',
    content: 'Kingston & St. Thomas, Jamaica — Flagship BezzlePulse and BezzlePulse voices Bishmeezy, Trapaneur, Short Ghad, and Money Pallet are trending worldwide with unified VEVO visuals, Sound System rotations, and global algorithm blasts.',
    imageUrl: 'https://i.ytimg.com/vi/phea8V55l4c/hqdefault.jpg',
    youtubeId: 'phea8V55l4c',
    publishedAtLabel: 'Just Now · Viral Spotlight',
    likesCount: 4120,
    sharesCount: 1380,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 1800,
  },
  {
    id: 'news-dance-crews-skully-skankaz-colo-clinical-xclusiv-ghetto-legacy',
    title: 'Jamaican Dance Crews Blow Up Globally: Skully, Skankaz, Colo Colo, Clinical Team, Xclusiv, Ghetto Legacy & Rifical Team',
    source: 'BezzlePulse Street Dance Wire',
    category: 'Jamaica & Diaspora',
    summary: 'BezzlePulse spotlights Jamaica’s foundational street crews — Skully Donn Skankaz, Overload & Cleanstep Skankaz, Colo Colo, Clinical Team (Conical Team), Xclusiv/Xqlusiv, Ghetto Legacy & Rifical Team.',
    content: 'Kingston & St. Catherine, Jamaica — Street dance originators and choreography royalty take center stage worldwide on BezzlePulse, uniting Skully Donn Skankaz, Overload/Cleanstep/Smashing/Venom Skankaz, Mr. RumRam Colo Colo, Clinical Team, Xclusiv/Xqlusiv Dancers, Ghetto Legacy ("Cool & Deadly"), Rifical Team, DFT Skankers & Ravers Clavers.',
    imageUrl: 'https://i.ytimg.com/vi/S_dN48MbRc0/hqdefault.jpg',
    youtubeId: 'S_dN48MbRc0',
    publishedAtLabel: 'Just Now · Dancehall Crews',
    likesCount: 3940,
    sharesCount: 1290,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 1900,
  },
  {
    id: 'news-dj-shawn-13-and-auto-viral-radar',
    title: 'DJ Shawn 13 ("Rags 2 Riches" & Boasy Tuesdays) Blows Up Worldwide Alongside New Periodic Auto-Viral Radar',
    source: 'BezzlePulse Viral Desk',
    category: 'Jamaica & Diaspora',
    summary: 'Kingston selector DJ Shawn 13 headlines Boasy Tuesdays sets while BezzlePulse launches its Periodic Automated Viral Finder — loading exciting dancehall, shorts, and street clips nonstop.',
    content: 'Kingston, Jamaica — Crown selector DJ Shawn 13 surges across BezzlePulse with his Boasy Tuesdays sessions alongside Boom Boom and Feel Good Early Thursdays with Bounty Killer, powered by BezzlePulse’s automated real-time Viral Discovery Radar.',
    imageUrl: '/assets/aistudio/IMG-20261221-WA0000_28ad3dff.jpg',
    youtubeId: 'osX__MIgP14',
    publishedAtLabel: 'Just Now · Auto Radar Live',
    likesCount: 4480,
    sharesCount: 1520,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 2100,
  },
  {
    id: 'news-benable-trading-brokers-sponsors',
    title: '28 Trading Brokers & Apps Listed as Official BezzlePulse Sponsors via @NerdRus Benable Hub',
    source: 'BezzlePulse Partners & Markets',
    category: 'BezzlePulse',
    summary: 'BlackBull Markets, Exness, PU Prime, LivvFX, Bybit, Binance, BloFin, CEX.IO, Lune.fi, Headway, Smart Tracker V8, SolFarmer & Honeygain join as official verified sponsors.',
    content: 'Global Partner Network — Curated directly from Joel Oakley’s (@NerdRus) Benable Trading Brokers and Apps storefront, 28 top Forex brokers, crypto exchanges, mining utilities, and passive-income platforms are now showcased live as official BezzlePulse sponsors.',
    imageUrl: 'https://assets.benable.com/rec_object_photos/90560571/full_size/0b7cb32bbdf7d3efff2e.jpeg',
    externalUrl: 'https://benable.com/NerdRus/trading-brokers-and-apps-18',
    publishedAtLabel: 'Just Now · Official Sponsors',
    likesCount: 3420,
    sharesCount: 980,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 2200,
  },
  {
    id: 'news-fire-mixtape-icons-blowup',
    title: 'Fire Mixtape Icons Billboard Launches: CD Banging, DJ Kenny, DJ Don Kingston, DJ Fire Chief & Mixtape Emperors',
    source: 'BezzlePulse Mixtape Desk',
    category: 'Jamaica & Diaspora',
    summary: 'Kingston mixtape royalty takes over BezzlePulse with full nonstop mixes from CD Banging, DJ Kenny (MixFix 2026), DJ Don, DJ Fire Chief, DJ Treasure, DJ Karim, DJ Frass, and ZJ Liquid.',
    content: 'Kingston, Jamaica — From CD Banging and MixFix 2026 king DJ Kenny to DJ Don Kingston, DJ Fire Chief, DJ Treasure, DJ Karim Stainless, DJ Frass, and ZJ Liquid, BezzlePulse now showcases Jamaica’s premier mixtape icons with instant playback and global shares.',
    imageUrl: 'https://i.ytimg.com/vi/6ll7JZOXHgk/hqdefault.jpg',
    youtubeId: '6ll7JZOXHgk',
    publishedAtLabel: 'Just Now · Mixtape Icons',
    likesCount: 2950,
    sharesCount: 840,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 1500,
  },
  {
    id: 'news-king-swagah-billboard-blowup',
    title: 'King Swagah Blows Up Across Viral, BezzlePulse TV & AI Magazine With "Harder", "Journey", "Not Giving Up!" & "Ghetto Stars"',
    source: 'BezzlePulse Viral, TV & Magazine Desk',
    category: 'Jamaica & Diaspora',
    summary: 'St. Mary & Ocho Rios native Dr. Elvis Paisley (King Swagah) headlines BezzlePulse TV, Viral Hub, Pulse Reels, and AI Magazine Issue 01 with conscious Reggae & Dancehall anthems.',
    content: 'St. Mary / Ocho Rios / South Florida — Raised on his father’s Ocho Rios sound system and connected to legendary producer Jack Ruby’s musical heritage, Dr. Elvis Paisley (King Swagah · @KingSwagahVEVO) is surging across global feeds with uplifting anthems "Harder", "Journey", "Ghetto Stars", "Heaven", and "Not Giving Up!" alongside his leadership in Orize’n College Classroom 002.',
    imageUrl: 'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg',
    youtubeId: 'e0yY51RzudU',
    externalUrl: 'https://www.kingswagahmusic.com/',
    publishedAtLabel: 'WORLDWIDE BLOW-UP · TV, VIRAL & MAGAZINE',
    likesCount: 5490,
    sharesCount: 1980,
    isAutopilotLive: true,
    createdAtMs: Date.now() + 3100,
  },
  {
    id: 'news-squash-comeback-800m',
    title: 'Squash Returns to Jamaica, Hits 800M YouTube Views & Drops "Shame On You (FDO)" Music Video',
    source: '6ixx & Dancehall Wire',
    category: 'Dancehall · Squash & Chronic Law',
    summary: 'Back on home soil following his U.S. ICE release, 6ixx Boss Squash celebrates 800M+ channel views, a Barbados Reggae Weekend 2027 headliner slot, and a massive new video.',
    content: 'Montego Bay, Jamaica — Dancehall heavy hitter Squash (The 6ixx Boss) is back in the studio in Jamaica linking up with Masicka, Malie Donn, and Jada Kingdom after his release from U.S. immigration custody. His official music video "Shame On You (FDO)" crossed 2.5M views in days as his catalog topped 800M YouTube views.',
    imageUrl: 'https://i.ytimg.com/vi/ZpCegSZwM7s/hq720.jpg',
    youtubeId: 'ZpCegSZwM7s',
    publishedAtLabel: 'Just Now · 6ixx Live',
    likesCount: 2840,
    sharesCount: 790,
    isAutopilotLive: true,
    createdAtMs: Date.now(),
  },
  {
    id: 'news-chronic-law-fi-the-streets',
    title: 'Chronic Law Nabs IRAWMA & Caribbean Music Awards Nods as "Badness Upgrade 2.0" Hits 20M & "Fi the Streets" Surges',
    source: '1Law Official Wire',
    category: 'Dancehall · Squash & Chronic Law',
    summary: 'St. Thomas heavyweight Chronic Law follows his I.C.E (Inside Cold & Empty) EP with viral visuals "Fi the Streets" (6.5M+) and "Like Samson" (5.2M+).',
    content: 'St. Thomas, Jamaica — Known globally as the Lawboss, Chronic Law continues stacking international nominations for Male Artist of the Year while monitoring overseas legal updates. His NotNice-produced video "Fi the Streets" and DJ Mac collab "Badness Upgrade 2.0" (20M+ views) dominate Caribbean rotation.',
    imageUrl: 'https://i.ytimg.com/vi/tqYf-sWa82U/hq720.jpg',
    youtubeId: 'tqYf-sWa82U',
    publishedAtLabel: '8m ago · 1Law Update',
    likesCount: 2410,
    sharesCount: 645,
    isAutopilotLive: true,
    createdAtMs: Date.now() - 3600000 * 0.15,
  },
  {
    id: 'news-dj-energy-buggylaw-ig',
    title: 'DJ Energy (@314energy) & BUGGYLAW Featured With Verified Throwback Instagram Photo & Law Vybz Sessions',
    source: 'BezzlePulse Culture Desk',
    category: 'Jamaica & Diaspora',
    summary: 'Fans celebrate the verified Instagram snapshot of Law Vybz selectors DJ Energy and BUGGYLAW alongside live console sessions and Run Road classics.',
    content: 'Kingston & St. Thomas — Law Vybz selectors DJ Energy (@314energy) and BUGGYLAW remain staples of Jamaican sound system culture. Check out their verified Instagram photo post directly on BezzlePulse and replay live Law Vybz Thursday clips.',
    imageUrl: '/assets/aistudio/dj_energy_live_club.jpg?v=2',
    externalUrl: 'https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA==',
    publishedAtLabel: '10m ago · Verified IG',
    likesCount: 1580,
    sharesCount: 412,
    isAutopilotLive: true,
    createdAtMs: Date.now() - 3600000 * 0.25,
  },
  {
    id: 'news-01-orizen-global-viral',
    title: 'Orize’n OG Music & Niarbym’s "God Save My Soul" Surges Across OG Radio & Global Streams',
    source: 'Orize’n OG Music · BezzlePulse Wire',
    category: 'BezzlePulse',
    summary: 'Young BezzlePulse / OG Music standout Niarbym shines with "God Save My Soul" on the Won’t Let Go Riddim across OG Radio & YouTube.',
    content: 'Kingston, Jamaica — Orize’n OG Music recording artist Niarbym is captivating listeners worldwide with "God Save My Soul" on the Won’t Let Go Riddim, spinning live on OG Radio and featured on the BezzlePulse Billboard.',
    imageUrl: '/assets/aistudio/logo_dd1cb3d5.png',
    externalUrl: 'https://bezzlepulse.tech/?tab=soundtrack',
    publishedAtLabel: 'Just Now (Official Song Live)',
    likesCount: 1680,
    sharesCount: 440,
    isAutopilotLive: true,
    createdAtMs: Date.now() - 3600000 * 0.3,
  },
  {
    id: 'news-02-reggae-boyz-wc-qualifier',
    title: 'Reggae Boyz Showcase Stellar Form in World Cup Qualifiers with Dominant Kingston Victory',
    source: 'Caribbean Sports Desk',
    category: 'Football & Reggae Boyz',
    summary: 'Jamaica’s national team electrifies the National Stadium with a clinical performance in front of a sold-out Kingston crowd.',
    content: 'Kingston, Jamaica — The Reggae Boyz delivered an unforgettable masterclass on the pitch tonight, securing a crucial 3-1 victory that keeps their World Cup qualification campaign on absolute fire.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '12m ago (Autopilot)',
    likesCount: 890,
    sharesCount: 210,
    isAutopilotLive: true,
    createdAtMs: Date.now() - 3600000 * 0.5,
  },
  {
    id: 'news-03-diamond-league-kingston',
    title: 'Kingston Diamond League International Track Meet Announces Star-Studded Sprint Lineup for 2026',
    source: 'Track & Field Chronicle',
    category: 'Track & Field',
    summary: 'Global sprinting royalty confirms attendance at the National Stadium for the premier Diamond League showdown.',
    content: 'Kingston, Jamaica — Anticipation has reached a fever pitch as organizers confirmed world-record holders and Olympic champions will clash in Kingston this weekend.',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '35m ago',
    likesCount: 654,
    sharesCount: 175,
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'news-04-cpl-t20-finals',
    title: 'Jamaica Tallawahs & Caribbean Premier League T20 Season Opener Set for Epic Summer Showdown',
    source: 'Caribbean Cricket Weekly',
    category: 'Cricket',
    summary: 'Hard-hitting T20 action returns to Sabina Park with international cricket stars and massive fan entertainment.',
    content: 'Kingston, Jamaica — Cricket fans are gearing up for high-octane sixes and roaring sound system crowds as the CPL T20 season officially launches in Kingston.',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '1h ago',
    likesCount: 420,
    sharesCount: 95,
    createdAtMs: Date.now() - 3600000 * 2.5,
  },
  {
    id: 'news-05-downtown-fashion-week',
    title: 'Amaze Commerce & Bezzle Bezzle Ent. Headline Downtown Kingston Fashion & Music Week',
    source: 'Kingston Culture Wire',
    category: 'Breaking',
    summary: 'High-end streetwear meets sound system culture in a landmark showcase featuring Ben Sherman, Money Bee, and local designers.',
    content: 'Kingston, Jamaica — Downtown Kingston was transformed into a glittering runway of luxury apparel and dancehall culture as Amaze Commerce and Bezzle Bezzle Ent unveiled their latest collections.',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '2h ago',
    likesCount: 1120,
    sharesCount: 410,
    createdAtMs: Date.now() - 3600000 * 4,
  },
];

const LIVE_SPORTS_SCORES = [
  { match: 'Jamaica vs. Costa Rica', score: '2 - 1', status: 'LIVE · 78’ (World Cup Quals)' },
  { match: 'Kingston Strikers vs. Montego Bay Titans', score: '4 - 2', status: 'FT · Premier League' },
  { match: 'West Indies vs. Australia T20', score: '186/4 vs 172/8', status: 'LIVE · 18.2 Overs' },
  { match: 'Diamond League 100m Men (Final)', score: '9.78s (Gold)', status: 'COMPLETED · Kingston' },
];

export function NewsAndSportsHub({
  onToast,
  onTrackAnalytics,
  onBackToHome,
  liveRssNews = [],
}: NewsAndSportsHubProps) {
  const [articles, setArticles] = useState<NewsArticle[]>(INITIAL_NEWS_ARTICLES);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAutopilotActive, setIsAutopilotActive] = useState<boolean>(true);
  const [playingNewsVideo, setPlayingNewsVideo] = useState<{
    videoId?: string;
    mp4Url?: string;
    title: string;
  } | null>(null);

  const mergeRssItemsIntoFeed = (rssItems: LiveNewsRssItem[], notifyLatest = false) => {
    if (!Array.isArray(rssItems) || rssItems.length === 0) return;
    setArticles((prev) => {
      const existingById = new Set(prev.map((a) => a.id));
      const newOnes: NewsArticle[] = [];
      for (const rss of rssItems) {
        if (!existingById.has(rss.id)) {
          newOnes.push({
            id: rss.id,
            title: rss.title,
            source: rss.source,
            category: rss.category,
            summary: rss.summary,
            content: `${rss.summary} — Live verified RSS dispatch from ${rss.source}. Click "Read Full Source" to view the full live report.`,
            imageUrl: rss.imageUrl,
            externalUrl: rss.externalUrl,
            publishedAtLabel: rss.publishedAtLabel,
            likesCount: 0,
            sharesCount: 0,
            isAutopilotLive: true,
            createdAtMs: rss.publishedAtMs,
          });
        }
      }
      if (newOnes.length === 0) return prev;
      if (notifyLatest && newOnes[0]) {
        onToast?.(`Live RSS News: "${newOnes[0].title.slice(0, 46)}..."`);
      }
      return [...newOnes, ...prev]
        .sort((a, b) => b.createdAtMs - a.createdAtMs)
        .slice(0, 32);
    });
  };

  // Sync live RSS items passed down from SSE stream
  useEffect(() => {
    if (liveRssNews.length > 0) {
      mergeRssItemsIntoFeed(liveRssNews, false);
    }
  }, [liveRssNews]);

  // Real-time RSS fetch on mount and 60s autopilot cadence
  useEffect(() => {
    let active = true;
    const pullLiveRss = async (notify: boolean) => {
      try {
        const res = await fetch('/api/realtime/news');
        if (!res.ok || !active) return;
        const data = (await res.json()) as { items?: LiveNewsRssItem[] };
        if (Array.isArray(data.items) && active) {
          mergeRssItemsIntoFeed(data.items, notify);
        }
      } catch {
        // Ignore transient offline error
      }
    };

    void pullLiveRss(false);
    if (!isAutopilotActive) {
      return () => {
        active = false;
      };
    }

    const interval = window.setInterval(() => {
      void pullLiveRss(true);
    }, 60_000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [isAutopilotActive]);

  const filteredArticles = articles.filter(
    (a) => selectedCategory === 'All' || a.category === selectedCategory,
  );

  return (
    <div id="news-and-sports-hub" className="space-y-8 pb-16">
      <TropicalLeafCorners variant="dark" size="lg" />

      {/* Hero Header */}
      <section
        aria-label="News and Sports Autopilot Hero"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-teal-500/40 bg-gradient-to-br from-[#041517] via-[#092425] to-[#040D10] text-white p-6 sm:p-10 shadow-[0_28px_72px_-24px_rgba(4,21,23,0.85)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-400/20 border border-teal-400/40 text-xs font-black uppercase tracking-wider text-teal-300">
              <Newspaper className="w-4 h-4 text-amber-300 shrink-0" />
              Jamaica &amp; Global News · Running on Autopilot 🤖
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
              News &amp; Sports Live Feed
            </h1>

            <p className="text-sm sm:text-base text-teal-100/85 leading-relaxed">
              Real-time headlines, Reggae Boyz football updates, track &amp; field records, and BezzlePulse announcements — updating automatically on autopilot every minute.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsAutopilotActive((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer shadow-md ${
                isAutopilotActive
                  ? 'bg-emerald-500 text-[#03140F] border border-emerald-400 animate-pulse'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <Activity className="w-4 h-4" />
              {isAutopilotActive ? 'Autopilot Active (Auto-Updating)' : 'Autopilot Paused'}
            </button>
          </div>
        </div>
      </section>

      {/* Live Sports Ticker */}
      <section
        aria-label="Live Sports Score Ticker"
        className="rounded-2xl border border-teal-500/30 bg-black/60 p-4 sm:p-5 text-white space-y-3"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>LIVE SPORTS SCORES &amp; SCOUT TICKER</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Feed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LIVE_SPORTS_SCORES.map((s, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1 hover:border-teal-400/50 transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] text-teal-300 font-mono">
                <span>{s.status}</span>
              </div>
              <p className="text-xs font-bold text-white truncate">{s.match}</p>
              <p className="text-base font-extrabold font-mono text-amber-300">{s.score}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          'All',
          'Dancehall · Squash & Chronic Law',
          'Breaking',
          'Jamaica & Diaspora',
          'Football & Reggae Boyz',
          'Track & Field',
          'Cricket',
          'BezzlePulse',
          'World & Markets',
        ].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0B2523] text-white shadow-sm'
                : 'bg-white hover:bg-[#FAF7F0] text-[#526562] border border-[#E3DAC9]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            className="group rounded-3xl border border-[#E3DAC9] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-video bg-[#0A2220] overflow-hidden">
              {article.imageUrl ? (
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className={`w-full h-full ${article.mp4Url ? 'object-contain bg-black' : 'object-cover'} group-hover:scale-105 transition-transform duration-700`}
                  referrerPolicy="no-referrer"
                />
              ) : article.mp4Url ? (
                <video
                  src={`${article.mp4Url}#t=0.5`}
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={article.title}
                  className="w-full h-full object-contain bg-black group-hover:scale-105 transition-transform duration-700"
                />
              ) : null}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-teal-300 border border-teal-400/30 truncate">
                  {article.category}
                </span>
                {article.isAutopilotLive && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-[#03140F] text-[10px] font-black uppercase tracking-wider shadow-md shrink-0">
                    Autopilot Live
                  </span>
                )}
              </div>

              {(article.youtubeId || article.mp4Url) && (
                <button
                  type="button"
                  onClick={() =>
                    setPlayingNewsVideo({
                      videoId: article.youtubeId,
                      mp4Url: article.mp4Url,
                      title: article.title,
                    })
                  }
                  aria-label={`Play video for ${article.title}`}
                  className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/35 transition-colors cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-amber-400 text-[#1A0D02] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </button>
              )}

              <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
                <p className="text-[11px] text-amber-300 font-mono truncate">
                  {article.source} · {article.publishedAtLabel}
                </p>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#0B2523] leading-snug group-hover:text-[#0F766E] transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-[#526562] line-clamp-3 leading-relaxed">
                  {article.content}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-[#E3DAC9]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs text-[#526562] font-mono">
                    <span>❤️ {article.likesCount}</span>
                    <span>💬 {article.sharesCount}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(article.youtubeId || article.mp4Url) && (
                      <button
                        type="button"
                        onClick={() =>
                          setPlayingNewsVideo({
                            videoId: article.youtubeId,
                            mp4Url: article.mp4Url,
                            title: article.title,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                        {article.mp4Url ? 'Watch Documentary' : 'Watch Video'}
                      </button>
                    )}
                    {article.externalUrl && (
                      <a
                        href={article.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#0B2523] text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {article.externalUrl.includes('classroom-002')
                          ? 'Open Classroom 002'
                          : article.externalUrl.includes('instagram.com')
                            ? 'View IG Post'
                            : 'Open Link'}
                      </a>
                    )}
                  </div>
                </div>

                <UniversalShareBar
                  title={`${article.title} — ${article.source}`}
                  url={article.externalUrl}
                  imageUrl={article.imageUrl}
                  targetId={article.id}
                  variant="compact-light"
                  onToast={onToast}
                  onShare={(platform) =>
                    onTrackAnalytics?.('news_share', `${article.title} via ${platform}`, 1)
                  }
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Inline Video Modal for News Articles */}
      {playingNewsVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={playingNewsVideo.title}
          onClick={() => setPlayingNewsVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              playingNewsVideo.mp4Url ? 'max-w-md' : 'max-w-3xl'
            } bg-[#071A18] border border-white/20 rounded-2xl overflow-hidden shadow-2xl`}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <p className="text-sm font-bold text-white truncate">{playingNewsVideo.title}</p>
              <button
                type="button"
                onClick={() => setPlayingNewsVideo(null)}
                aria-label="Close video player"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              className={
                playingNewsVideo.mp4Url
                  ? 'aspect-[9/16] max-h-[76dvh] mx-auto bg-black'
                  : 'aspect-video max-h-[76dvh] bg-black'
              }
            >
              {playingNewsVideo.mp4Url ? (
                <video
                  src={playingNewsVideo.mp4Url}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => {
                    onToast?.('Video stream unavailable on this device right now.');
                    setPlayingNewsVideo(null);
                  }}
                  className="w-full h-full object-contain bg-black"
                />
              ) : playingNewsVideo.videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${playingNewsVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title={playingNewsVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
