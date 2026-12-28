import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Facebook,
  Flame,
  Instagram,
  Play,
  RefreshCw,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { CelebrationFireworks } from './CelebrationFireworks';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface DanceCrewsHubProps {
  onToast?: (msg: string) => void;
}

interface DanceVideo {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel?: string;
  viewsLabel?: string;
  posterUrl: string;
}

interface DanceCrewProfile {
  id: string;
  name: string;
  movementLabel: string;
  badge: string;
  imageUrl: string;
  imageAlt: string;
  bio: string;
  signatureMembers: string[];
  query: string;
  youtubeUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  seedVideos: DanceVideo[];
}

const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const SKANKAZ_DIRECTORY: Array<{
  name: string;
  origin: string;
  highlight: string;
  videoId: string;
  videoTitle: string;
  channelName: string;
  instagramUrl: string;
  facebookUrl: string;
}> = [
  {
    name: 'Skully · Donn Skankaz Workshop Tour',
    origin: 'Jamaica → Granada, Spain (Dec 19) & Europe 🌍',
    highlight: 'DANCEHALL IS NOW · @skully_donnskankaz · Touring Europe & Worldwide',
    videoId: 'CNJpsgRn4Tc',
    videoTitle: 'Chin Overload Skankaz (Jamaica) ft. White Lions',
    channelName: 'WLIONS TV',
    instagramUrl: 'https://www.instagram.com/skully_donnskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Skull%20Donn%20Skankaz',
  },
  {
    name: 'Zidan Xqlusiv · Xqlusiv Dance Crew',
    origin: 'St. Thomas, Jamaica · Worldwide 🌍',
    highlight: '"The Type of Vibes We Need for 2027" · Sedon Coke · Reggae Falls & OverJam Tours',
    videoId: 'EXmlgcpc1L0',
    videoTitle: 'Xqlusiv Dancers — Top Jamaican Dancehall Group (Zidan Xqlusiv)',
    channelName: 'Xqlusiv Dance Crew',
    instagramUrl: 'https://www.instagram.com/explore/tags/zidanxqlusiv/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Zidan%20Xqlusiv%20Dancer',
  },
  {
    name: 'Clinical Team',
    origin: 'Jamaica · Official Crew',
    highlight: 'Collabs with Vybz Kartel, Jah Vinci, Masicka & Stefflon Don',
    videoId: 'uz9dCPWjWMg',
    videoTitle: 'Jah Vinci — Basic (Clinical · Xqlusiv · Donn)',
    channelName: 'Clinical_Team_ Newpage',
    instagramUrl: 'https://www.instagram.com/explore/tags/clinicalteam/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Clinical%20Team%20Dancers%20Jamaica',
  },
  {
    name: 'Jah Vinci — "Basic" (Original Official Video)',
    origin: 'Official VEVO · Notnice Records',
    highlight: 'The original official music video behind Clinical · Xqlusiv · Donn',
    videoId: 'sLkObB7DxlE',
    videoTitle: 'Jah Vinci — Basic (Official Music Video)',
    channelName: 'JahVinciOfficialVEVO',
    instagramUrl: 'https://www.instagram.com/jahvinciofficial/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Jah%20Vinci%20Basic',
  },
  {
    name: 'Ghetto Legacy',
    origin: 'St. Thomas / Kingston',
    highlight: 'Cool & Deadly · Iron Bird · Bucky Bounce · Rudey Legacy',
    videoId: 'JjRv1ssbTRE',
    videoTitle: 'Ghetto Legacy Live @ DanceJa Awards',
    channelName: "Bubblin' Crew",
    instagramUrl: 'https://www.instagram.com/explore/tags/ghettolegacy/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Ghetto%20Legacy%20Dancers%20Jamaica',
  },
  {
    name: 'Overload Skankaz',
    origin: 'Spanish Town, St. Catherine',
    highlight: 'Oshane, Prince, Chin & Teroy · #Forever · Puss Jook',
    videoId: 'rtbZxAzUTBo',
    videoTitle: 'Overload Skankaz — Puss Jook',
    channelName: '4xChrisVisuals',
    instagramUrl: 'https://www.instagram.com/explore/tags/overloadskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Overload%20Skankaz%20Jamaica',
  },
  {
    name: 'Cleanstep Skankaz',
    origin: 'Portmore, St. Catherine',
    highlight: 'Wull 1 · Share Di Flow · TVJ Intense · Chronic Law collab',
    videoId: '9PH3FE3_Ih0',
    videoTitle: 'Clean Step Skankaz (TVJ Intense)',
    channelName: 'Television Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/cleanstepskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Cleanstep%20Skankaz%20Jamaica',
  },
  {
    name: 'Smashing Skankaz',
    origin: 'Jamaica · Street Link-Up',
    highlight: 'Londy Smashing Skankaz · Xqlusiv link-up · Vybz Kartel',
    videoId: 'c0inF6li4GU',
    videoTitle: 'Londy Smashing Skankaz ft. Vybz Kartel — Mad Dawg Settings',
    channelName: 'Oshane Gilzene',
    instagramUrl: 'https://www.instagram.com/explore/tags/smashingskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Smashing%20Skankaz%20Jamaica',
  },
  {
    name: 'Venom Skankaz',
    origin: 'Jamaica · Official Video Crew',
    highlight: 'Mavado "Movie Star" · Kris Rock · Xklusiv Dancers link-up',
    videoId: 'WA0_9mJquEw',
    videoTitle: 'Mavado — Movie Star ft. Venom Skankaz & Drastik Starz',
    channelName: 'Choviz Kloset',
    instagramUrl: 'https://www.instagram.com/explore/tags/venomskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Venom%20Skankaz%20Jamaica',
  },
  {
    name: 'Nuh Laugh Skankaz',
    origin: 'Downtown Kingston',
    highlight: 'Downtown link-ups with Corn Bread & Impact Unit',
    videoId: '2gpgLvjEP8A',
    videoTitle: 'Nuh Laugh Skankaz & Corn Bread & Impact Unit — Downtown Kingston',
    channelName: 'JAtoJA',
    instagramUrl: 'https://www.instagram.com/explore/tags/nuhlaughskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Nuh%20Laugh%20Skankaz%20Jamaica',
  },
  {
    name: 'Fresh King Skankaz',
    origin: 'Jamaica · New School',
    highlight: 'Creator of "Hot Earth" & viral dancehall step routines',
    videoId: 'ZdvO3jnSE9Y',
    videoTitle: 'Fresh King Skankaz — Hot Earth',
    channelName: 'dark soilder dancer',
    instagramUrl: 'https://www.instagram.com/explore/tags/freshkingskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Fresh%20King%20Skankaz',
  },
  {
    name: 'Global Skankaz',
    origin: 'Jamaica · International',
    highlight: 'Freestyles to I-Octane & global dancehall workshops',
    videoId: 'lPRnn1AT9Tk',
    videoTitle: 'Global Skankaz Freestyle — I-Octane Happy Time',
    channelName: 'Global Skankaz',
    instagramUrl: 'https://www.instagram.com/explore/tags/globalskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Global%20Skankaz',
  },
  {
    name: 'Colo Colo (Mr. RumRam)',
    origin: 'Kingston Street Sessions · Legend',
    highlight: 'Bogle-era street legend · RumRam · Fiesta & Party Sessions',
    videoId: 'S_dN48MbRc0',
    videoTitle: 'Colo Colo still have it enuh | Bogle & Dancehall Party Jamaica',
    channelName: 'Dancehall Ketch Up',
    instagramUrl: 'https://www.instagram.com/explore/tags/colocolodancer/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Colo%20Colo%20dancehall%20Jamaica',
  },
  {
    name: 'Rifical Team (Riffical Team)',
    origin: 'Kingston HQ · Global Workshops',
    highlight: '"So Rifical" & "Killing Machine Step" street choreography',
    videoId: 'hdVHQRhKWvo',
    videoTitle: 'RIFICAL TEAM — "So Rifical" Official Video',
    channelName: 'DanceJaSkool',
    instagramUrl: 'https://www.instagram.com/explore/tags/rificalteam/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Rifical%20Team%20Dancehall%20Jamaica',
  },
  {
    name: 'DFT Skankers & Lethal Skanka',
    origin: 'Kingston · Uptown Mondays',
    highlight: 'Uptown Mondays regular crew & Clinical Team choreo collabs',
    videoId: 'BZFpdOwVYy4',
    videoTitle: 'Clinical Team ft. Stefflon Don — Cigarette (Toolsie Lethal Skanka)',
    channelName: 'TOOLSIE LETHAL SKANKA',
    instagramUrl: 'https://www.instagram.com/explore/tags/dftskankers/',
    facebookUrl: 'https://www.facebook.com/search/top?q=DFT%20Skankers%20Jamaica',
  },
];

