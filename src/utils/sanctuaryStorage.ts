/**
 * Offline localStorage persistence for Worship Ledgers, Tadabbur Notes,
 * Spaced-Repetition Hifz Queue, Zakah/Sadaqah/Fast Ledger, and Prophetic Wellness.
 */

export type QazaPrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' | 'witr';

export interface RawatibTodayState {
  dateISO: string;
  fajrPre2: boolean;
  dhuhrPre4: boolean;
  dhuhrPost2: boolean;
  maghribPost2: boolean;
  ishaPost2: boolean;
  duha2: boolean;
  witr: boolean;
}

export interface QazaLedgerState {
  balances: Record<QazaPrayerKey, number>;
  completedToday: number;
  totalMadeUp: number;
}

export type TadabburThemeTag =
  | 'Patience'
  | 'Gratitude'
  | 'Mercy'
  | 'Tawakkul'
  | 'Family'
  | 'Guidance'
  | 'Prophetic Duas';

export interface TadabburNoteItem {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  arabicSnippet: string;
  themeTag: TadabburThemeTag;
  note: string;
  updatedAt: string;
}

export interface HifzSpacedDeckItem {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahFrom: number;
  ayahTo: number;
  stage: 'sabaq' | 'sabki' | 'manzil';
  easeScore: number; // 1..5
  intervalDays: number;
  nextReviewISO: string;
  mistakeNotes?: string;
}

export type CurrencyCode = 'INR' | 'USD' | 'GBP' | 'EUR' | 'SAR' | 'AED';

export interface SadaqahLogItem {
  id: string;
  dateISO: string;
  amount: number;
  note: string;
}

export interface ZakahAndFastLedger {
  currency: CurrencyCode;
  nisabStandard: 'silver' | 'gold';
  goldGramsOwned: number;
  silverGramsOwned: number;
  cashAndSavings: number;
  investmentsAndBusiness: number;
  liabilitiesOwed: number;
  goldPricePerGram: number;
  silverPricePerGram: number;
  missedFastsRemaining: number;
  missedFastsCompleted: number;
  sadaqahLogs: SadaqahLogItem[];
}

export interface PropheticWellnessLedger {
  dateISO: string;
  checkedIds: string[];
  historyDates: Record<string, number>;
}

const KEYS = {
  RAWATIB: 'annur_rawatib_today_v1',
  QAZA: 'annur_qaza_ledger_v1',
  TADABBUR: 'annur_tadabbur_notes_v1',
  HIFZ_DECK: 'annur_hifz_spaced_deck_v1',
  ZAKAH_FAST: 'annur_zakah_fast_ledger_v1',
  WELLNESS: 'annur_prophetic_wellness_v1',
};

export function getTodayCivilISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

// 1. Rawatib
export function loadRawatibToday(): RawatibTodayState {
  const today = getTodayCivilISO();
  const empty: RawatibTodayState = {
    dateISO: today,
    fajrPre2: false,
    dhuhrPre4: false,
    dhuhrPost2: false,
    maghribPost2: false,
    ishaPost2: false,
    duha2: false,
    witr: false,
  };
  try {
    const raw = localStorage.getItem(KEYS.RAWATIB);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (parsed?.dateISO !== today) return empty;
    return { ...empty, ...parsed };
  } catch {
    return empty;
  }
}

