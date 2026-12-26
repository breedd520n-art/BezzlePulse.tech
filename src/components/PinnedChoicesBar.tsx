import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { NavTab } from '../types';
import { showChoices, type GameChoice } from '../domain/choices';
import { getCurrentTheme, getReadableTextOnColor } from '../sauce-o';

interface PinnedChoicesBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onJumpToOgRadio: () => void;
  onOpenThemeSelector: () => void;
  onOpenGemiPulseGallery: () => void;
  onOpenSauceOGame: () => void;
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function PinnedChoicesBar({
  activeTab,
  onSelectTab,
  onJumpToOgRadio,
  onOpenThemeSelector,
  onOpenGemiPulseGallery,
  onOpenSauceOGame,
  onToast,
}: PinnedChoicesBarProps) {
  const [choices] = useState<GameChoice[]>(() => showChoices());
  const [mainColor, setMainColor] = useState<string>(() => getCurrentTheme().main);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [stickyTop, setStickyTop] = useState<number>(65);

  useEffect(() => {
    const syncTheme = (event?: Event) => {
      const custom = event as CustomEvent<{ main?: string }> | undefined;
      if (custom?.detail?.main) {
        setMainColor(custom.detail.main);
      } else {
        setMainColor(getCurrentTheme().main);
      }
    };

    syncTheme();
    window.addEventListener('bezzlepulse:theme-changed', syncTheme);
    return () => {
      window.removeEventListener('bezzlepulse:theme-changed', syncTheme);
    };
  }, []);

  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;

    const updateOffset = () => {
      const rect = header.getBoundingClientRect();
      if (rect.height > 0) {
        setStickyTop(Math.round(rect.height));
      }
    };

    updateOffset();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateOffset);
      observer.observe(header);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  const contrastText = getReadableTextOnColor(mainColor);

  const handleChoiceClick = (choice: GameChoice) => {
    console.log('Choice King:', choice.label);

    switch (choice.action.kind) {
      case 'sauce-game':
        onOpenSauceOGame();
        break;
      case 'tab':
        onSelectTab(choice.action.tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onToast(`👑 Choice King: ${choice.label}`, 'success');
        break;
      case 'external':
        onToast(`Opening ${choice.label} (Ref: ST-PLGRPB-JOX2)...`, 'info');
        break;
      case 'radio':
        onJumpToOgRadio();
        break;
      case 'themes':
        onOpenThemeSelector();
        break;
      case 'gallery':
        onOpenGemiPulseGallery();
        break;
    }
  };

  return (
    <section
      id="pinnedChoices"
      aria-label="Choose Your Game Pinned Choices"
      className="sticky z-[25] w-full bg-[#111111] border-b-[3px] border-b-[var(--main)] px-3 sm:px-4 py-2.5 sm:py-3 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      style={{ top: `${stickyTop}px` }}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="relative flex items-center justify-center mb-2">
          <div className="text-white font-black text-xs sm:text-sm tracking-wide text-center select-none">
            👑 CHOOSE YOUR GAME 👑
          </div>
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-expanded={!isCollapsed}
            aria-label={isCollapsed ? 'Expand pinned choices' : 'Collapse pinned choices'}
            className="absolute right-0 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#222222] hover:bg-[#333333] text-white/85 text-[10px] font-bold border border-white/15 cursor-pointer transition-colors"
          >
            <span className="hidden sm:inline">{isCollapsed ? 'Show' : 'Hide'}</span>
            {isCollapsed ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {!isCollapsed && (
          <div
            id="choiceButtons"
            className="flex items-center justify-center gap-2 flex-wrap"
          >
            {choices.map((choice) => {
              const isOurs = choice.type === 'ours';
              const isActive =
                choice.action.kind === 'tab' && activeTab === choice.action.tab;

              if (choice.action.kind === 'external') {
                return (
                  <a
                    key={choice.id}
                    href={choice.action.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={choice.title}
                    onClick={() => handleChoiceClick(choice)}
                    className={`inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] transition-transform active:scale-95 hover:brightness-110 cursor-pointer whitespace-nowrap ${
                      isOurs ? 'font-black border-0' : 'font-bold bg-[#222222] text-white border-2 border-[var(--main)]'
                    }`}
                    style={
                      isOurs
                        ? {
                            backgroundColor: 'var(--main)',
                            color: contrastText,
                          }
                        : undefined
                    }
                  >
                    {choice.label}
                  </a>
                );
              }

              return (
                <button
                  key={choice.id}
                  type="button"
                  title={choice.title}
                  onClick={() => handleChoiceClick(choice)}
                  className={`inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] transition-transform active:scale-95 hover:brightness-110 cursor-pointer whitespace-nowrap ${
                    isOurs
                      ? 'font-black border-0 shadow-sm'
                      : 'font-bold bg-[#222222] text-white border-2 border-[var(--main)]'
                  } ${isActive ? 'ring-2 ring-white/90 ring-offset-1 ring-offset-[#111111]' : ''}`}
                  style={
                    isOurs
                      ? {
                          backgroundColor: 'var(--main)',
                          color: contrastText,
                        }
                      : undefined
                  }
                >
                  {choice.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
