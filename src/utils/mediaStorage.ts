import type { FeedCategory } from '../types';

export interface StoredMp4Feed {
  id: string;
  title: string;
  location: string;
  country: string;
  category: FeedCategory;
  hostLineup: string;
  summary: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  durationSec: number;
  posterDataUrl?: string;
  remoteVideoUrl?: string;
  videoBlob?: Blob;
  createdAtIso: string;
}

const DB_NAME = 'bezzlepulse_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'mp4_feeds';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error('Failed to open local media storage.'));
  });
}

export async function saveMp4Feed(feed: StoredMp4Feed): Promise<void> {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(feed);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Failed to save MP4 feed.'));
    };
  });
}

export async function loadAllMp4Feeds(): Promise<StoredMp4Feed[]> {
  try {
    const db = await openMediaDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        db.close();
        const items = (req.result as StoredMp4Feed[]) || [];
        items.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
        resolve(items);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return [];
  }
}

export async function deleteMp4Feed(id: string): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // ignore storage errors on delete
  }
}

export function extractVideoMetadataAndPoster(
  fileOrUrl: File | string,
): Promise<{ durationSec: number; posterDataUrl?: string }> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    let objectUrl: string | null = null;
    let settled = false;

    const finish = (durationSec: number, posterDataUrl?: string) => {
      if (settled) return;
      settled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      video.removeAttribute('src');
      video.load();
      resolve({ durationSec, posterDataUrl });
    };

    const timeout = window.setTimeout(() => finish(0, undefined), 4500);

    video.onloadeddata = () => {
      const duration = Number.isFinite(video.duration)
        ? Math.round(video.duration)
        : 0;
      if (video.duration > 0.4) {
        try {
          video.currentTime = Math.min(0.8, video.duration / 2);
          return;
        } catch {
          // fallback to frame 0
        }
      }
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 360;
        const ctx = canvas.getContext('2d');
        if (ctx && video.videoWidth > 0 && video.videoHeight > 0) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          window.clearTimeout(timeout);
          finish(duration, dataUrl);
          return;
        }
      } catch {
        // cross-origin video URL cannot be read into canvas
      }
      window.clearTimeout(timeout);
      finish(duration, undefined);
    };

    video.onseeked = () => {
      const duration = Number.isFinite(video.duration)
        ? Math.round(video.duration)
        : 0;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 360;
        const ctx = canvas.getContext('2d');
        if (ctx && video.videoWidth > 0 && video.videoHeight > 0) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          window.clearTimeout(timeout);
          finish(duration, dataUrl);
          return;
        }
      } catch {
        // ignore
      }
      window.clearTimeout(timeout);
      finish(duration, undefined);
    };

    video.onerror = () => {
      window.clearTimeout(timeout);
      finish(0, undefined);
    };

    if (typeof fileOrUrl === 'string') {
      video.crossOrigin = 'anonymous';
      video.src = fileOrUrl;
    } else {
      objectUrl = URL.createObjectURL(fileOrUrl);
      video.src = objectUrl;
    }
  });
}
