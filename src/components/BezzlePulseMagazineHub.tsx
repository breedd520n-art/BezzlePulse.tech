import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Crown,
  Download,
  Flame,
  Maximize2,
  Radio,
  RotateCcw,
  Shirt,
  Tv,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { Globe } from 'lucide-react';
import { ARUENGO_REVEAL_VIDEO_SRC } from './AruengoIdentitySpotlight';
import { ORIZEN_OFFICIAL_LOGO_SRC, OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

const MAGAZINE_COVER_SRC = '/assets/aistudio/IMG-20261221-WA0010_b4ef2b57.webp';
const MAGAZINE_DOWNLOAD_NAME = 'BezzlePulse-AI-Magazine-Issue-01-King-James.webp';
const FOREVER_1NE_FESTIVAL_SRC = '/assets/aistudio/FB_IMG_1797940328601_3d4401f5.jpg';
const FOREVER_1NE_DOWNLOAD_NAME = 'BezzlePulse-Magazine-Forever-1ne-Music-Festival.jpg';
const SPVZO_MAGAZINE_SRC = '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg';
const SPVZO_MAGAZINE_DOWNLOAD_NAME = 'BezzlePulse-AI-Magazine-14-Shots-And-Back-Spvzo.jpg';
const KEMIKAL_ARTWORK_SRC = 'https://orizenglobal.com/assets/images/kemikal/rattatat.png';
const KEMIKAL_ARTWORK_FALLBACK = 'https://i.ytimg.com/vi/j5m7yCM958o/hqdefault.jpg';
const KING_SWAGAH_PORTRAIT_SRC =
  'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg';
const KING_SWAGAH_PORTRAIT_FALLBACK = 'https://i.ytimg.com/vi/e0yY51RzudU/hqdefault.jpg';

interface TriviaQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  hypeCorrect: string;
  hypeWrong: string;
}

const PULSE_TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'q1-cover-title',
    question: 'Who is the official cover star of BezzlePulse AI Magazine Issue 01 · DEC 2026?',
    options: [
      'King James · ClarksDon 1 Don',
      'Kingston Night Runner',
      'Port Royal Selecta',
      'Island Runway Captain',
    ],
    correctIndex: 0,
    hypeCorrect: 'Big up yuhself! General King James — ClarksDon 1 Don holds the inaugural cover.',
    hypeWrong: 'Easy fix: Issue 01 belongs to General King James — ClarksDon 1 Don.',
  },
  {
    id: 'q2-mantra',
    question: 'Which royal motto is stamped right above ClarksDon 1 Don on the Issue 01 cover?',
    options: [
      'Move Fast · Stay Loud',
      'Live Royal · Dress Rich',
      'Island Sound · Global Crown',
      'Pure Gold · Late Night',
    ],
    correctIndex: 1,
    hypeCorrect: 'Exact words! Live Royal · Dress Rich — standards never drop.',
    hypeWrong: 'Check the bottom-left crown on the cover: Live Royal · Dress Rich.',
  },
  {
    id: 'q3-family',
    question: 'Which crew and family banner sits directly beneath "CLARKSDON 1 DON"?',
    options: [
      'Trenchtown Collective · Yard Kings',
      'Harbour Crew · Gold Label',
      'ClarksNation · Richchest Family',
      'Montego Circle · Crown Ent.',
    ],
    correctIndex: 2,
    hypeCorrect: 'Proper respect! ClarksNation · Richchest Family standing tall.',
    hypeWrong: 'Right underneath the title reads: ClarksNation · Richchest Family.',
  },
  {
    id: 'q4-footwear',
    question: 'Which iconic Jamaican-beloved footwear silhouette completes General King James’ cover look?',
    options: [
      'High-top basketball trainers',
      'Patent leather loafers',
      'Suede desert rain boots',
      'Custom patterned Clarks Wallabees',
    ],
    correctIndex: 3,
    hypeCorrect: 'Sharp eye! Custom patterned Clarks Wallabees — true ClarksDon signature.',
    hypeWrong: 'Look down to the terrace reflection: custom patterned Clarks Wallabees.',
  },
  {
    id: 'q5-city',
    question: 'Which city skyline glows behind King James on the waterfront terrace?',
    options: [
      'Kingston, Jamaica',
      'Nassau, Bahamas',
      'Miami Beach, Florida',
      'London, United Kingdom',
    ],
    correctIndex: 0,
    hypeCorrect: 'Yes! Kingston, Jamaica — waterfront lights reflecting royal energy.',
    hypeWrong: 'Top left corner locks it in: Kingston, Jamaica.',
  },
  {
    id: 'q6-look',
    question: 'What defines the jacket King James wears on the inaugural Issue 01 cover?',
    options: [
      'All-white linen safari suit',
      'Teal and gold floral tuxedo jacket with black shawl lapels',
      'Burgundy velvet double-breasted coat',
      'Metallic silver windbreaker',
    ],
    correctIndex: 1,
    hypeCorrect: 'Clean! That teal and gold floral tuxedo with black lapels is magazine history.',
    hypeWrong: 'Tailored perfection: teal and gold floral tuxedo jacket with black shawl lapels.',
  },
  {
    id: 'q7-pulse-check',
    question: 'Finish the BezzlePulse check: "Yuh a Pulse? If yuh na Pulse..."',
    options: [
      '...yuh miss di bus',
      '...yuh need more sleep',
      '...yuh nuh hot',
      '...yuh off di map',
    ],
    correctIndex: 2,
    hypeCorrect: 'Certified! If yuh na Pulse, yuh nuh hot — full flame approved.',
    hypeWrong: 'Now yuh know di line: If yuh na Pulse, yuh nuh hot!',
  },
];

const EDITORIAL_DETAILS: Array<{ label: string; value: string }> = [
  { label: 'Publication', value: 'BezzlePulse AI Magazine' },
  { label: 'Issue', value: 'Issue 01 · December 2026' },
  { label: 'Cover Star', value: 'General King James · ClarksDon 1 Don' },
  { label: 'Collective', value: 'ClarksNation · Richchest Family' },
  { label: 'Setting', value: 'Kingston, Jamaica · Waterfront Terrace' },
  { label: 'Style Signature', value: 'Teal & Gold Floral Tuxedo · Patterned Clarks Wallabees' },
  { label: 'Code', value: 'Live Royal · Dress Rich · Est. 2026' },
];

export interface BezzlePulseMagazineHubProps {
  onToast?: (msg: string) => void;
  onOpenFashion?: () => void;
  onJumpToOgRadio?: () => void;
  onOpenKemikalTv?: () => void;
  onOpenViralHub?: () => void;
  onOpenKemikalArtist?: () => void;
  onOpenKingSwagahTv?: () => void;
  onOpenKingSwagahArtist?: () => void;
  onOpenAruengoTv?: () => void;
  onOpenOrizonPage?: () => void;
  onOpenMutabarukaTv?: () => void;
  onOpenMutabarukaArtist?: () => void;
  onOpenYoungMutaArtist?: () => void;
  onOpenLeaderTv?: (videoId: string) => void;
  onOpenNewsHub?: () => void;
  onTriggerGlobalBlast?: () => void;
}

