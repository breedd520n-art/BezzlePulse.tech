import type { NavTab } from '../types';
import { SMART_TRACKER_PINNED_URL } from '../system/smart-tracker-v8';

export type GameChoiceType = 'ours' | 'partner';

export type GameChoiceAction =
  | { kind: 'sauce-game' }
  | { kind: 'tab'; tab: NavTab }
  | { kind: 'external'; url: string }
  | { kind: 'radio' }
  | { kind: 'themes' }
  | { kind: 'gallery' };

export interface GameChoice {
  id: string;
  label: string;
  type: GameChoiceType;
  action: GameChoiceAction;
  title?: string;
}

/**
 * Domain-separated pinned choices catalog.
 * Returns our own core games & hubs first (type: "ours"), followed by partner/live picks.
 */
export function showChoices(): GameChoice[] {
  return [
    {
      id: 'choice-sauce-o',
      label: '🔥 SAUCE.O KINGDOMS',
      type: 'ours',
      action: { kind: 'sauce-game' },
      title: 'Jump to SAUCE.O Kingdoms of Jamaica in the feed',
    },
    {
      id: 'choice-arcade',
      label: '🎮 GTA & Arcade',
      type: 'ours',
      action: { kind: 'tab', tab: 'arcade' },
      title: 'Play BezzlePulse GTA & Arcade games',
    },
    {
      id: 'choice-distro',
      label: '💓 85/15 Distro',
      type: 'ours',
      action: { kind: 'tab', tab: 'distribution' },
      title: 'Upload music free — keep 85% artist royalties',
    },
    {
      id: 'choice-freshair',
      label: '🔥 DJ Fresh Air',
      type: 'ours',
      action: { kind: 'tab', tab: 'freshair' },
      title: 'Stream DJ Fresh Air riddims & real cover artworks',
    },
    {
      id: 'choice-scrollfeed',
      label: '📱 Live Scroll Feed',
      type: 'ours',
      action: { kind: 'tab', tab: 'scrollfeed' },
      title: 'Scroll live clips & earn BP rewards',
    },
    {
      id: 'choice-themes',
      label: '🎨 24 Themes',
      type: 'ours',
      action: { kind: 'themes' },
      title: 'Switch across 24 Caribbean & Web3 theme colors',
    },
    {
      id: 'choice-smarttracker',
      label: '📊 SmartTracker v8',
      type: 'partner',
      action: { kind: 'external', url: SMART_TRACKER_PINNED_URL },
      title: 'Open pinned SmartTracker v8 (Ref: ST-PLGRPB-JOX2)',
    },
    {
      id: 'choice-ogradio',
      label: '📻 OG Radio 24/7',
      type: 'partner',
      action: { kind: 'radio' },
      title: '1-Click Play OG Radio 24/7 live stream',
    },
    {
      id: 'choice-gemipulse-pic',
      label: '🖼️ GemiPulse Cartoon Pic',
      type: 'partner',
      action: { kind: 'gallery' },
      title: 'View & download GemiPulse HD cartoon artwork',
    },
    {
      id: 'choice-tv',
      label: '📺 TV & Videos',
      type: 'partner',
      action: { kind: 'tab', tab: 'tv' },
      title: 'Watch BezzlePulse TV & Videos',
    },
    {
      id: 'choice-referrals',
      label: '🎁 Referrals',
      type: 'partner',
      action: { kind: 'tab', tab: 'referrals' },
      title: 'Earn referral rewards & share your invite code',
    },
  ];
}
