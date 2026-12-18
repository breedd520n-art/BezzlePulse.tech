import { useEffect, useRef } from 'react';

interface AdSenseSlotProps {
  publisherId: string;
  slotId: string;
  onConfigureClick?: () => void;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSenseSlot({
  publisherId,
  slotId,
  onConfigureClick,
}: AdSenseSlotProps) {
  const pushedKeyRef = useRef<string | null>(null);
  const cleanPub = publisherId.trim();
  const cleanSlot = slotId.trim();
  const validPublisher = /^ca-pub-[0-9]{10,20}$/.test(cleanPub);
  const validSlot = /^[0-9a-zA-Z_-]{4,30}$/.test(cleanSlot);
  const adKey = `${cleanPub}:${cleanSlot}`;

  useEffect(() => {
    if (!validPublisher) return;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="adsbygoogle.js"]',
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.terrapulseAdsense = 'true';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cleanPub)}`;
      document.head.appendChild(script);
    }

    if (validSlot && pushedKeyRef.current !== adKey) {
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedKeyRef.current = adKey;
      } catch {
        // AdSense script still loading or blocked in preview
      }
    }

    return () => {
      pushedKeyRef.current = null;
    };
  }, [adKey, cleanPub, validPublisher, validSlot]);

  if (!validPublisher || !validSlot) {
    return (
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-[#526562]">
            AdSense 50/50 Placement
          </p>
          <p className="text-sm text-[#0B2523]">
            Add your Google AdSense Publisher ID (`ca-pub-...`) and Ad Slot ID to render live ads and split revenue 50/50.
          </p>
        </div>
        {onConfigureClick && (
          <button
            type="button"
            onClick={onConfigureClick}
            className="px-3.5 py-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Configure AdSense
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-4 space-y-2">
      <div className="flex items-center justify-between text-xs text-[#526562]">
        <span>Sponsored · 50/50 Creator & Diaspora Pool Revenue Split</span>
        <span className="font-mono-num">
          {cleanPub} · {cleanSlot}
        </span>
      </div>
      <div className="min-h-[90px] w-full flex items-center justify-center bg-[#FAF7F0] rounded-xl overflow-hidden">
        <ins
          key={adKey}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client={cleanPub}
          data-ad-slot={cleanSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