export function BezzlePulseMagazineHub({
  onToast,
  onOpenFashion,
  onJumpToOgRadio,
  onOpenKemikalTv,
  onOpenViralHub,
  onOpenKemikalArtist,
  onOpenKingSwagahTv,
  onOpenKingSwagahArtist,
  onOpenAruengoTv,
  onOpenOrizonPage,
  onOpenMutabarukaTv,
  onOpenMutabarukaArtist,
  onOpenYoungMutaArtist,
  onOpenLeaderTv,
  onOpenNewsHub,
  onTriggerGlobalBlast,
}: BezzlePulseMagazineHubProps) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [festivalPhotoFailed, setFestivalPhotoFailed] = useState(false);
  const [kemikalArtFailed, setKemikalArtFailed] = useState(false);
  const [kingSwagahArtFailed, setKingSwagahArtFailed] = useState(false);
  const [lightboxMedia, setLightboxMedia] = useState<{
    src: string;
    alt: string;
    title: string;
    downloadName: string;
  } | null>(null);

  // Trivia state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxMedia(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxMedia]);

  const openCoverLightbox = () =>
    setLightboxMedia({
      src: MAGAZINE_COVER_SRC,
      alt: 'BezzlePulse AI Magazine Issue 01 December 2026 full cover featuring King James, ClarksDon 1 Don',
      title: 'BezzlePulse AI Magazine · Issue 01 · Dec 2026',
      downloadName: MAGAZINE_DOWNLOAD_NAME,
    });

  const openFestivalLightbox = () =>
    setLightboxMedia({
      src: FOREVER_1NE_FESTIVAL_SRC,
      alt: 'Forever 1ne Music Festival VIP stage spotlight in BezzlePulse AI Magazine',
      title: 'BezzlePulse AI Magazine · Forever 1ne Music Festival Spread',
      downloadName: FOREVER_1NE_DOWNLOAD_NAME,
    });

  const openSpvzoLightbox = () =>
    setLightboxMedia({
      src: SPVZO_MAGAZINE_SRC,
      alt: '14 Shots and Back!!! — Spvzo / Spazzo: Beyond the Bullet Holes — BezzlePulse AI Magazine Special Cover',
      title: 'BezzlePulse AI Magazine · 14 Shots and Back!!! (Spvzo / Spazzo)',
      downloadName: SPVZO_MAGAZINE_DOWNLOAD_NAME,
    });

  const openKemikalLightbox = () =>
    setLightboxMedia({
      src: kemikalArtFailed ? KEMIKAL_ARTWORK_FALLBACK : KEMIKAL_ARTWORK_SRC,
      alt: 'Kemikal — Rattatat & GTA Online Still Slipping Los Santos Radio Spotlight in BezzlePulse AI Magazine',
      title: 'BezzlePulse AI Magazine · Kemikal ("A Wah!" & "Rattatat" Global Spotlight)',
      downloadName: 'BezzlePulse-AI-Magazine-Kemikal-Rattatat.png',
    });

  const openKingSwagahLightbox = () =>
    setLightboxMedia({
      src: kingSwagahArtFailed ? KING_SWAGAH_PORTRAIT_FALLBACK : KING_SWAGAH_PORTRAIT_SRC,
      alt: 'Dr. Elvis Paisley (King Swagah) official wide portrait in BezzlePulse AI Magazine',
      title: 'BezzlePulse AI Magazine · King Swagah ("Harder", "Journey" & "Not Giving Up!")',
      downloadName: 'BezzlePulse-AI-Magazine-King-Swagah.jpg',
    });

  const currentQuestion = PULSE_TRIVIA_QUESTIONS[currentQuestionIdx];
  const totalQuestions = PULSE_TRIVIA_QUESTIONS.length;
  const isAnswered = selectedOption !== null;
  const isCurrentCorrect =
    selectedOption !== null && selectedOption === currentQuestion.correctIndex;

  const progressPercent = isQuizComplete
    ? 100
    : Math.round(((currentQuestionIdx + (isAnswered ? 1 : 0)) / totalQuestions) * 100);

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered || isQuizComplete) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) return;
    if (currentQuestionIdx + 1 >= totalQuestions) {
      setIsQuizComplete(true);
      const verdict =
        score >= 6
          ? 'Certified Pulse Royalty'
          : score >= 4
            ? 'Pulse Rising'
            : 'Warm Up Yuh Pulse';
      onToast?.(`Yuh a Pulse? ${score}/${totalQuestions} — ${verdict}.`);
      return;
    }
    setCurrentQuestionIdx((prev) => prev + 1);
    setSelectedOption(null);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setIsQuizComplete(false);
  };

  const getTierDetails = () => {
    if (score >= 6) {
      return {
        title: 'General Hot · Certified Pulse Royalty',
        verdict:
          'Yuh pass every check with flying colours. Pure Kingston poise, ClarksNation respect, and official Issue 01 knowledge locked in.',
      };
    }
    if (score >= 4) {
      return {
        title: 'Pulse Rising · Solid Yard Energy',
        verdict:
          'Yuh definitely feel di frequency. Take one more look at the cover details and run it back to claim a full royal sweep.',
      };
    }
    return {
      title: 'Warm Up Yuh Pulse · Run It Back',
      verdict:
        'If yuh na Pulse, yuh nuh hot — yet. Study General King James’ cover frame, tap replay, and step back onto the terrace sharp.',
    };
  };

  const tier = getTierDetails();
  const shareTitle =
    'BezzlePulse AI Magazine — Issue 01 · DEC 2026 | King James · ClarksDon 1 Don';
  const shareText =
    'Best of Pulse Magazine launches with General King James (ClarksDon 1 Don · ClarksNation · Richchest Family). Yuh a Pulse? If yuh na Pulse, yuh nuh hot!';

  return (
    <section
      id="bezzlepulse-magazine-issue-01"
      className="relative overflow-hidden modern-shell text-[#FAF7F0] p-5 sm:p-8 lg:p-10"
      aria-labelledby="bezzlepulse-mag-heading"
    >
      <TropicalLeafCorners variant="dark" size="lg" />

      <div className="relative z-10 space-y-10">
        {/* Masthead Header */}
        <header className="border-b border-amber-300/20 pb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.2em] uppercase text-amber-200/90">
              <span>BezzlePulse AI</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Magazine</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Issue 01</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span className="font-mono tabular-nums">Dec 2026</span>
            </div>
            <h2
              id="bezzlepulse-mag-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Best of Pulse Magazine
            </h2>
            <p className="text-sm sm:text-base text-teal-100/85 leading-relaxed">
              Inaugural Collector’s Edition starring{' '}
              <span className="text-amber-200 font-semibold">King James · ClarksDon 1 Don</span>
              <span aria-hidden="true" className="mx-2 text-amber-400/50">·</span>
              ClarksNation · Richchest Family
              <span aria-hidden="true" className="mx-2 text-amber-400/50">·</span>
              Kingston, Jamaica
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openCoverLightbox}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 text-[#0B1C19] hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              View Full Cover
            </button>
            <a
              href={MAGAZINE_COVER_SRC}
              download={MAGAZINE_DOWNLOAD_NAME}
              onClick={() =>
                onToast?.('Downloading BezzlePulse AI Magazine Issue 01 cover.')
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Save Cover
            </a>
          </div>
        </header>

        {/* Lead 2-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,380px)_1fr] gap-8 lg:gap-12 items-start">
          {/* Left Column: Full Uncropped Magazine Cover & Colophon */}
          <figure className="space-y-4">
            <button
              type="button"
              onClick={openCoverLightbox}
              className="group relative block w-full max-w-[380px] mx-auto rounded-2xl overflow-hidden border border-amber-300/35 bg-[#041214] shadow-[0_26px_60px_-20px_rgba(0,0,0,0.9)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              aria-label="Open full-size BezzlePulse AI Magazine Issue 01 cover"
            >
              {!coverFailed ? (
                <div className="relative w-full aspect-[9/19] bg-[#041214]">
                  <img
                    src={MAGAZINE_COVER_SRC}
                    alt="BezzlePulse AI Magazine Issue 01 December 2026 cover featuring King James, ClarksDon 1 Don, ClarksNation, Richchest Family in Kingston, Jamaica"
                    referrerPolicy="no-referrer"
                    onError={() => setCoverFailed(true)}
                    className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                  />
                  {/* Subtle top-corner editorial issue stamp (clear of subject & logo) */}
                  <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-[92%] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="bg-[#041214]/85 backdrop-blur-sm border border-amber-300/40 text-amber-200 text-[10px] font-mono tabular-nums tracking-wider uppercase px-2 py-0.5 rounded">
                      Issue 01 · Dec 2026
                    </span>
                    <span className="bg-[#041214]/85 backdrop-blur-sm border border-amber-300/40 text-white text-[10px] font-medium px-2 py-0.5 rounded inline-flex items-center gap-1">
                      <Maximize2 className="w-2.5 h-2.5" />
                      Expand
                    </span>
                  </div>
                </div>
              ) : (
                <div className="aspect-[9/19] w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#072622] to-[#041214]">
                  <Crown className="w-10 h-10 text-amber-300 mb-3" />
                  <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80 mb-1">
                    BezzlePulse AI · Magazine
                  </p>
                  <p
                    className="text-3xl font-semibold text-white mb-2"
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  >
                    King James
                  </p>
                  <p className="text-xs tracking-[0.18em] uppercase text-amber-300">
                    ClarksDon 1 Don · Issue 01 · Dec 2026
                  </p>
                </div>
              )}
            </button>

            <figcaption className="text-xs text-teal-100/70 leading-relaxed text-center max-w-[380px] mx-auto" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
              <em>Fig. 01 — Official Inaugural Cover.</em> Issue 01 · December 2026. Kingston,
              Jamaica waterfront terrace. Tap the cover to view full resolution.
            </figcaption>
          </figure>

          {/* Right Column: Editorial Story, Personal Tribute & Accession Details */}
          <div className="space-y-9 min-w-0">
            {/* 01. Best of Pulse Magazine Editorial */}
            <article className="space-y-4 max-w-[68ch]">
              <div className="text-xs tracking-[0.18em] uppercase text-amber-300/90 font-medium">
                01. Editor’s Note · Best of Pulse Magazine
              </div>
              <h3
                className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                Where Kingston nights meet craftsmanship, sound, and modern royalty.
              </h3>
              <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8] first-letter:text-5xl first-letter:font-semibold first-letter:text-amber-300 first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:mt-1">
                Every movement eventually earns a print-worthy monument. For BezzlePulse, that
                moment begins with <strong className="text-white font-semibold">Best of Pulse Magazine</strong> —
                our inaugural digital collector’s issue built to archive the style, music,
                craftsmanship, and quiet authority shaping Jamaica and the global Diaspora.
              </p>
              <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
                Across live feeds, cinema, OG Radio, and street-level culture, BezzlePulse has
                always stood for authentic presence over noise. Launching{' '}
                <span className="text-amber-200 font-medium">Issue 01 · Dec 2026</span> meant
                putting someone on the front page who embodies every line of that standard —
                sharp tailoring, unmistakable roots, and real respect everywhere his footsteps
                land.
              </p>
            </article>

            {/* Hairline Divider */}
            <div className="border-t border-white/10" />

            {/* 02. Personal Profile & Tribute: General King James */}
            <article className="space-y-4 max-w-[68ch]">
              <div className="text-xs tracking-[0.18em] uppercase text-amber-300/90 font-medium">
                02. Cover Feature · General King James
              </div>
              <h3
                className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                ClarksDon 1 Don: Poise, Lineage, and Unmatched Yard Precision.
              </h3>
              <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
                Those who genuinely know <strong className="text-white font-semibold">General King James</strong>{' '}
                recognize him before a word is spoken. Standing over the reflected lights of the
                Kingston harbour in a teal-and-gold floral tuxedo jacket, black shawl lapels, and
                custom patterned Clarks Wallabees, he carries the calm assurance of a man who
                moves with purpose — never chasing attention, always commanding the frame.
              </p>
              <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
                As <span className="text-amber-200 font-medium">ClarksDon 1 Don</span> repping{' '}
                <span className="text-amber-200 font-medium">ClarksNation</span> and the{' '}
                <span className="text-amber-200 font-medium">Richchest Family</span>, his mark
                is bigger than footwear. It is consistency, brotherhood, and pride in every
                detail: the crisp cuff, the tailored line, the respect shown to family and
                community, and the reminder that Jamaican heritage belongs on the tallest
                editorial stage in the world.
              </p>

              {/* Editorial Pull Quote (hairline top/bottom, no thick left bar) */}
              <blockquote className="my-6 py-6 border-y border-amber-300/25">
                <p
                  className="text-xl sm:text-2xl italic text-amber-100 leading-snug"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  “Live Royal. Dress Rich. Yuh a Pulse? If yuh na Pulse, yuh nuh hot.”
                </p>
                <footer className="mt-3 text-xs tracking-[0.16em] uppercase text-teal-200/75">
                  BezzlePulse AI Magazine · Issue 01 · Dedicated to General King James
                </footer>
              </blockquote>
            </article>

            {/* 03. Issue Dossier / Highlight Index */}
            <div className="space-y-3">
              <div className="text-xs tracking-[0.18em] uppercase text-amber-300/90 font-medium">
                03. Issue 01 Dossier
              </div>
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {EDITORIAL_DETAILS.map((item) => (
                  <div
                    key={item.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-sm"
                  >
                    <dt className="text-xs uppercase tracking-[0.14em] text-teal-200/65 shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-white/95 font-medium sm:text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Page 02 Inside Spread: Forever 1ne Music Festival */}
        <section
          aria-labelledby="forever-1ne-mag-heading"
          className="border-t border-amber-300/20 pt-9 grid grid-cols-1 lg:grid-cols-[minmax(280px,340px)_1fr] gap-8 lg:gap-12 items-center"
        >
          <figure className="space-y-3">
            <button
              type="button"
              onClick={openFestivalLightbox}
              className="group relative block w-full max-w-[340px] mx-auto rounded-2xl overflow-hidden border border-amber-300/35 bg-[#041214] shadow-[0_26px_60px_-20px_rgba(0,0,0,0.9)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              aria-label="Open full-size Forever 1ne Music Festival magazine spread photo"
            >
              {!festivalPhotoFailed ? (
                <div className="relative w-full aspect-[9/19] max-h-[540px] bg-[#041214]">
                  <img
                    src={FOREVER_1NE_FESTIVAL_SRC}
                    alt="Couple posing on stage at Forever 1ne Music Festival featured in BezzlePulse AI Magazine"
                    referrerPolicy="no-referrer"
                    onError={() => setFestivalPhotoFailed(true)}
                    className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                  />
                  <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-[92%] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="bg-[#041214]/85 backdrop-blur-sm border border-amber-300/40 text-amber-200 text-[10px] font-mono tabular-nums tracking-wider uppercase px-2 py-0.5 rounded">
                      Inside Spread · Pg 02
                    </span>
                    <span className="bg-[#041214]/85 backdrop-blur-sm border border-amber-300/40 text-white text-[10px] font-medium px-2 py-0.5 rounded inline-flex items-center gap-1">
                      <Maximize2 className="w-2.5 h-2.5" />
                      Expand
                    </span>
                  </div>
                </div>
              ) : (
                <div className="aspect-[9/19] w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#072622] to-[#041214]">
                  <Crown className="w-10 h-10 text-amber-300 mb-3" />
                  <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80 mb-1">
                    BezzlePulse AI · Page 02
                  </p>
                  <p
                    className="text-2xl font-semibold text-white"
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  >
                    Forever 1ne Music Festival
                  </p>
                </div>
              )}
            </button>
            <figcaption
              className="text-xs text-teal-100/70 leading-relaxed text-center max-w-[340px] mx-auto"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              <em>Fig. 02 — Forever 1ne Music Festival VIP Stage.</em> Captured under the festival lights for Best of Pulse Magazine &amp; Official Feed.
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="text-xs tracking-[0.18em] uppercase text-amber-300/90 font-medium">
              04. Inside Feature · Forever 1ne Music Festival
            </div>
            <h3
              id="forever-1ne-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Festival nights, real chemistry, and Jamaican live-stage energy.
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              From VIP festival carpets to open-air sound systems,{' '}
              <strong className="text-white font-semibold">Forever 1ne Music Festival</strong>{' '}
              brings out the style, unity, and pure joy that define modern Jamaican nightlife.
              Lit beneath the glowing festival marquee, this Featured Moment locks in the warmth,
              bold fashion, and proud island presence celebrated across Issue 01 and our Official Feed.
            </p>
            <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
              Whether stepping out in sleek monochrome leather or fresh resort tailoring, the energy
              speaks for itself — high-grade company, iconic Magnum festival heritage, and unforgettable
              memories preserved in print.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={openFestivalLightbox}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#0B1C19] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                View Full Spread
              </button>
              <a
                href={FOREVER_1NE_FESTIVAL_SRC}
                download={FOREVER_1NE_DOWNLOAD_NAME}
                onClick={() =>
                  onToast?.('Downloading Forever 1ne Music Festival Magazine spread.')
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Save Photo
              </a>
            </div>
          </article>
        </section>

        {/* Page 03 Special Feature: 14 Shots and Back!!! — Spvzo / Spazzo */}
        <section
          aria-labelledby="spvzo-14-shots-mag-heading"
          className="border-t border-amber-300/20 pt-9 grid grid-cols-1 lg:grid-cols-[minmax(280px,360px)_1fr] gap-8 lg:gap-12 items-center"
        >
          <figure className="space-y-3">
            <button
              type="button"
              onClick={openSpvzoLightbox}
              className="group relative block w-full max-w-[360px] mx-auto rounded-2xl overflow-hidden border border-amber-300/40 bg-[#041214] shadow-[0_26px_60px_-20px_rgba(0,0,0,0.9)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              aria-label="Open full-size 14 Shots and Back BezzlePulse AI Magazine special cover"
            >
              <div className="relative w-full aspect-[4/5] bg-[#041214]">
                <img
                  src={SPVZO_MAGAZINE_SRC}
                  alt="BezzlePulse AI Magazine Special Feature: 14 Shots and Back!!! — Spvzo / Spazzo: Beyond the Bullet Holes"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                />
                <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-[92%] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="bg-[#041214]/85 backdrop-blur-sm border border-amber-300/40 text-amber-200 text-[10px] font-mono tabular-nums tracking-wider uppercase px-2 py-0.5 rounded">
                    Special Cover · Pg 03
                  </span>
                  <span className="bg-[#041214]/85 backdrop-blur-sm border border-amber-300/40 text-white text-[10px] font-medium px-2 py-0.5 rounded inline-flex items-center gap-1">
                    <Maximize2 className="w-2.5 h-2.5" />
                    Expand
                  </span>
                </div>
              </div>
            </button>
            <figcaption
              className="text-xs text-teal-100/70 leading-relaxed text-center max-w-[360px] mx-auto"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              <em>Fig. 03 — Special Documentary Cover.</em> Orize’n Global × BezzlePulse TV · Franklyn Town, Kingston.
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="flex flex-wrap items-center gap-2.5">
              <OrizenGlobalLogo size="xs" jointLabel="× BezzlePulse TV" />
              <div className="text-xs tracking-[0.18em] uppercase text-amber-300/90 font-medium">
                05. Special Cover Story · Pulse Documentary &amp; Viral News TV
              </div>
            </div>
            <h3
              id="spvzo-14-shots-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              14 Shots and Back!!! — Spvzo / Spazzo: Beyond the Bullet Holes
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              This one hits different. Like 50 Cent, but our very own Jamaican recording artist from{' '}
              <strong className="text-white font-semibold">Franklyn Town, Kingston</strong> —{' '}
              <strong className="text-amber-200 font-semibold">Spvzo / Spazzo</strong> survived
              fourteen gunshots and chose faith and music over revenge.
            </p>
            <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
              Presented by <strong className="text-white">Orize’n Global × BezzlePulse TV</strong>,
              this special collector feature amplifies his voice from Franklyn Town to the world —
              celebrating resilience, studio focus, and hope for the next generation.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={openSpvzoLightbox}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#0B1C19] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                View Full Artwork
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('pulse-documentary-14-shots')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/35 text-rose-100 border border-rose-400/40 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 text-amber-300" />
                Watch Documentary Now
              </button>
              <a
                href={SPVZO_MAGAZINE_SRC}
                download={SPVZO_MAGAZINE_DOWNLOAD_NAME}
                onClick={() =>
                  onToast?.('Downloading 14 Shots and Back!!! BezzlePulse Magazine artwork.')
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Save Artwork
              </a>
            </div>
          </article>
        </section>

        {/* Page 04 Feature: Kemikal — Worldwide Artist Spotlight (GTA Online & Kingston) */}
        <section
          id="kemikal-magazine-spotlight"
          aria-labelledby="kemikal-mag-heading"
          className="border-t border-lime-400/25 pt-9 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-7 lg:gap-9 items-center"
        >
          <figure className="relative mx-auto w-full max-w-[320px]">
            <button
              type="button"
              onClick={openKemikalLightbox}
              aria-label="Inspect full Kemikal Rattatat artwork"
              className="group relative block w-full rounded-2xl overflow-hidden border border-lime-400/35 bg-[#041411] shadow-[0_24px_64px_-22px_rgba(132,204,22,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 cursor-pointer"
            >
              <img
                src={kemikalArtFailed ? KEMIKAL_ARTWORK_FALLBACK : KEMIKAL_ARTWORK_SRC}
                onError={() => setKemikalArtFailed(true)}
                alt="Kemikal — Rattatat & GTA Online Still Slipping Los Santos Radio artwork"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[380px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#051B18]/90 border border-lime-400/35 text-[11px] font-medium text-lime-200 backdrop-blur-sm">
                <Maximize2 className="w-3 h-3" />
                Enlarge Feature
              </span>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[11px] text-lime-200/80 font-mono tabular-nums px-1">
              <span>PAGE 04 · ARTIST SPOTLIGHT</span>
              <span>GTA OST · KEMIKALVEVO</span>
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="text-xs tracking-[0.18em] uppercase text-lime-300/95 font-medium">
              06. Artist Feature · Kingston to GTA Online Worldwide
            </div>
            <h3
              id="kemikal-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Kemikal: From Kingston Sound Systems to Grand Theft Auto Online Worldwide
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              Jamaican dancehall heavyweight <strong className="text-white font-semibold">Kemikal</strong>{' '}
              (<span className="text-lime-200 font-medium">Kemikalsplash / KemikalVEVO</span>) carries raw yard
              authenticity straight onto global speakers. Handpicked for Rockstar Games&apos;{' '}
              <strong className="text-lime-200 font-semibold">
                Grand Theft Auto Online — Still Slipping Los Santos Radio
              </strong>{' '}
              with his breakout anthem <em className="text-white not-italic font-semibold">&ldquo;A Wah!&rdquo;</em>,
              he bridges underground Kingston culture with millions of listeners around the world.
            </p>
            <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
              Riding high on explosive records including{' '}
              <strong className="text-white">&ldquo;Rattatat&rdquo;</strong> (Knackoutt Production / OG Radio),{' '}
              <strong className="text-white">&ldquo;Dallaz&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Not A Program&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Vaccine&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Gwan&rdquo;</strong>, and his Equiknoxx Music collaboration{' '}
              <strong className="text-white">&ldquo;The Link&rdquo;</strong> alongside Alozade &amp; Chico — plus
              representing in Orize&apos;n College Classroom 002 — Kemikal is locking down TV, Viral, and Radio rotations simultaneously.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {onOpenKemikalTv && (
                <button
                  type="button"
                  onClick={onOpenKemikalTv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-lime-400 hover:bg-lime-300 text-[#071A06] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  Watch on BezzlePulse TV
                </button>
              )}
              {onOpenViralHub && (
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400/20 hover:bg-amber-400/35 text-amber-100 border border-amber-300/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-300" />
                  Open Viral Hub
                </button>
              )}
              {onOpenKemikalArtist && (
                <button
                  type="button"
                  onClick={onOpenKemikalArtist}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-lime-300" />
                  Kemikal Artist Hub
                </button>
              )}
              {onTriggerGlobalBlast && (
                <button
                  type="button"
                  onClick={onTriggerGlobalBlast}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-100 border border-emerald-400/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-lime-300" />
                  Blow Up Kemikal
                </button>
              )}
            </div>
          </article>
        </section>

        {/* Page 05 Feature: King Swagah — Royal Conscious Reggae & Sound System Legacy */}
        <section
          id="king-swagah-magazine-spotlight"
          aria-labelledby="king-swagah-mag-heading"
          className="border-t border-amber-400/25 pt-9 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-7 lg:gap-9 items-center"
        >
          <figure className="relative mx-auto w-full max-w-[320px]">
            <button
              type="button"
              onClick={openKingSwagahLightbox}
              aria-label="Inspect full King Swagah portrait"
              className="group relative block w-full rounded-2xl overflow-hidden border border-amber-400/35 bg-[#120A02] shadow-[0_24px_64px_-22px_rgba(245,158,11,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
            >
              <img
                src={kingSwagahArtFailed ? KING_SWAGAH_PORTRAIT_FALLBACK : KING_SWAGAH_PORTRAIT_SRC}
                onError={() => setKingSwagahArtFailed(true)}
                alt="King Swagah (Dr. Elvis Paisley) official wide stage and press portrait"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[380px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#051B18]/90 border border-amber-300/35 text-[11px] font-medium text-amber-200 backdrop-blur-sm">
                <Maximize2 className="w-3 h-3" />
                Enlarge Portrait
              </span>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[11px] text-amber-200/80 font-mono tabular-nums px-1">
              <span>PAGE 05 · ROYAL FEATURE</span>
              <span>ST. MARY · KINGSWAGAHVEVO</span>
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="text-xs tracking-[0.18em] uppercase text-amber-300/95 font-medium">
              07. Artist Feature · St. Mary &amp; Ocho Rios Sound System Royalty
            </div>
            <h3
              id="king-swagah-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              King Swagah: Conscious Reggae Authority from Ocho Rios to the World
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              Born <strong className="text-white font-semibold">Elvis Paisley</strong> in St. Mary and raised in{' '}
              <strong className="text-amber-200 font-semibold">Ocho Rios</strong> around his father&apos;s sound
              system and the musical legacy of iconic producer <strong className="text-white">Jack Ruby</strong>,{' '}
              <strong className="text-white font-semibold">King Swagah (@KingSwagahVEVO)</strong> pairs tailored
              royalty with fearless upliftment.
            </p>
            <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
              Lead presenter at <strong className="text-white">Orize&apos;n College Classroom 002</strong>{' '}
              (&ldquo;Your attitude is your altitude&rdquo;), King Swagah is surging worldwide across BezzlePulse
              TV, Viral Hub, and Sound System with anthems{' '}
              <strong className="text-white">&ldquo;Harder&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Journey&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Not Giving Up!&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Ghetto Stars&rdquo;</strong>, and{' '}
              <strong className="text-white">&ldquo;Heaven&rdquo;</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {onOpenKingSwagahTv && (
                <button
                  type="button"
                  onClick={onOpenKingSwagahTv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#1A0D02] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  Watch on BezzlePulse TV
                </button>
              )}
              {onOpenViralHub && (
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400/20 hover:bg-amber-400/35 text-amber-100 border border-amber-300/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-300" />
                  Open Viral Hub
                </button>
              )}
              {onOpenKingSwagahArtist && (
                <button
                  type="button"
                  onClick={onOpenKingSwagahArtist}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-amber-300" />
                  King Swagah Artist Hub
                </button>
              )}
              {onTriggerGlobalBlast && (
                <button
                  type="button"
                  onClick={onTriggerGlobalBlast}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-100 border border-emerald-400/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  Blow Up King Swagah
                </button>
              )}
            </div>
          </article>
        </section>

        {/* Page 06 Feature: ARU — The Face of ARUENGO (The Neura Legacy × Orize'n Global) */}
        <section
          id="aruengo-magazine-spotlight"
          aria-labelledby="aruengo-mag-heading"
          className="border-t border-sky-400/25 pt-9 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-7 lg:gap-9 items-center"
        >
          <figure className="space-y-3 mx-auto w-full max-w-[360px]">
            <div className="relative rounded-2xl overflow-hidden border border-amber-300/45 bg-black shadow-[0_24px_64px_-22px_rgba(56,189,248,0.45)]">
              <div className="px-3 py-2 bg-[#041427] border-b border-white/10 flex items-center justify-between gap-2">
                <OrizenGlobalLogo size="xs" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300">
                  Page 06 · Reveal Film
                </span>
              </div>
              <div className="aspect-video bg-black">
                <video
                  src={`${ARUENGO_REVEAL_VIDEO_SRC}#t=0.001`}
                  poster={ORIZEN_OFFICIAL_LOGO_SRC}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="ARU — The Face of ARUENGO Official Reveal Film"
                  className="w-full h-full object-contain bg-black"
                />
              </div>
            </div>
            <figcaption className="flex items-center justify-between text-[11px] text-sky-200/80 font-mono tabular-nums px-1">
              <span>ARUENGO · THE NEURA LEGACY</span>
              <span>orizenglobal.com</span>
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="flex flex-wrap items-center gap-2.5">
              <OrizenGlobalLogo size="xs" jointLabel="Official Joint Launch" />
              <div className="text-xs tracking-[0.18em] uppercase text-sky-300/95 font-medium">
                08. Joint Brand Feature · The Neura Legacy → ARUENGO
              </div>
            </div>
            <h3
              id="aruengo-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              ARU — The Face of ARUENGO: &ldquo;Neura Was the Beginning. ARUENGO Is the Evolution.&rdquo;
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              From <strong className="text-white font-semibold">July 2026</strong> and{' '}
              <strong className="text-amber-200 font-semibold">Caribbean Unity</strong> into the next era of
              entrepreneurship, Neura passes the torch forward to{' '}
              <strong className="text-white font-semibold">ARU — the face of ARUENGO</strong>.
            </p>
            <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
              Backed by the official <strong className="text-amber-200">Orize’n Global</strong> emblem
              (&ldquo;We Create Opportunity&rdquo;), ARUENGO helps creators, entrepreneurs, and businesses
              bring bold ideas to life across branding, marketing, technology, and global opportunity.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {onOpenAruengoTv && (
                <button
                  type="button"
                  onClick={onOpenAruengoTv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#071D49] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  Watch on BezzlePulse TV
                </button>
              )}
              {onOpenViralHub && (
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-400/20 hover:bg-sky-400/35 text-sky-100 border border-sky-300/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-300" />
                  Open Viral Hub
                </button>
              )}
              {onOpenOrizonPage && (
                <button
                  type="button"
                  onClick={onOpenOrizonPage}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-300" />
                  Orize’n Global Hub
                </button>
              )}
              <a
                href={ARUENGO_REVEAL_VIDEO_SRC}
                download="ARUENGO-The-Neura-Legacy-Orizen-Global.mp4"
                onClick={() =>
                  onToast?.('Downloading ARU / ARUENGO Reveal Video (MP4)...')
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Save Film MP4
              </a>
              {onTriggerGlobalBlast && (
                <button
                  type="button"
                  onClick={onTriggerGlobalBlast}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-100 border border-emerald-400/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  Blow Up ARU Worldwide
                </button>
              )}
            </div>
          </article>
        </section>

        {/* Page 07 Feature: Mutabaruka & Grandson Young Muta — Generational Musical Journey */}
        <section
          id="mutabaruka-young-muta-magazine"
          aria-labelledby="mutabaruka-mag-heading"
          className="border-t border-amber-400/25 pt-9 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-7 lg:gap-9 items-center"
        >
          <figure className="space-y-3 mx-auto w-full max-w-[340px]">
            <div className="rounded-2xl overflow-hidden border border-amber-400/40 bg-[#0D0904] shadow-[0_24px_64px_-22px_rgba(245,158,11,0.45)]">
              <div className="aspect-video bg-black overflow-hidden">
                <img
                  src="https://i.ytimg.com/vi/Pn-f8PgLVjU/hqdefault.jpg"
                  alt="Mutabaruka — Dis Poem iconic dub poetry performance"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 border-t border-amber-400/20 bg-black/60">
                <div className="p-2.5 border-r border-white/10">
                  <p className="text-[10px] font-mono uppercase text-amber-300">Elder Sovereign</p>
                  <p className="text-xs font-bold text-white truncate">Mutabaruka (1952–)</p>
                </div>
                <div className="p-2.5">
                  <p className="text-[10px] font-mono uppercase text-emerald-300">Grandson Rising</p>
                  <p className="text-xs font-bold text-white truncate">Young Muta · Omnipresent</p>
                </div>
              </div>
            </div>
            <figcaption className="flex items-center justify-between text-[11px] text-amber-200/80 font-mono tabular-nums px-1">
              <span>PAGE 07 · ROOTS LINEAGE</span>
              <span>RAE TOWN → ST. ANDREW</span>
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="text-xs tracking-[0.18em] uppercase text-amber-300/95 font-medium">
              09. Generational Musical Journey · Mutabaruka &amp; Grandson Young Muta
            </div>
            <h3
              id="mutabaruka-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              From “Dis Poem” &amp; IRIE FM’s Cutting Edge to Young Muta’s “Omnipresent”
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              Born <strong className="text-white font-semibold">Allan Hope</strong> in Rae Town,
              Kingston, dub poetry icon <strong className="text-amber-200 font-semibold">Mutabaruka</strong>{' '}
              transformed spoken-word truth atop heavy roots riddims on <em>Check It!</em> (1983),{' '}
              <em>&ldquo;Every Time A Ear De Sound&rdquo;</em>, <em>&ldquo;Dis Poem&rdquo;</em>,
              and IRIE FM’s long-running broadcast <strong className="text-white">The Cutting Edge</strong>.
            </p>
            <p className="text-[15px] sm:text-base text-teal-50/82 leading-[1.8]">
              Today, his grandson <strong className="text-white font-semibold">Young Muta (Yungg Muta / Tafari Campbell)</strong>{' '}
              — who traded St. Andrew football pitches with Cavalier FC and Real Mona for the conscious mic —
              carries that prophetic lineage worldwide with{' '}
              <strong className="text-emerald-200">&ldquo;Omnipresent&rdquo;</strong> on OG Radio,{' '}
              <strong className="text-white">&ldquo;Thank You Jah&rdquo;</strong>,{' '}
              <strong className="text-white">&ldquo;Feelings&rdquo;</strong> (Reggaeville), and{' '}
              <strong className="text-white">&ldquo;H.I.M&rdquo;</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {onOpenMutabarukaTv && (
                <button
                  type="button"
                  onClick={onOpenMutabarukaTv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#1A0D02] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  Watch on BezzlePulse TV
                </button>
              )}
              {onOpenMutabarukaArtist && (
                <button
                  type="button"
                  onClick={onOpenMutabarukaArtist}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-amber-300" />
                  Mutabaruka Hub
                </button>
              )}
              {onOpenYoungMutaArtist && (
                <button
                  type="button"
                  onClick={onOpenYoungMutaArtist}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-400/20 hover:bg-emerald-400/35 text-emerald-100 border border-emerald-400/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Radio className="w-3.5 h-3.5 text-emerald-300" />
                  Young Muta Hub
                </button>
              )}
              {onTriggerGlobalBlast && (
                <button
                  type="button"
                  onClick={onTriggerGlobalBlast}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400/20 hover:bg-amber-400/35 text-amber-100 border border-amber-300/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  Blow Up Lineage
                </button>
              )}
            </div>
          </article>
        </section>

        {/* Page 08 Feature: PM Andrew Holness · Hon. Olivia "Babsy" Grange · Capt. Ibrahim Traore */}
        <section
          id="leadership-africa-jamaica-magazine"
          aria-labelledby="leadership-mag-heading"
          className="border-t border-emerald-400/25 pt-9 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-7 lg:gap-9 items-center"
        >
          <figure className="space-y-3 mx-auto w-full max-w-[340px]">
            <div className="rounded-2xl overflow-hidden border border-emerald-400/40 bg-[#051610] shadow-[0_24px_64px_-22px_rgba(16,185,129,0.45)]">
              <div className="aspect-video bg-black overflow-hidden">
                <img
                  src="https://i.ytimg.com/vi/ihEd_AaK4VA/hqdefault.jpg"
                  alt="Captain Ibrahim Traoré, Prime Minister Andrew Holness & Minister Olivia Babsy Grange — Jamaica and Pan-African Leadership"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3 py-2.5 border-t border-white/10 bg-black/60 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-emerald-300 font-semibold">Kingston, Jamaica</span>
                <span aria-hidden="true" className="text-white/30">×</span>
                <span className="text-amber-300 font-semibold">Ouagadougou, Burkina Faso</span>
              </div>
            </div>
            <figcaption className="flex items-center justify-between text-[11px] text-emerald-200/80 font-mono tabular-nums px-1">
              <span>PAGE 08 · WORLD SUMMIT</span>
              <span>CARIBBEAN × AFRICA</span>
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="flex flex-wrap items-center gap-2.5">
              <OrizenGlobalLogo size="xs" jointLabel="World Wire" />
              <div className="text-xs tracking-[0.18em] uppercase text-emerald-300/95 font-medium">
                10. Governance, Culture &amp; Sovereignty · Jamaica × Burkina Faso
              </div>
            </div>
            <h3
              id="leadership-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              PM Andrew Holness, Hon. Olivia &ldquo;Babsy&rdquo; Grange &amp; Capt. Ibrahim Traoré
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              Across the Caribbean and Africa, three influential voices define headlines across BezzlePulse:
              Jamaica’s Prime Minister <strong className="text-white font-semibold">Dr. Andrew Holness</strong>{' '}
              driving national infrastructure, modernization, and UN diplomacy; Culture &amp; Sport Minister{' '}
              <strong className="text-amber-200 font-semibold">Hon. Olivia &ldquo;Babsy&rdquo; Grange</strong>{' '}
              guarding Reggae heritage, Sumfest, and world-beating athletes; and Burkina Faso’s{' '}
              <strong className="text-emerald-200 font-semibold">Captain Ibrahim Traoré</strong> championing
              agricultural food sovereignty, youth science, and Pan-African self-reliance.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {onOpenLeaderTv && (
                <button
                  type="button"
                  onClick={() => onOpenLeaderTv('tv-yt-ibrahim-traore-africa')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-400 hover:bg-emerald-300 text-[#051C14] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  Watch on BezzlePulse TV
                </button>
              )}
              {onOpenNewsHub && (
                <button
                  type="button"
                  onClick={onOpenNewsHub}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-300" />
                  Open News Dossier
                </button>
              )}
              {onTriggerGlobalBlast && (
                <button
                  type="button"
                  onClick={onTriggerGlobalBlast}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400/20 hover:bg-amber-400/35 text-amber-100 border border-amber-300/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  Blow Up Leaders
                </button>
              )}
            </div>
          </article>
        </section>

        {/* Page 09 Feature: Smart Tracker V8 — Official Partner & Sponsor Spotlight */}
        <section
          id="smart-tracker-v8-magazine"
          aria-labelledby="smart-tracker-v8-mag-heading"
          className="border-t border-amber-400/25 pt-9 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-7 lg:gap-9 items-center"
        >
          <figure className="space-y-3 mx-auto w-full max-w-[340px]">
            <div className="rounded-2xl overflow-hidden border border-amber-400/40 bg-[#051610] shadow-[0_24px_64px_-22px_rgba(245,158,11,0.45)]">
              <div className="aspect-video bg-black overflow-hidden">
                <img
                  src="https://assets.benable.com/rec_object_photos/86771846/full_size/713f779f053c4e125353.jpeg"
                  alt="Smart Tracker V8 App — Official BezzlePulse Sponsor"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3 py-2.5 border-t border-white/10 bg-black/60 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-amber-300 font-mono font-semibold">ST-PLGRPB-JOX2</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-emerald-300 font-semibold">@NerdRus Benable</span>
              </div>
            </div>
            <figcaption className="flex items-center justify-between text-[11px] text-amber-200/80 font-mono tabular-nums px-1">
              <span>PAGE 09 · OFFICIAL SPONSOR</span>
              <span>SMARTTRACKERV8.COM</span>
            </figcaption>
          </figure>

          <article className="space-y-4 max-w-[68ch]">
            <div className="flex flex-wrap items-center gap-2.5">
              <OrizenGlobalLogo size="xs" jointLabel="Official Partner" />
              <div className="text-xs tracking-[0.18em] uppercase text-amber-300/95 font-medium">
                11. Technology, Market Signals &amp; Fleet Protection
              </div>
            </div>
            <h3
              id="smart-tracker-v8-mag-heading"
              className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Smart Tracker V8 · Signals, Funding &amp; Real-Time Tracking
            </h3>
            <p className="text-[15px] sm:text-base text-teal-50/88 leading-[1.8]">
              Spotlighting <strong className="text-white font-semibold">Smart Tracker V8</strong> (
              <span className="font-mono text-amber-200">smarttrackerv8.com</span>) — featured on Joel
              Oakley’s <strong className="text-emerald-200 font-semibold">@NerdRus Benable</strong> partner
              roster. Built for live market tracking, trading signals, funding pathways, passive partner
              income, and mobile fleet security across Jamaica and the Diaspora.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href="https://smarttrackerv8.com/?tab=partners&ref=ST-PLGRPB-JOX2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#051C14] transition-colors whitespace-nowrap"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                Open Smart Tracker V8
              </a>
              <a
                href="#smart-tracker-v8-billboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap"
              >
                Open Partner Codes Vault
              </a>
              {onTriggerGlobalBlast && (
                <button
                  type="button"
                  onClick={onTriggerGlobalBlast}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-100 border border-emerald-300/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-emerald-300" />
                  Blow Up Smart Tracker V8
                </button>
              )}
            </div>
          </article>
        </section>

        {/* Interactive Trivia Band */}
        <section
          aria-labelledby="pulse-trivia-heading"
          className="border-t border-amber-300/20 pt-9 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs tracking-[0.18em] uppercase text-amber-300 font-medium">
                12. Interactive Issue 01 Trivia
              </div>
              <h3
                id="pulse-trivia-heading"
                className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                Yuh a Pulse? If yuh na Pulse, yuh nuh hot.
              </h3>
              <p className="text-sm text-teal-100/80">
                Seven quick checks celebrating General King James, ClarksDon 1 Don, Kingston
                nights, and Issue 01.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-teal-100/85 font-mono tabular-nums shrink-0">
              <span>
                Score <strong className="text-amber-300">{score}/{totalQuestions}</strong>
              </span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <span>
                Streak <strong className="text-emerald-300">{streak}</strong>
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-gradient-to-r from-teal-400 via-amber-300 to-amber-500 transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!isQuizComplete ? (
            <div className="bg-[#051C19]/85 border border-white/12 rounded-2xl p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3 text-xs text-teal-200/75 font-mono tabular-nums">
                <span>
                  Question {currentQuestionIdx + 1} of {totalQuestions}
                </span>
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center gap-1.5 text-teal-200/75 hover:text-white transition-colors font-sans cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restart
                </button>
              </div>

              <h4 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                {currentQuestion.question}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;

                  let stateClass =
                    'bg-white/[0.04] hover:bg-white/[0.09] border-white/15 text-white/95';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      stateClass =
                        'bg-emerald-500/20 border-emerald-400/70 text-emerald-50';
                    } else if (isPicked) {
                      stateClass = 'bg-rose-500/20 border-rose-400/70 text-rose-50';
                    } else {
                      stateClass = 'bg-white/[0.02] border-white/8 text-white/45';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`min-h-[48px] w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${stateClass} ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      )}
                      {isAnswered && isPicked && !isCorrectOpt && (
                        <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10">
                  <p
                    className={`text-sm font-medium ${
                      isCurrentCorrect ? 'text-emerald-200' : 'text-amber-200'
                    }`}
                  >
                    {isCurrentCorrect
                      ? currentQuestion.hypeCorrect
                      : currentQuestion.hypeWrong}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#071B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {currentQuestionIdx + 1 >= totalQuestions
                      ? 'See My Result'
                      : 'Next Question'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#051C19]/90 border border-amber-300/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex items-center gap-2 text-amber-300 text-xs uppercase tracking-[0.18em] font-medium">
                  {score >= 6 ? (
                    <Flame className="w-4 h-4" />
                  ) : (
                    <Award className="w-4 h-4" />
                  )}
                  <span>Final Pulse Check</span>
                </div>
                <h4
                  className="text-2xl sm:text-3xl font-semibold text-white"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  {tier.title}
                </h4>
                <p className="text-sm sm:text-base text-teal-100/85 leading-relaxed">
                  {tier.verdict}
                </p>
                <p className="text-xs font-mono tabular-nums text-amber-200/90 pt-1">
                  Score: {score} / {totalQuestions} · Best Streak: {bestStreak}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-[#071B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Play Again
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Footer Share Bar & Related Navigation */}
        <footer className="border-t border-white/10 pt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {onOpenFashion && (
              <button
                type="button"
                onClick={onOpenFashion}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shirt className="w-3.5 h-3.5 text-amber-300" />
                Open Fashion Hub
              </button>
            )}
            {onJumpToOgRadio && (
              <button
                type="button"
                onClick={onJumpToOgRadio}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Radio className="w-3.5 h-3.5 text-teal-300" />
                Play OG Radio
              </button>
            )}
            <a
              href={MAGAZINE_COVER_SRC}
              download={MAGAZINE_DOWNLOAD_NAME}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-transparent hover:bg-white/10 text-amber-200 border border-amber-300/30 transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Download Issue 01
            </a>
          </div>

          <UniversalShareBar
            title={shareTitle}
            text={shareText}
            imageUrl={`https://bezzlepulse.tech${MAGAZINE_COVER_SRC}`}
            targetId="bezzlepulse-magazine-issue-01"
            variant="dark"
            label="Share Issue 01"
            showPulseLogoBtn
            onToast={onToast}
          />
        </footer>
      </div>

      {/* Full-Resolution Cover & Spread Lightbox */}
      {lightboxMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxMedia.title}
          className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          onClick={() => setLightboxMedia(null)}
        >
          <div
            className="relative max-h-[94vh] max-w-[94vw] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-4 text-xs text-amber-200">
              <span className="font-mono tabular-nums tracking-wider uppercase truncate">
                {lightboxMedia.title}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={lightboxMedia.src}
                  download={lightboxMedia.downloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-[#071B18] font-semibold hover:bg-amber-300 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxMedia(null)}
                  aria-label="Close magazine preview"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <img
              src={lightboxMedia.src}
              alt={lightboxMedia.alt}
              referrerPolicy="no-referrer"
              className="max-h-[84vh] w-auto object-contain rounded-xl border border-amber-300/35 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