const DANCE_CREWS: DanceCrewProfile[] = [
  {
    id: 'skankaz-movement',
    name: 'Skully · Donn Skankaz Workshop Tour & Movement',
    movementLabel: 'Granada, Spain (Dec 19) · Europe & World Tour 🌍',
    badge: 'Dancehall Is Now',
    imageUrl: ytThumb('DomeRQetANw'),
    imageAlt: 'Skully Donn Skankaz performing authentic Jamaican dancehall moves',
    bio: 'Led by @skully_donnskankaz on the Donn Skankaz Workshop Tour (Granada, Spain Dec 19 · Touring Europe & Worldwide) alongside Overload Skankaz (Spanish Town), Cleanstep Skankaz (Portmore), Smashing Skankaz, Venom Skankaz, Nuh Laugh Skankaz, Fresh King Skankaz, and Global Skankaz.',
    signatureMembers: ['@skully_donnskankaz', 'Donn Skankaz Tour', 'Overload Skankaz', 'Cleanstep Skankaz', 'Smashing Skankaz', 'Venom Skankaz'],
    query: 'Skull Donn Overload Cleanstep Skankaz Jamaica dancehall',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Skull+Donn+Overload+Cleanstep+Skankaz+Jamaica',
    instagramUrl: 'https://www.instagram.com/skully_donnskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Skull%20Donn%20Skankaz',
    seedVideos: [
      {
        videoId: 'DomeRQetANw',
        title: 'Overload Skankaz — #Forever (Official Dance Move)',
        channelName: 'OVERLOAD SKANKAZ',
        posterUrl: ytThumb('DomeRQetANw'),
      },
      {
        videoId: 'CNJpsgRn4Tc',
        title: 'Chin Overload Skankaz (Jamaica) ft. White Lions',
        channelName: 'WLIONS TV',
        posterUrl: ytThumb('CNJpsgRn4Tc'),
      },
      {
        videoId: 'Z2i2EeWpcsI',
        title: 'Dancehall Moves by Overload Skankaz (Smooth Vibes)',
        channelName: 'BronxDS',
        posterUrl: ytThumb('Z2i2EeWpcsI'),
      },
      {
        videoId: 'wpPzPGexLJY',
        title: 'Oshane Overload Skankaz | Jamaican Dancehall Moves',
        channelName: 'Dancehall Ketch Up',
        posterUrl: ytThumb('wpPzPGexLJY'),
      },
      {
        videoId: 'o0aKecvU1zA',
        title: 'Prince Overload Skankaz Choreography',
        channelName: 'Ja Legends dance',
        posterUrl: ytThumb('o0aKecvU1zA'),
      },
      {
        videoId: 'OEjLvDCT6d4',
        title: 'Cleanstep Skankaz — New Dancehall Hot Move "Wull 1"',
        channelName: 'Cleanstep Skankaz',
        posterUrl: ytThumb('OEjLvDCT6d4'),
      },
    ],
  },
  {
    id: 'xqlusiv-dancers',
    name: 'Xclusiv Skankaz (Xqlusiv Dancers)',
    movementLabel: 'Xclusiv / Xqlusiv Dance Crew · Jamaica',
    badge: 'Xclusiv Skankaz',
    imageUrl: ytThumb('EXmlgcpc1L0'),
    imageAlt: 'Xqlusiv Dancers official Jamaican dancehall group performance',
    bio: 'One of Jamaica’s top dance crews — Xclusiv Skankaz (Xqlusiv Dancers) — famous for their Dancehall Movements series, link-ups with Smashing Skankaz, Venom Skankaz & Clinical Team, and Elephant Man’s "Skankers".',
    signatureMembers: ['Xclusiv Skankaz', 'Xqlusiv Dance Crew', 'Smashing Skankaz Link-Up', 'Venom Skankaz'],
    query: 'Xqlusiv Xclusiv Skankaz Dancers Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Xqlusiv+Dancers+Skankaz+Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/xclusivskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Xclusiv%20Skankaz%20Xqlusiv%20Dancers',
    seedVideos: [
      {
        videoId: 'EXmlgcpc1L0',
        title: 'Xqlusiv Dancers — Top Jamaican Dancehall Group',
        channelName: 'Xqlusiv Dance Crew',
        posterUrl: ytThumb('EXmlgcpc1L0'),
      },
      {
        videoId: 'sLkObB7DxlE',
        title: 'Jah Vinci — Basic (Original Official Music Video)',
        channelName: 'JahVinciOfficialVEVO',
        posterUrl: ytThumb('sLkObB7DxlE'),
      },
      {
        videoId: 'PYQrJY2UJFA',
        title: 'Vybz Kartel (Scorched Earth) — Top Jamaican Dancers',
        channelName: 'Xqlusiv Dance Crew',
        posterUrl: ytThumb('PYQrJY2UJFA'),
      },
      {
        videoId: 'oLmN67yUhxM',
        title: 'Ceejay Xqlusiv — We A Run E Grung (Remix) Dance Class',
        channelName: 'Sir5 Productions',
        posterUrl: ytThumb('oLmN67yUhxM'),
      },
      {
        videoId: 'lOhl6KrxldM',
        title: 'Xqlusiv Dancers / Smashing Skankazz Link Up',
        channelName: 'Xqlusiv Dance Crew',
        posterUrl: ytThumb('lOhl6KrxldM'),
      },
      {
        videoId: 'i_MXf4uJiQ8',
        title: 'Xklusiv Dancers ft. Venom Skankaz — New Dance Moves',
        channelName: 'Xqlusiv Dance Crew',
        posterUrl: ytThumb('i_MXf4uJiQ8'),
      },
      {
        videoId: 'l8ZURCUarrI',
        title: 'Xqlusiv Dancers — Dancehall Movements Rebirth',
        channelName: 'Xqlusiv Dance Crew',
        posterUrl: ytThumb('l8ZURCUarrI'),
      },
      {
        videoId: 'BzIa18Cqyhk',
        title: 'Elephant Man — Skankers (Official Teaser)',
        channelName: 'elephantmanVEVO',
        posterUrl: ytThumb('BzIa18Cqyhk'),
      },
      {
        videoId: 'ZbzC296W1Ao',
        title: 'Elephant Man — Skankers (Official Dance Video)',
        channelName: 'chuby dice',
        posterUrl: ytThumb('ZbzC296W1Ao'),
      },
    ],
  },
  {
    id: 'clinical-team',
    name: 'Clinical Team (Conical Team)',
    movementLabel: 'Clinical Team · Tevin Clinical & Lethal Skanka',
    badge: 'Clinical Team',
    imageUrl: ytThumb('uz9dCPWjWMg'),
    imageAlt: 'Clinical Team alongside Xqlusiv and Donn dancing to Jah Vinci Basic',
    bio: 'Jamaican dance crew Clinical Team (often searched as Conical Team, featuring Tevin Clinical and Toolsie Lethal Skanka) linking directly with Xclusiv Skankaz, Donn, Vybz Kartel, Jah Vinci, Masicka, and Stefflon Don across official dancehall routines.',
    signatureMembers: ['Clinical Team (Conical Team)', 'Tevin Clinical', 'Toolsie Lethal Skanka', 'Xclusiv & Donn Collabs'],
    query: 'Clinical Team dancers dancehall Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Clinical+Team+dancers+Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/clinicalteam/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Clinical%20Team%20Dancers%20Jamaica',
    seedVideos: [
      {
        videoId: 'uz9dCPWjWMg',
        title: 'Jah Vinci — Basic (Clinical · Xqlusiv · Donn)',
        channelName: 'Clinical_Team_ Newpage',
        posterUrl: ytThumb('uz9dCPWjWMg'),
      },
      {
        videoId: 'sLkObB7DxlE',
        title: 'Jah Vinci — Basic (Original Official Music Video)',
        channelName: 'JahVinciOfficialVEVO',
        posterUrl: ytThumb('sLkObB7DxlE'),
      },
      {
        videoId: '3A4hkIDdL_s',
        title: 'Jah Vinci — Basic (Official Audio)',
        channelName: 'JahVinciOfficialVEVO',
        posterUrl: ytThumb('3A4hkIDdL_s'),
      },
      {
        videoId: 'BZFpdOwVYy4',
        title: 'Clinical Team ft. Stefflon Don — Cigarette Choreography',
        channelName: 'TOOLSIE LETHAL SKANKA',
        posterUrl: ytThumb('BZFpdOwVYy4'),
      },
      {
        videoId: 'JNRurViRUYI',
        title: 'Masicka — Knock It (Tevin Clinical Team)',
        channelName: 'Tevin Clinical Team',
        posterUrl: ytThumb('JNRurViRUYI'),
      },
      {
        videoId: 'mGJSz9kcCVQ',
        title: 'Vybz Kartel — Clinical Team Page',
        channelName: 'Clinical_Team_ Newpage',
        posterUrl: ytThumb('mGJSz9kcCVQ'),
      },
    ],
  },
  {
    id: 'ghetto-legacy',
    name: 'Ghetto Legacy Dancers',
    movementLabel: 'Rudey Legacy & GhettoLegacyDancers1',
    badge: 'Foundational Crew',
    imageUrl: ytThumb('JjRv1ssbTRE'),
    imageAlt: 'Ghetto Legacy Dancers performing live at DanceJa Awards in Jamaica',
    bio: 'Foundational Jamaican dancehall collective behind timeless moves including "Cool & Deadly", "Iron Bird", "Bucky Bounce", "Calm & Easy", and "Dream". Spotlighted at DanceJa Awards, St. Thomas JCDC, and international workshops.',
    signatureMembers: ['Rudey Legacy', 'Legacy / Dream', 'GhettoLegacyDancers1', 'St. Thomas JCDC Finalists'],
    query: 'Ghetto Legacy dancers Jamaica dancehall',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Ghetto+Legacy+dancers+Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/ghettolegacy/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Ghetto%20Legacy%20Dancers%20Jamaica',
    seedVideos: [
      {
        videoId: 'JjRv1ssbTRE',
        title: 'Ghetto Legacy Live @ DanceJa Awards',
        channelName: "Bubblin' Crew",
        posterUrl: ytThumb('JjRv1ssbTRE'),
      },
      {
        videoId: 'jpkc0oYi-I0',
        title: 'Rudey Legacy — Authentic Dancehall Freestyle',
        channelName: 'danceja',
        posterUrl: ytThumb('jpkc0oYi-I0'),
      },
      {
        videoId: 'uBZsMVWkKt0',
        title: 'Ghetto Legacy — Legacy All Out (HD)',
        channelName: 'Legacy Ent',
        posterUrl: ytThumb('uBZsMVWkKt0'),
      },
      {
        videoId: 'LkrrEPTgb6E',
        title: 'Ghetto Legacy — "Cool & Deadly" Routine',
        channelName: 'GhettoLegacyDancers1',
        posterUrl: ytThumb('LkrrEPTgb6E'),
      },
      {
        videoId: 's3BPHAdaAYY',
        title: 'Dream — Ghetto Legacy New Move',
        channelName: 'GhettoLegacyDancers1',
        posterUrl: ytThumb('s3BPHAdaAYY'),
      },
      {
        videoId: '8Jo_w2OgJCQ',
        title: 'Ghetto Legacy Live @ St. Thomas JCDC',
        channelName: 'Johnoyc',
        posterUrl: ytThumb('8Jo_w2OgJCQ'),
      },
    ],
  },
  {
    id: 'colo-colo',
    name: 'Colo Colo & Colour Code',
    movementLabel: 'Street Dance Movement · Jamaica',
    badge: 'Trending Legend',
    imageUrl: ytThumb('S_dN48MbRc0'),
    imageAlt: 'Colo Colo dancing live at a Jamaican dancehall party',
    bio: 'Real street dance legend Colo Colo ("Colo Colo still have it enuh") alongside Jamaica’s Colour Code / community dance movement keeping classic Bogle and modern riddim choreography alive in the streets.',
    signatureMembers: ['Colo Colo', 'Colour Code Dancers', 'Kingston Street Sessions'],
    query: 'Colo Colo dancehall dancer Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Colo+Colo+dancehall+Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/colocolodancer/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Colo%20Colo%20dancehall%20Jamaica',
    seedVideos: [
      {
        videoId: 'S_dN48MbRc0',
        title: 'Colo Colo still have it enuh | Bogle & Dancehall Party Jamaica',
        channelName: 'Dancehall Ketch Up',
        posterUrl: ytThumb('S_dN48MbRc0'),
      },
      {
        videoId: 'RAOSWUyMoxw',
        title: 'Legendary ColoColo — RumRam ("Move Around" by KoolKyd)',
        channelName: 'Dancehall Ketch Up',
        posterUrl: ytThumb('RAOSWUyMoxw'),
      },
      {
        videoId: 'QoBu-sC6VEQ',
        title: 'The Legendary Colo Colo at It! (Fiesta Riddim)',
        channelName: 'Dancehall Ketch Up',
        posterUrl: ytThumb('QoBu-sC6VEQ'),
      },
      {
        videoId: 'p10edA3xX3Q',
        title: 'Colo Colo at Work — Dancehall Nice',
        channelName: 'GABBIDON MUSIC',
        posterUrl: ytThumb('p10edA3xX3Q'),
      },
    ],
  },
  {
    id: 'ravers-clavers',
    name: 'Ravers Clavers & Ding Dong',
    movementLabel: 'Global Dancehall Crew',
    badge: 'Heavyweight Crew',
    imageUrl: ytThumb('eAtAuqGJgkU'),
    imageAlt: 'Ding Dong and Ravers Clavers featured live in Jamaica by BBC Radio 1Xtra',
    bio: 'Founded by Ding Dong, Ravers Clavers drives viral steps, global festival stages, and street dances across Jamaica with standout dancers including Desha Ravers, Coote, Bravo, and Wiz.',
    signatureMembers: ['Ding Dong', 'Desha Ravers', 'Coote', 'Bravo', 'Wiz'],
    query: 'Ding Dong Ravers Clavers Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Ding+Dong+Ravers+Clavers',
    instagramUrl: 'https://www.instagram.com/explore/tags/raversclavers/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Ding%20Dong%20Ravers%20Clavers',
    seedVideos: [
      {
        videoId: 'eAtAuqGJgkU',
        title: '1Xtra in Jamaica — Ding Dong & Ravers Clavers',
        channelName: 'BBC Radio 1Xtra',
        posterUrl: ytThumb('eAtAuqGJgkU'),
      },
      {
        videoId: 'GVfrTK2YlF8',
        title: 'Ding Dong Ravers & Ravers Clavers Shutdown Day Rave Thursdays Kingston',
        channelName: 'Aceis Tv',
        posterUrl: ytThumb('GVfrTK2YlF8'),
      },
      {
        videoId: 'z9BHLf5o9qA',
        title: 'Ding Dong Ravers — Watch Dem (Official Music Video)',
        channelName: 'DingDongVEVO',
        posterUrl: ytThumb('z9BHLf5o9qA'),
      },
    ],
  },
  {
    id: 'dft-rebel',
    name: 'DFT Dancers & Rebel',
    movementLabel: 'Dancehall Family Tree Collective',
    badge: 'Street Collective',
    imageUrl: ytThumb('xzNI4jSyQYo'),
    imageAlt: 'DFT dancers and Rebel performing Bogle Rock choreography with Ding Dong',
    bio: 'Dancehall Family Tree (DFT) unites dancers across Kingston’s hottest weekly events including Uptown Mondays, collaborating closely with Ding Dong, Rebel, and rising selectors.',
    signatureMembers: ['DFT Skankers', 'Rebel', 'Dancehall Family Tree'],
    query: 'DFT dancers dancehall Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DFT+dancers+Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/dftdancers/',
    facebookUrl: 'https://www.facebook.com/search/top?q=DFT%20dancers%20Jamaica',
    seedVideos: [
      {
        videoId: 'xzNI4jSyQYo',
        title: 'Ding Dong — Bogle Rock ft. Rebel / DFT Dancers',
        channelName: 'JOEL IMMORTALVEVO',
        posterUrl: ytThumb('xzNI4jSyQYo'),
      },
      {
        videoId: '6geozbuVGU0',
        title: 'Ding Dong, Selector Boom Boom & DFT Skankers at Uptown Mondays',
        channelName: 'Dancehall Space Live Audios and Mixtapes',
        posterUrl: ytThumb('6geozbuVGU0'),
      },
    ],
  },
  {
    id: 'elite-black-eagles',
    name: 'Elite Team & Black Eagles',
    movementLabel: 'Precision & Street Choreography',
    badge: 'Iconic Crews',
    imageUrl: ytThumb('H7tss3LY9Gg'),
    imageAlt: 'Black Eagles featuring Elite Team real dancehall performance',
    bio: 'Two of Jamaica’s most respected dance crews — Elite Team known for razor-sharp synchronized routines, and Black Eagles bringing explosive acrobatic Kingston energy alongside Rifical Team & Bermuda Squad.',
    signatureMembers: ['Elite Team', 'Black Eagles', 'Rifical Team', 'Bermuda Squad'],
    query: 'Elite Team Black Eagles dancehall Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Elite+Team+Black+Eagles+dancehall',
    instagramUrl: 'https://www.instagram.com/explore/tags/eliteteamjamaica/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Elite%20Team%20Black%20Eagles%20Jamaica',
    seedVideos: [
      {
        videoId: 'H7tss3LY9Gg',
        title: 'Dancehall Best Crew / Black Eagles ft. Elite Team',
        channelName: 'BlackEaglesProduction',
        posterUrl: ytThumb('H7tss3LY9Gg'),
      },
      {
        videoId: 'mIPkGbRFWvU',
        title: 'Dancehall Moves by Elite Team',
        channelName: 'Kasia Jukowska',
        posterUrl: ytThumb('mIPkGbRFWvU'),
      },
      {
        videoId: 'wvt0y2qyjU4',
        title: 'Bermuda Squad & Rifical Team',
        channelName: 'Energy Bermuda Squad TV',
        posterUrl: ytThumb('wvt0y2qyjU4'),
      },
      {
        videoId: 'dVO4l_U3fUg',
        title: 'Dancehall Old School Steps by Elite Team',
        channelName: 'taya kzrva',
        posterUrl: ytThumb('dVO4l_U3fUg'),
      },
    ],
  },
  {
    id: 'rifical-team',
    name: 'Rifical Team (Riffical Team)',
    movementLabel: 'Rifical HQ Kingston · Global Workshops',
    badge: 'Iconic Crew',
    imageUrl: ytThumb('hdVHQRhKWvo'),
    imageAlt: 'Rifical Team official dancehall choreography in Kingston, Jamaica',
    bio: 'Trailblazing Jamaican dance crew Rifical Team (Riffical Team), creators of "So Rifical" and "Killing Machine Step", leading sold-out classes at Rifical HQ in Kingston and DanceJA stages worldwide.',
    signatureMembers: ['Rifical Team', 'Rifical HQ Kingston', 'Bermuda Squad Collab'],
    query: 'Rifical Team dancehall Jamaica',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Rifical+Team+dancehall+Jamaica',
    instagramUrl: 'https://www.instagram.com/explore/tags/rificalteam/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Rifical%20Team%20Dancehall%20Jamaica',
    seedVideos: [
      {
        videoId: 'hdVHQRhKWvo',
        title: 'RIFICAL TEAM — "So Rifical" Official Video',
        channelName: 'DanceJaSkool',
        posterUrl: ytThumb('hdVHQRhKWvo'),
      },
      {
        videoId: 'tap4BIuLsl8',
        title: 'Rifical Team Class at Rifical HQ in Kingston, Jamaica',
        channelName: 'U Rachel',
        posterUrl: ytThumb('tap4BIuLsl8'),
      },
      {
        videoId: 'TZcXuoKVHcw',
        title: 'Rifical Team — Killing Machine Step (DanceJA Workshop)',
        channelName: 'danceja',
        posterUrl: ytThumb('TZcXuoKVHcw'),
      },
      {
        videoId: 'wvt0y2qyjU4',
        title: 'Bermuda Squad & Rifical Team',
        channelName: 'Energy Bermuda Squad TV',
        posterUrl: ytThumb('wvt0y2qyjU4'),
      },
    ],
  },
];

