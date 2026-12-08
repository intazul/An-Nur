import { ApiWordToken } from './wordAnalysis';

export type SurahWordMap = Record<number, ApiWordToken[]>;

const DB_NAME = 'annur_offline_words_v1';
const DB_VERSION = 1;
const STORE_WORDS = 'surah_words';

const memoryWordCache = new Map<number, SurahWordMap>();
const inflightFetches = new Map<number, Promise<SurahWordMap | null>>();

function openWordsDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_WORDS)) {
          db.createObjectStore(STORE_WORDS);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function getCachedSurahWordsSync(surahNumber: number): SurahWordMap | null {
  return memoryWordCache.get(surahNumber) || null;
}

async function getSurahWordsFromIdb(surahNumber: number): Promise<SurahWordMap | null> {
  const mem = memoryWordCache.get(surahNumber);
  if (mem) return mem;

  const db = await openWordsDb();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_WORDS, 'readonly');
      const store = tx.objectStore(STORE_WORDS);
      const req = store.get(surahNumber);
      req.onsuccess = () => {
        const val = (req.result as SurahWordMap) || null;
        if (val && Object.keys(val).length > 0) {
          memoryWordCache.set(surahNumber, val);
          resolve(val);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveSurahWordsToIdb(surahNumber: number, map: SurahWordMap): Promise<void> {
  if (!map || Object.keys(map).length === 0) return;
  memoryWordCache.set(surahNumber, map);
  const db = await openWordsDb();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_WORDS, 'readwrite');
      const store = tx.objectStore(STORE_WORDS);
      store.put(map, surahNumber);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

/**
 * Fetches complete word-by-word translations, transliterations, and QuranCDN audio URLs
 * for an entire Surah from Quran.com v4 API, paginating automatically if >50 verses,
 * and saves permanently to IndexedDB for offline word study.
 */
export async function getSurahWordsOffline(surahNumber: number): Promise<SurahWordMap | null> {
  const cached = await getSurahWordsFromIdb(surahNumber);
  if (cached) return cached;

  const existing = inflightFetches.get(surahNumber);
  if (existing) return existing;

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return null;
  }

  const promise = (async () => {
    try {
      const wordMap: SurahWordMap = {};
      let page = 1;
      let totalPages = 1;

      do {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 9000);
        const url = `https://api.quran.com/api/v4/verses/by_chapter/${surahNumber}?language=en&words=true&word_fields=text_uthmani,transliteration,translation,audio_url&per_page=50&page=${page}`;
        const res = await fetch(url, { signal: controller.signal });
        window.clearTimeout(timeoutId);

        if (!res.ok) break;
        const json = await res.json();
        const verses = Array.isArray(json?.verses) ? json.verses : [];
        totalPages = Number(json?.pagination?.total_pages || 1);

        for (const verse of verses) {
          const ayahNum =
            Number(verse.verse_number) ||
            Number(String(verse.verse_key || '').split(':')[1]) ||
            0;
          if (!ayahNum || !Array.isArray(verse.words)) continue;

          // Exclude 'end' ayah marker tokens so positions match tokenizeAyahWords 1-to-1
          const tokens: ApiWordToken[] = verse.words
            .filter((w: { char_type_name?: string }) => w.char_type_name === 'word')
            .map(
              (
                w: {
                  position?: number;
                  text_uthmani?: string;
                  translation?: { text?: string };
                  transliteration?: { text?: string };
                  audio_url?: string;
                },
                idx: number
              ) => ({
                position: Number(w.position || idx + 1),
                textArabic: String(w.text_uthmani || ''),
                translation: String(w.translation?.text || ''),
                transliteration: String(w.transliteration?.text || ''),
                audioUrl: w.audio_url
                  ? w.audio_url.startsWith('http')
                    ? w.audio_url
                    : `https://audio.qurancdn.com/${w.audio_url}`
                  : undefined,
              })
            );

          if (tokens.length > 0) {
            wordMap[ayahNum] = tokens;
          }
        }

        page += 1;
      } while (page <= totalPages && page <= 7);

      if (Object.keys(wordMap).length > 0) {
        await saveSurahWordsToIdb(surahNumber, wordMap);
        return wordMap;
      }
      return null;
    } catch {
      return null;
    }
  })();

  inflightFetches.set(surahNumber, promise);
  try {
    return await promise;
  } finally {
    inflightFetches.delete(surahNumber);
  }
}
