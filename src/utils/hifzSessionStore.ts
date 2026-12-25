import { updateSurahHifzRecord } from './backupAndHifz';

export type HifzMaskMode = 'full' | 'first_word' | 'hidden';
export type HifzBlockSize = 3 | 5 | 7 | 10;

export interface HifzSurahSession {
  surahNumber: number;
  blockSize: HifzBlockSize;
  currentBlockIndex: number; // 0-indexed block
  masteredBlocks: number[]; // list of 0-indexed block numbers mastered
  weakAyahs: Record<number, number>; // ayahNumber -> hesitation count
  lastPassedTestScore?: {
    blockIndex: number;
    passed: number;
    total: number;
    scope: 'previous' | 'cumulative' | 'current' | 'weak';
    dateISO: string;
  };
  lastStudiedAt: string;
}

export interface HifzGlobalSettings {
  blockSize: HifzBlockSize;
  repeatPerAyah: number; // 1, 2, 3, 5, 7, 10
  blockRepeatCount: number; // 1, 2, 3, 5
  echoPauseSeconds: number; // 0, 2, 4, 6
  playbackSpeed: number; // 0.75, 0.85, 1, 1.15
  reciterId: string; // default 'husary_muallim' or user preference
  linkPreviousAyah: boolean; // bridge previous block's final ayah into new block
  autoAdvanceToTest: boolean; // after repeats finish, prompt test
  activeSurahNumber: number;
}

interface HifzStorePayload {
  version: number;
  settings: HifzGlobalSettings;
  sessions: Record<number, HifzSurahSession>;
}

const HIFZ_TRAINER_KEY = 'annur_hifz_trainer_v1';

export const DEFAULT_HIFZ_SETTINGS: HifzGlobalSettings = {
  blockSize: 5,
  repeatPerAyah: 3,
  blockRepeatCount: 2,
  echoPauseSeconds: 3,
  playbackSpeed: 1,
  reciterId: 'husary_muallim',
  linkPreviousAyah: true,
  autoAdvanceToTest: true,
  activeSurahNumber: 1,
};

export interface HifzBlockRange {
  index: number;
  fromAyah: number;
  toAyah: number;
  count: number;
}

export function buildSurahBlocks(totalAyahs: number, blockSize: HifzBlockSize): HifzBlockRange[] {
  const safeTotal = Math.max(1, totalAyahs);
  const safeSize = Math.max(1, blockSize);
  const blocks: HifzBlockRange[] = [];
  let index = 0;
  for (let start = 1; start <= safeTotal; start += safeSize) {
    const end = Math.min(safeTotal, start + safeSize - 1);
    blocks.push({
      index,
      fromAyah: start,
      toAyah: end,
      count: end - start + 1,
    });
    index += 1;
  }
  return blocks;
}

export function loadHifzStore(): HifzStorePayload {
  try {
    const raw = localStorage.getItem(HIFZ_TRAINER_KEY);
    if (!raw) {
      return {
        version: 1,
        settings: { ...DEFAULT_HIFZ_SETTINGS },
        sessions: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<HifzStorePayload>;
    return {
      version: 1,
      settings: {
        ...DEFAULT_HIFZ_SETTINGS,
        ...(parsed?.settings || {}),
      },
      sessions: parsed?.sessions && typeof parsed.sessions === 'object' ? parsed.sessions : {},
    };
  } catch {
    return {
      version: 1,
      settings: { ...DEFAULT_HIFZ_SETTINGS },
      sessions: {},
    };
  }
}

export function saveHifzStore(payload: HifzStorePayload): void {
  try {
    localStorage.setItem(HIFZ_TRAINER_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

export function getOrCreateSurahSession(
  store: HifzStorePayload,
  surahNumber: number,
  totalAyahs: number,
  preferredBlockSize?: HifzBlockSize
): HifzSurahSession {
  const existing = store.sessions[surahNumber];
  if (existing) {
    const blocks = buildSurahBlocks(totalAyahs, existing.blockSize);
    const clampedIdx = Math.max(0, Math.min(existing.currentBlockIndex, blocks.length - 1));
    return {
      ...existing,
      currentBlockIndex: clampedIdx,
      masteredBlocks: Array.from(new Set(existing.masteredBlocks)).filter(
        (b) => b >= 0 && b < blocks.length
      ),
      weakAyahs: existing.weakAyahs || {},
    };
  }
  return {
    surahNumber,
    blockSize: preferredBlockSize || store.settings.blockSize || 5,
    currentBlockIndex: 0,
    masteredBlocks: [],
    weakAyahs: {},
    lastStudiedAt: new Date().toISOString(),
  };
}

export function saveSurahHifzSession(
  surahNumber: number,
  session: HifzSurahSession,
  totalAyahs: number,
  settingsUpdates?: Partial<HifzGlobalSettings>
): HifzStorePayload {
  const store = loadHifzStore();
  const nextSettings: HifzGlobalSettings = {
    ...store.settings,
    ...(settingsUpdates || {}),
    activeSurahNumber: surahNumber,
  };
  const nextSession: HifzSurahSession = {
    ...session,
    surahNumber,
    lastStudiedAt: new Date().toISOString(),
  };
  const nextStore: HifzStorePayload = {
    version: 1,
    settings: nextSettings,
    sessions: {
      ...store.sessions,
      [surahNumber]: nextSession,
    },
  };
  saveHifzStore(nextStore);

  // Keep existing app-wide Hifz progress record synced
  const blocks = buildSurahBlocks(totalAyahs, nextSession.blockSize);
  const memorizedAyahs = nextSession.masteredBlocks.reduce((acc, idx) => {
    const b = blocks[idx];
    return acc + (b ? b.count : 0);
  }, 0);
  const status =
    memorizedAyahs >= totalAyahs
      ? 'mastered'
      : memorizedAyahs > 0
      ? 'learning'
      : 'new';
  updateSurahHifzRecord(surahNumber, status, Math.min(totalAyahs, memorizedAyahs));

  return nextStore;
}

export function saveHifzGlobalSettings(updates: Partial<HifzGlobalSettings>): HifzGlobalSettings {
  const store = loadHifzStore();
  const nextSettings: HifzGlobalSettings = {
    ...store.settings,
    ...updates,
  };
  saveHifzStore({
    ...store,
    settings: nextSettings,
  });
  return nextSettings;
}

export function computeMasteredAyahCount(session: HifzSurahSession | undefined, totalAyahs: number): number {
  if (!session) return 0;
  const blocks = buildSurahBlocks(totalAyahs, session.blockSize);
  return Math.min(
    totalAyahs,
    session.masteredBlocks.reduce((sum, idx) => sum + (blocks[idx]?.count || 0), 0)
  );
}

/**
 * Splits an Arabic ayah into clean words for word-by-word progressive reveal during recall testing.
 */
export function splitArabicWordsForHifz(arabicText: string): string[] {
  return (arabicText || '')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

/**
 * Returns the block index containing a given ayah number (1-indexed).
 */
export function findBlockIndexForAyah(
  ayahNumber: number,
  totalAyahs: number,
  blockSize: HifzBlockSize
): number {
  const blocks = buildSurahBlocks(totalAyahs, blockSize);
  const match = blocks.find((b) => ayahNumber >= b.fromAyah && ayahNumber <= b.toAyah);
  return match ? match.index : 0;
}
