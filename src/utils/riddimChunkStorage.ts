import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';

/** Direct inline data-URL threshold (keeps tiny clips instant inside 1 doc). */
export const INLINE_RIDDIM_MAX_BYTES = 450 * 1024; // 450 KB

/** Maximum direct cloud-synced upload size (10 MB). */
export const MAX_RIDDIM_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

/** Raw bytes per Firestore chunk doc (divisible by 3 -> 600,000 Base64 chars, < 1 MiB limit). */
export const RIDDIM_CHUNK_RAW_BYTES = 450_000;

/** Maximum chunk count allowed for a 10 MB file (ceil(10,485,760 / 450,000) = 24). */
export const MAX_RIDDIM_CHUNKS = 24;

export const CHUNKED_MEDIA_PREFIX = 'chunked://firestore/';

const CACHE_DB_NAME = 'bezzlepulse_riddim_cache_v1';
const CACHE_STORE_NAME = 'riddim_blobs';
const CACHE_DB_VERSION = 1;

const memoryObjectUrlCache = new Map<string, string>();

export function isChunkedRiddimUrl(url: string): boolean {
  return typeof url === 'string' && url.startsWith('chunked://');
}

export function formatMbSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function encodeBytesToBase64(bytes: Uint8Array): string {
  const step = 0x8000;
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += step) {
    const slice = bytes.subarray(i, Math.min(i + step, bytes.length));
    parts.push(String.fromCharCode(...slice));
  }
  return btoa(parts.join(''));
}

function decodeBase64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function openCacheDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(CACHE_DB_NAME, CACHE_DB_VERSION);
    req.onupgradeneeded = () => {
      const idb = req.result;
      if (!idb.objectStoreNames.contains(CACHE_STORE_NAME)) {
        idb.createObjectStore(CACHE_STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open cache DB'));
  });
}

