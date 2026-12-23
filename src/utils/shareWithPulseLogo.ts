/**
 * Shares the looping pulsing neon BezzlePulse emblem video clip along with the
 * target link using the native mobile Web Share Sheet (so WhatsApp/SMS receives
 * the animated pulsing emblem + link caption), with graceful fallback on desktop.
 */
export async function sharePulsingLogoLink(
  shareUrl: string,
  title: string,
): Promise<'shared' | 'downloaded' | 'copied'> {
  const caption = `${title} — ${shareUrl}`;

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        const resp = await fetch('/assets/aistudio/logo_neon_pulse.mp4');
        if (resp.ok) {
          const blob = await resp.blob();
          const file = new File([blob], 'bezzlepulse-neon-logo.mp4', {
            type: 'video/mp4',
          });
          const navWithFiles = navigator as Navigator & {
            canShare?: (data: ShareData) => boolean;
          };
          if (
            typeof navWithFiles.canShare === 'function' &&
            navWithFiles.canShare({ files: [file] })
          ) {
            await navigator.share({
              files: [file],
              title: 'BezzlePulse',
              text: caption,
            });
            return 'shared';
          }
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return 'copied';
        }
      }

      await navigator.share({
        title: 'BezzlePulse',
        text: title,
        url: shareUrl,
      });
      return 'shared';
    }
  } catch {
    // Fallback below if user cancelled or Web Share is unavailable
  }

  try {
    await navigator.clipboard?.writeText(caption);
  } catch {
    // ignore clipboard errors
  }

  if (typeof document !== 'undefined' && typeof navigator !== 'undefined') {
    const isRestrictedWebView = /iphone|ipad|ipod|fban|fbav|instagram|whatsapp/i.test(
      navigator.userAgent || '',
    );
    if (!isRestrictedWebView) {
      const a = document.createElement('a');
      a.href = '/assets/aistudio/logo_neon_pulse.mp4';
      a.download = 'bezzlepulse-neon-logo.mp4';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return 'downloaded';
    }
  }

  return 'copied';
}