export function saveRawatibToday(state: RawatibTodayState): void {
  try {
    localStorage.setItem(KEYS.RAWATIB, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

// 2. Qaza Ledger
const DEFAULT_QAZA: QazaLedgerState = {
  balances: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 },
  completedToday: 0,
  totalMadeUp: 0,
};

export function loadQazaLedger(): QazaLedgerState {
  try {
    const raw = localStorage.getItem(KEYS.QAZA);
    if (!raw) return DEFAULT_QAZA;
    const parsed = JSON.parse(raw);
    return {
      balances: { ...DEFAULT_QAZA.balances, ...(parsed?.balances || {}) },
      completedToday: Number(parsed?.completedToday || 0),
      totalMadeUp: Number(parsed?.totalMadeUp || 0),
    };
  } catch {
    return DEFAULT_QAZA;
  }
}

export function saveQazaLedger(state: QazaLedgerState): void {
  try {
    localStorage.setItem(KEYS.QAZA, JSON.stringify(state));
  } catch {
    // ignore
  }
}

// 3. Tadabbur Notes
const SEED_TADABBUR_NOTES: TadabburNoteItem[] = [
  {
    id: 'tad_seed_1',
    surahNumber: 94,
    surahName: 'Ash-Sharh',
    ayahNumber: 5,
    arabicSnippet: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    themeTag: 'Patience',
    note: 'Ease is not merely after hardship — Allah repeats "with hardship is ease" inside the very same season of struggle.',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'tad_seed_2',
    surahNumber: 2,
    surahName: 'Al-Baqarah',
    ayahNumber: 186,
    arabicSnippet: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ',
    themeTag: 'Mercy',
    note: 'Unlike every other question where Allah says "Say...", here He answers directly without any intermediary: "Indeed, I am near."',
    updatedAt: new Date().toISOString(),
  },
];

export function loadTadabburNotes(): TadabburNoteItem[] {
  try {
    const raw = localStorage.getItem(KEYS.TADABBUR);
    if (!raw) return SEED_TADABBUR_NOTES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_TADABBUR_NOTES;
  } catch {
    return SEED_TADABBUR_NOTES;
  }
}

export function saveTadabburNotes(items: TadabburNoteItem[]): void {
  try {
    localStorage.setItem(KEYS.TADABBUR, JSON.stringify(items));
  } catch {
    // ignore
  }
}

// 4. Hifz Spaced Repetition Deck
const DEFAULT_HIFZ_DECK: HifzSpacedDeckItem[] = [
  {
    id: 'hifz_fatihah',
    surahNumber: 1,
    surahName: 'Al-Fatihah',
    ayahFrom: 1,
    ayahTo: 7,
    stage: 'manzil',
    easeScore: 5,
    intervalDays: 14,
    nextReviewISO: getTodayCivilISO(),
    mistakeNotes: 'Pause calmly at Maliki Yawmid-Din and guard Ghayn vs Khaw in Ghayril-Maghdubi.',
  },
  {
    id: 'hifz_kursi',
    surahNumber: 2,
    surahName: 'Al-Baqarah (Ayat al-Kursi)',
    ayahFrom: 255,
    ayahTo: 255,
    stage: 'sabki',
    easeScore: 4,
    intervalDays: 4,
    nextReviewISO: getTodayCivilISO(),
    mistakeNotes: 'Distinguish la ta’khudhuhu sinatun wa la nawm and ya’lamu ma bayna aydihim.',
  },
  {
    id: 'hifz_ikhlas',
    surahNumber: 112,
    surahName: 'Al-Ikhlas',
    ayahFrom: 1,
    ayahTo: 4,
    stage: 'manzil',
    easeScore: 5,
    intervalDays: 7,
    nextReviewISO: getTodayCivilISO(),
    mistakeNotes: 'Pronounce Qalqalah clearly on Ahad, Samad, Yalid, Yulad.',
  },
  {
    id: 'hifz_alaq',
    surahNumber: 96,
    surahName: 'Al-‘Alaq',
    ayahFrom: 1,
    ayahTo: 5,
    stage: 'sabaq',
    easeScore: 3,
    intervalDays: 1,
    nextReviewISO: getTodayCivilISO(),
    mistakeNotes: 'First revelation — keep distinct: Iqra’ bismi Rabbika vs Iqra’ wa Rabbukal-Akram.',
  },
];

export function loadHifzSpacedDeck(): HifzSpacedDeckItem[] {
  try {
    const raw = localStorage.getItem(KEYS.HIFZ_DECK);
    if (!raw) return DEFAULT_HIFZ_DECK;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_HIFZ_DECK;
  } catch {
    return DEFAULT_HIFZ_DECK;
  }
}

export function saveHifzSpacedDeck(items: HifzSpacedDeckItem[]): void {
  try {
    localStorage.setItem(KEYS.HIFZ_DECK, JSON.stringify(items));
  } catch {
    // ignore
  }
}

// 5. Zakah & Fast Ledger
const DEFAULT_ZAKAH_LEDGER: ZakahAndFastLedger = {
  currency: 'INR',
  nisabStandard: 'silver',
  goldGramsOwned: 0,
  silverGramsOwned: 0,
  cashAndSavings: 0,
  investmentsAndBusiness: 0,
  liabilitiesOwed: 0,
  goldPricePerGram: 7800,
  silverPricePerGram: 95,
  missedFastsRemaining: 0,
  missedFastsCompleted: 0,
  sadaqahLogs: [],
};

export function loadZakahAndFastLedger(): ZakahAndFastLedger {
  try {
    const raw = localStorage.getItem(KEYS.ZAKAH_FAST);
    if (!raw) return DEFAULT_ZAKAH_LEDGER;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_ZAKAH_LEDGER,
      ...parsed,
      sadaqahLogs: Array.isArray(parsed?.sadaqahLogs) ? parsed.sadaqahLogs : [],
    };
  } catch {
    return DEFAULT_ZAKAH_LEDGER;
  }
}

export function saveZakahAndFastLedger(state: ZakahAndFastLedger): void {
  try {
    localStorage.setItem(KEYS.ZAKAH_FAST, JSON.stringify(state));
  } catch {
    // ignore
  }
}

// 6. Prophetic Wellness Checklist
export function loadPropheticWellness(): PropheticWellnessLedger {
  const today = getTodayCivilISO();
  try {
    const raw = localStorage.getItem(KEYS.WELLNESS);
    if (!raw) return { dateISO: today, checkedIds: [], historyDates: {} };
    const parsed = JSON.parse(raw);
    const historyDates: Record<string, number> = parsed?.historyDates || {};
    if (parsed?.dateISO !== today) {
      return { dateISO: today, checkedIds: [], historyDates };
    }
    return {
      dateISO: today,
      checkedIds: Array.isArray(parsed?.checkedIds) ? parsed.checkedIds : [],
      historyDates,
    };
  } catch {
    return { dateISO: today, checkedIds: [], historyDates: {} };
  }
}

export function savePropheticWellness(state: PropheticWellnessLedger): void {
  try {
    localStorage.setItem(KEYS.WELLNESS, JSON.stringify(state));
  } catch {
    // ignore
  }
}
