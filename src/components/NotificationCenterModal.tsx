import { useState } from 'react';
import {
  Bell,
  BellRing,
  CheckCheck,
  Coins,
  Megaphone,
  Radio,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';

export type NotificationCategory = 'earnings' | 'music' | 'promo' | 'system';

export interface AppNotificationItem {
  id: string;
  title: string;
  body: string;
  category: NotificationCategory;
  createdAtIso: string;
  read: boolean;
  targetTab?: NavTab;
}

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotificationItem[];
  browserPermission: NotificationPermission | 'unsupported';
  onRequestBrowserPermission: () => void;
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenAdPopup: () => void;
}

export function NotificationCenterModal({
  isOpen,
  onClose,
  notifications,
  browserPermission,
  onRequestBrowserPermission,
  onMarkAllRead,
  onMarkRead,
  onClearAll,
  onSelectTab,
  onOpenAdPopup,
}: NotificationCenterModalProps) {
  const [filter, setFilter] = useState<'all' | NotificationCategory>('all');

  if (!isOpen) return null;

  const filtered =
    filter === 'all'
      ? notifications
      : notifications.filter((n) => n.category === filter);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (category: NotificationCategory) => {
    switch (category) {
      case 'earnings':
        return <Coins className="w-4 h-4 text-[#f5c542]" />;
      case 'music':
        return <Radio className="w-4 h-4 text-emerald-400" />;
      case 'promo':
        return <Sparkles className="w-4 h-4 text-amber-300" />;
      default:
        return <Megaphone className="w-4 h-4 text-sky-300" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BezzlePulse Notifications"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#071c14] border-2 border-[#f5c542]/80 text-white shadow-2xl my-auto">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#0a2319] via-[#0e2e21] to-[#0a2319] border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#f5c542] text-[#071c14] flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                Notifications
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black">
                    {unreadCount} New
                  </span>
                )}
              </h2>
              <p className="text-[11px] text-emerald-200/80 truncate">
                Scroll &amp; Earn credits · OG Radio royalties · Drops &amp; Alerts
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Browser Push Alert Opt-in Banner */}
        <div className="px-5 py-3 bg-[#0c271c] border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs text-emerald-100">
            <BellRing className="w-4 h-4 text-[#f5c542] shrink-0" />
            <span>
              {browserPermission === 'granted'
                ? 'Device push alerts enabled for royalties & new drops.'
                : browserPermission === 'denied'
                  ? 'Browser alerts blocked — in-app notifications remain active.'
                  : browserPermission === 'unsupported'
                    ? 'In-app live notifications active across every page.'
                    : 'Enable instant browser notifications for rewards & live drops.'}
            </span>
          </div>
          {browserPermission === 'default' && (
            <button
              type="button"
              onClick={onRequestBrowserPermission}
              className="px-3 py-1.5 rounded-xl bg-[#1db954] hover:brightness-110 text-white text-[11px] font-black cursor-pointer whitespace-nowrap"
            >
              Enable Alerts
            </button>
          )}
        </div>

        {/* Category Filter & Bulk Actions */}
        <div className="px-5 pt-3 pb-2 flex flex-wrap items-center justify-between gap-2 border-b border-white/10">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'earnings', label: 'Earnings' },
                { id: 'music', label: 'Radio & Music' },
                { id: 'promo', label: 'Sponsors' },
                { id: 'system', label: 'Updates' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  filter === tab.id
                    ? 'bg-[#f5c542] text-[#071c14]'
                    : 'bg-white/8 text-white/75 hover:bg-white/15'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/15 text-[11px] font-semibold text-emerald-200 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Mark read
              </button>
            )}
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/8 hover:bg-red-500/25 text-[11px] font-semibold text-white/75 hover:text-red-200 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="p-4 space-y-2.5 max-h-[55vh] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="py-10 text-center space-y-2 text-white/65 text-xs">
              <Bell className="w-8 h-8 mx-auto text-[#f5c542]/60" />
              <p className="font-semibold text-white/85">No notifications in this view yet.</p>
              <p>Scroll across the hub, stream OG Radio, or check featured sponsors to earn BP!</p>
            </div>
          ) : (
            filtered.map((item) => {
              const timeStr = (() => {
                try {
                  return new Date(item.createdAtIso).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  });
                } catch {
                  return 'Now';
                }
              })();

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onMarkRead(item.id);
                    if (item.category === 'promo') {
                      onClose();
                      onOpenAdPopup();
                      return;
                    }
                    if (item.targetTab) {
                      onSelectTab(item.targetTab);
                      onClose();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                    item.read
                      ? 'bg-[#0b2319]/70 border-white/10 hover:border-white/25'
                      : 'bg-[#103224] border-[#f5c542]/60 shadow-sm'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-black/45 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    {getIcon(item.category)}
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-extrabold text-white truncate">
                        {item.title}
                      </p>
                      <span className="text-[10px] font-mono text-white/55 shrink-0">
                        {timeStr}
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-100/80 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                  {!item.read && (
                    <span className="w-2 h-2 rounded-full bg-[#f5c542] shrink-0 mt-1.5" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Holiday Special Integration Banner inside Notifications */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-[#581014] via-[#0d2d1d] to-[#071c14] border-t border-[#f5c542]/45 flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-xs font-black text-[#f5c542]">
              Holiday Special 2026 Active
            </p>
            <p className="text-[11px] text-emerald-100/85 truncate">
              Open the Holiday Spotlight Pop-Up to claim +25 BP &amp; +$0.03 USD per feature.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAdPopup();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f5c542] hover:brightness-105 text-[#071c14] text-xs font-black cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Holiday Pop-Up
          </button>
        </div>
      </div>
    </div>
  );
}
