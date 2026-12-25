export async function compressImageToDataUrl(
  file: File,
  maxDimension = 760,
  quality = 0.72,
  maxChars = 95000,
): Promise<string> {
  const looksLikeImageByName = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i.test(file.name || '');
  if (
    file.type &&
    !file.type.startsWith('image/') &&
    file.type !== 'application/octet-stream' &&
    !looksLikeImageByName
  ) {
    throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Unable to read image file.'));
      el.src = objectUrl;
    });

    let width = img.naturalWidth || maxDimension;
    let height = img.naturalHeight || maxDimension;
    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, width);
    canvas.height = Math.max(1, height);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing unavailable in this browser.');
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let q = quality;
    let dataUrl = canvas.toDataURL('image/jpeg', q);
    while (dataUrl.length > maxChars && q > 0.35) {
      q -= 0.1;
      dataUrl = canvas.toDataURL('image/jpeg', q);
    }

    let shrinkAttempts = 0;
    while (dataUrl.length > maxChars && shrinkAttempts < 4 && canvas.width > 96 && canvas.height > 96) {
      shrinkAttempts += 1;
      canvas.width = Math.max(64, Math.round(canvas.width * 0.72));
      canvas.height = Math.max(64, Math.round(canvas.height * 0.72));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      dataUrl = canvas.toDataURL('image/jpeg', Math.max(0.42, q));
    }

    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function formatTimeAgo(ts: unknown): string {
  if (!ts) return 'Just now';
  let ms = 0;
  if (typeof ts === 'string' || typeof ts === 'number') {
    ms = new Date(ts).getTime();
  } else if (
    typeof ts === 'object' &&
    ts !== null &&
    'toMillis' in ts &&
    typeof (ts as { toMillis: () => number }).toMillis === 'function'
  ) {
    ms = (ts as { toMillis: () => number }).toMillis();
  } else if (
    typeof ts === 'object' &&
    ts !== null &&
    'seconds' in ts &&
    typeof (ts as { seconds: number }).seconds === 'number'
  ) {
    ms = (ts as { seconds: number }).seconds * 1000;
  }
  if (!ms || Number.isNaN(ms)) return 'Just now';
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}