export function DanceCrewsHub({ onToast }: DanceCrewsHubProps) {
  const [selectedId, setSelectedId] = useState<string>(DANCE_CREWS[0].id);
  const [videosByCrew, setVideosByCrew] = useState<Record<string, DanceVideo[]>>(() =>
    Object.fromEntries(DANCE_CREWS.map((c) => [c.id, c.seedVideos])),
  );
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [playingVideo, setPlayingVideo] = useState<DanceVideo | null>(null);

  const activeCrew =
    DANCE_CREWS.find((c) => c.id === selectedId) || DANCE_CREWS[0];
  const activeVideos = videosByCrew[activeCrew.id] || activeCrew.seedVideos;

  const refreshCrewClips = async (crew: DanceCrewProfile, notify = false) => {
    setLoadingId(crew.id);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(crew.query)}&mode=dancehall`,
      );
      if (!res.ok) throw new Error('Search unavailable');
      const data = await res.json();
      const fetched: DanceVideo[] = Array.isArray(data?.items)
        ? data.items.slice(0, 6)
        : [];
      if (fetched.length > 0) {
        const seen = new Set(crew.seedVideos.map((v) => v.videoId));
        const merged = [
          ...crew.seedVideos,
          ...fetched.filter((v) => !seen.has(v.videoId)),
        ].slice(0, 6);
        setVideosByCrew((prev) => ({ ...prev, [crew.id]: merged }));
        if (notify) {
          onToast?.(`Loaded ${merged.length} real dance clips for ${crew.name}.`);
        }
      } else if (notify) {
        onToast?.(`Showing verified dance footage for ${crew.name}.`);
      }
    } catch {
      if (notify) {
        onToast?.(`Showing verified dance footage for ${crew.name}.`);
      }
    } finally {
      setLoadingId((curr) => (curr === crew.id ? null : curr));
    }
  };

  useEffect(() => {
    void refreshCrewClips(activeCrew, false);
  }, [activeCrew.id]);

  return (
    <div className="relative">
      <TropicalLeafCorners variant="dark" size="md" edges />
      <section
        id="dance-crews-hub"
        aria-label="Trending Jamaican Dance Crews and Street Movement"
        className="panel-watermark modern-shell relative overflow-hidden bg-gradient-to-br from-[#070B0B] via-[#0B1211] to-[#061210] text-white p-5 sm:p-8 space-y-6"
      >
      <CelebrationFireworks
        intensity={
          activeCrew.id === 'clinical-team' || activeCrew.id === 'xqlusiv-dancers'
            ? 'party'
            : 'ambient'
        }
        className="absolute inset-0 w-full h-full z-0 opacity-75"
      />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Real Dancers · Skankaz · Official IG, FB &amp; HD Footage
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skully · Skankaz · Colo Colo · Clinical Team · Xclusiv · Ghetto Legacy
          </h2>
          <p className="text-xs sm:text-sm text-amber-100/80 max-w-3xl leading-relaxed">
            Real HD videos, direct Instagram &amp; Facebook links, and the complete directory of <strong className="text-white">Skankaz &amp; Jamaican Dance Crews</strong> — including <strong className="text-white">Skully Donn Skankaz</strong>, <strong className="text-white">Colo Colo</strong>, <strong className="text-white">Clinical Team (Conical Team)</strong>, <strong className="text-white">Xclusiv Skankaz</strong>, <strong className="text-white">Ghetto Legacy</strong>, <strong className="text-white">Rifical Team</strong>, <strong className="text-white">Overload</strong>, <strong className="text-white">Cleanstep</strong>, <strong className="text-white">Smashing</strong>, <strong className="text-white">Venom</strong>, <strong className="text-white">Nuh Laugh</strong> &amp; <strong className="text-white">Fresh King</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshCrewClips(activeCrew, true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loadingId === activeCrew.id ? 'animate-spin' : ''}`}
          />
          Search Fresh Dance Clips
        </button>
      </div>

      {/* Real Crew Cards Grid (All 7 Crews) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DANCE_CREWS.map((crew) => {
          const isSelected = crew.id === selectedId;
          return (
            <button
              key={crew.id}
              type="button"
              onClick={() => setSelectedId(crew.id)}
              className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col bg-white/[0.04] backdrop-blur-md ${
                isSelected
                  ? 'border-amber-400/75 ring-1 ring-amber-400/40 shadow-[0_14px_34px_-12px_rgba(245,158,11,0.35)] -translate-y-0.5'
                  : 'border-white/[0.08] hover:border-white/25'
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <HighResYtImage
                  src={crew.imageUrl}
                  alt={crew.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-black">
                  {crew.badge}
                </span>
                <div className="absolute bottom-2.5 left-3 right-3">
                  <p className="font-display text-sm sm:text-base font-bold text-white leading-tight line-clamp-1">
                    {crew.name}
                  </p>
                  <p className="text-[11px] text-amber-200 truncate">
                    {crew.movementLabel}
                  </p>
                </div>
              </div>
              <div className="p-3 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-white/70 truncate">
                  {crew.seedVideos.length}+ HD clips · IG/FB
                </span>
                <span className="text-amber-300 font-semibold shrink-0">
                  {isSelected ? 'Viewing ●' : 'Watch →'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Crew Bio, Direct IG/FB Links & Real Footage Grid */}
      <div className="relative z-10 rounded-[1.5rem] bg-white/[0.035] ring-1 ring-white/[0.08] backdrop-blur-xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-4">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {activeCrew.movementLabel}
            </p>
            <h3 className="font-display text-2xl font-bold text-white">
              {activeCrew.name}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {activeCrew.bio}
          </p>
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Featured Dancers &amp; Squads
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activeCrew.signatureMembers.map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 text-xs text-white"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Direct Social Links (Instagram, Facebook, YouTube) */}
          <div className="space-y-2 pt-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-200/80">
              Live Photos &amp; Reels on Social Media
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={activeCrew.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-500 hover:brightness-110 text-white text-xs font-bold transition-all"
              >
                <Instagram className="w-3.5 h-3.5" />
                Instagram Photos
              </a>
              <a
                href={activeCrew.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
                Facebook Page
              </a>
              <a
                href={activeCrew.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                YouTube
              </a>
            </div>
            <UniversalShareBar
              title={`${activeCrew.name} — Jamaican Dancehall Movement`}
              url={activeCrew.youtubeUrl}
              text={activeCrew.bio}
              imageUrl={activeCrew.imageUrl}
              targetId={`dance-crew-${activeCrew.id}`}
              variant="compact-dark"
              showPulseLogoBtn
              onToast={onToast}
            />
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Verified Real HD Street Dance Videos
            </p>
            <span className="text-[11px] font-mono-num text-white/60">
              {loadingId === activeCrew.id ? 'Updating...' : `${activeVideos.length} clips`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeVideos.map((vid) => (
              <button
                key={vid.videoId}
                type="button"
                onClick={() => setPlayingVideo(vid)}
                className="group text-left rounded-2xl overflow-hidden bg-white/[0.04] ring-1 ring-white/[0.08] hover:ring-white/25 transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-black overflow-hidden">
                  <HighResYtImage
                    src={vid.posterUrl}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-amber-400 text-black flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 ml-0.5 fill-black" />
                    </span>
                  </span>
                </div>
                <div className="p-3 space-y-1 flex-1">
                  <p className="text-xs font-semibold text-white line-clamp-2 leading-snug group-hover:text-amber-300">
                    {vid.title}
                  </p>
                  <p className="text-[11px] text-white/65 truncate">
                    {vid.channelName}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Complete Official List of Skankaz Crews Directory */}
      <div className="relative z-10 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.07] backdrop-blur-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Complete Movement Directory · {SKANKAZ_DIRECTORY.length} Crews
            </p>
            <h3 className="font-display text-xl font-bold text-white">
              Official List of Jamaican Skankaz &amp; Legacy Crews
            </h3>
          </div>
          <span className="text-[11px] text-amber-200/80">
            Tap Watch, IG or FB on any crew
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {SKANKAZ_DIRECTORY.map((item) => (
            <div
              key={item.name}
              className="rounded-xl bg-white/[0.04] ring-1 ring-white/[0.08] hover:ring-white/22 p-3.5 flex flex-col justify-between gap-3 transition-all"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-white leading-snug">
                  {item.name}
                </p>
                <p className="text-[11px] font-semibold text-amber-300">
                  {item.origin}
                </p>
                <p className="text-[11px] text-white/70 leading-relaxed">
                  {item.highlight}
                </p>
              </div>

              <div className="flex items-center gap-1.5 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    setPlayingVideo({
                      videoId: item.videoId,
                      title: item.videoTitle,
                      channelName: item.channelName,
                      posterUrl: ytThumb(item.videoId),
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-[11px] font-bold cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3 fill-black" />
                  Watch
                </button>
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-fuchsia-600/85 hover:bg-fuchsia-500 text-white text-[11px] font-semibold transition-colors"
                >
                  <Instagram className="w-3 h-3" />
                  IG
                </a>
                <a
                  href={item.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600/85 hover:bg-blue-500 text-white text-[11px] font-semibold transition-colors"
                >
                  <Facebook className="w-3 h-3" />
                  FB
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {playingVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={playingVideo.title}
          onClick={() => setPlayingVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <CelebrationFireworks
            intensity="party"
            className="absolute inset-0 w-full h-full opacity-90"
          />
          <div
            onClick={(e) => e.stopPropagation()}
            className="modern-shell relative z-10 pulse-card-glow w-full max-w-3xl bg-[#061110] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {playingVideo.title}
                </p>
                <p className="text-xs text-amber-300 truncate">
                  {playingVideo.channelName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                aria-label="Close video player"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                title={playingVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="px-4 py-3 bg-black/60 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <UniversalShareBar
                title={playingVideo.title}
                url={`https://www.youtube.com/watch?v=${playingVideo.videoId}`}
                imageUrl={ytThumb(playingVideo.videoId)}
                targetId={`dance-modal-${playingVideo.videoId}`}
                variant="compact-dark"
                onToast={onToast}
              />
            </div>
          </div>
        </div>
      )}
      </section>
    </div>
  );
}