async function readCachedBlob(riddimId: string): Promise<Blob | null> {
  try {
    const idb = await openCacheDb();
    return await new Promise((resolve) => {
      const tx = idb.transaction(CACHE_STORE_NAME, 'readonly');
      const req = tx.objectStore(CACHE_STORE_NAME).get(riddimId);
      req.onsuccess = () => {
        idb.close();
        const entry = req.result as { id: string; blob?: Blob } | undefined;
        resolve(entry?.blob instanceof Blob ? entry.blob : null);
      };
      req.onerror = () => {
        idb.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

async function writeCachedBlob(riddimId: string, blob: Blob): Promise<void> {
  try {
    const idb = await openCacheDb();
    await new Promise<void>((resolve) => {
      const tx = idb.transaction(CACHE_STORE_NAME, 'readwrite');
      tx.objectStore(CACHE_STORE_NAME).put({ id: riddimId, blob });
      tx.oncomplete = () => {
        idb.close();
        resolve();
      };
      tx.onerror = () => {
        idb.close();
        resolve();
      };
    });
  } catch {
    // Cache is best-effort
  }
}

export async function removeCachedChunkedRiddim(riddimId: string): Promise<void> {
  const cachedUrl = memoryObjectUrlCache.get(riddimId);
  if (cachedUrl) {
    URL.revokeObjectURL(cachedUrl);
    memoryObjectUrlCache.delete(riddimId);
  }
  try {
    const idb = await openCacheDb();
    await new Promise<void>((resolve) => {
      const tx = idb.transaction(CACHE_STORE_NAME, 'readwrite');
      tx.objectStore(CACHE_STORE_NAME).delete(riddimId);
      tx.oncomplete = () => {
        idb.close();
        resolve();
      };
      tx.onerror = () => {
        idb.close();
        resolve();
      };
    });
  } catch {
    // best-effort cleanup
  }
}

export async function uploadRiddimChunksToFirestore(params: {
  riddimId: string;
  file: File;
  uid: string;
  onProgress?: (uploadedChunks: number, totalChunks: number) => void;
}): Promise<{ chunkCount: number; writtenChunkIds: string[] }> {
  const { riddimId, file, uid, onProgress } = params;
  const totalChunks = Math.ceil(file.size / RIDDIM_CHUNK_RAW_BYTES);
  if (totalChunks < 1 || totalChunks > MAX_RIDDIM_CHUNKS) {
    throw new Error(
      `File exceeds the 10 MB direct upload limit (${formatMbSize(file.size)}).`,
    );
  }

  const writtenChunkIds: string[] = [];
  for (let i = 0; i < totalChunks; i += 1) {
    const start = i * RIDDIM_CHUNK_RAW_BYTES;
    const end = Math.min(start + RIDDIM_CHUNK_RAW_BYTES, file.size);
    const sliceBuffer = await file.slice(start, end).arrayBuffer();
    const sliceBytes = new Uint8Array(sliceBuffer);
    const base64Data = encodeBytesToBase64(sliceBytes);
    const chunkId = `chunk_${String(i).padStart(2, '0')}`;

    await setDoc(doc(db, 'freshAirRiddims', riddimId, 'chunks', chunkId), {
      chunkIndex: i,
      data: base64Data,
      byteLength: sliceBytes.byteLength,
      createdByUid: uid,
      visibility: 'public',
      createdAt: serverTimestamp(),
    });
    writtenChunkIds.push(chunkId);
    onProgress?.(i + 1, totalChunks);
  }

  return { chunkCount: totalChunks, writtenChunkIds };
}

export async function deleteRiddimChunksFromFirestore(
  riddimId: string,
  knownChunkIds?: string[],
): Promise<void> {
  if (knownChunkIds && knownChunkIds.length > 0) {
    await Promise.all(
      knownChunkIds.map((chunkId) =>
        deleteDoc(doc(db, 'freshAirRiddims', riddimId, 'chunks', chunkId)).catch(() => {}),
      ),
    );
    return;
  }

  const snap = await getDocs(
    query(
      collection(db, 'freshAirRiddims', riddimId, 'chunks'),
      where('visibility', '==', 'public'),
      limit(30),
    ),
  );
  await Promise.all(snap.docs.map((d) => deleteDoc(d.ref).catch(() => {})));
}

export async function loadChunkedRiddimObjectUrl(params: {
  riddimId: string;
  mimeType: string;
  fallbackKind: 'audio' | 'video';
  expectedChunks?: number;
  onProgress?: (loadedChunks: number, totalChunks: number) => void;
}): Promise<string> {
  const { riddimId, mimeType, fallbackKind, expectedChunks = 1, onProgress } = params;

  const inMemory = memoryObjectUrlCache.get(riddimId);
  if (inMemory) return inMemory;

  const cachedBlob = await readCachedBlob(riddimId);
  if (cachedBlob && cachedBlob.size > 0) {
    const objectUrl = URL.createObjectURL(cachedBlob);
    memoryObjectUrlCache.set(riddimId, objectUrl);
    return objectUrl;
  }

  const snap = await getDocs(
    query(
      collection(db, 'freshAirRiddims', riddimId, 'chunks'),
      where('visibility', '==', 'public'),
      limit(30),
    ),
  );

  if (snap.empty) {
    throw new Error('Studio audio chunks not found for this riddim.');
  }

  const sorted = snap.docs
    .map((d) => d.data() as { chunkIndex: number; data: string })
    .sort((a, b) => a.chunkIndex - b.chunkIndex);

  const total = Math.max(expectedChunks, sorted.length);
  const byteParts: Uint8Array[] = [];
  for (let i = 0; i < sorted.length; i += 1) {
    byteParts.push(decodeBase64ToBytes(sorted[i].data));
    onProgress?.(i + 1, total);
  }

  const safeType =
    mimeType && (mimeType.startsWith('audio/') || mimeType.startsWith('video/'))
      ? mimeType
      : fallbackKind === 'video'
        ? 'video/mp4'
        : 'audio/mpeg';

  const blob = new Blob(byteParts as BlobPart[], { type: safeType });
  await writeCachedBlob(riddimId, blob);
  const objectUrl = URL.createObjectURL(blob);
  memoryObjectUrlCache.set(riddimId, objectUrl);
  return objectUrl;
}

/**
 * Lightweight 1-read check to confirm a chunked riddim actually has stored media chunks.
 */
export async function verifyChunkedRiddimExists(
  riddimId: string,
): Promise<{ ok: boolean; reason?: string }> {
  if (memoryObjectUrlCache.has(riddimId)) {
    return { ok: true };
  }
  const cachedBlob = await readCachedBlob(riddimId);
  if (cachedBlob && cachedBlob.size > 0) {
    return { ok: true };
  }
  try {
    const snap = await getDocs(
      query(
        collection(db, 'freshAirRiddims', riddimId, 'chunks'),
        where('visibility', '==', 'public'),
        limit(1),
      ),
    );
    if (snap.empty) {
      return { ok: false, reason: 'Missing studio audio chunks in cloud storage.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Could not read studio chunks from cloud storage.' };
  }
}

