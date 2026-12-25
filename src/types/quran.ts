export interface SurahMeta {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameUrdu: string;
  englishTranslation: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
}

export interface RelatedHadith {
  source: string; // e.g., "Sahih al-Bukhari 5006"
  narrator: string; // e.g., "Narrated by Abu Hurairah (RA)"
  textEnglish: string;
  textUrdu?: string;
  relevance: string; // How this Hadith illuminates the verse
}

export interface DeepTafsir {
  asbabAlNuzul?: string; // Context and occasion of revelation
  linguisticInsights?: string; // Classical Arabic roots and rhetorical elegance
  classicalExegesis: string; // Ibn Kathir, Al-Tabari, Al-Qurtubi
  spiritualTakeaway: string; // Actionable spiritual reflection for everyday life
}

export interface Ayah {
  numberInSurah: number;
  globalNumber: number;
  textArabic: string;
  textEnglish: string;
  textUrdu: string;
  textAssamese?: string;
  tafsirSummary?: string;
  deepTafsir?: DeepTafsir;
  relatedHadith?: RelatedHadith;
  audioUrl?: string;
  juz?: number;
}

export interface SurahDetail extends SurahMeta {
  bismillahPre?: boolean;
  ayahs: Ayah[];
}

export interface AudioBookmark {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  timestampSeconds: number;
  reciterId: string;
  reciterName: string;
  note: string;
  createdAt: string;
}

export interface LastReadPosition {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  updatedAt: string;
}

export interface DailyPrayers {
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
  tahajjud?: boolean;
  duha?: boolean;
}

export interface ImanDayRecord {
  date: string; // YYYY-MM-DD
  prayers: DailyPrayers;
  versesRead: number;
  dhikrCount: number;
  hadithsStudied: number;
  reflection: string;
  heartState?: 'peaceful' | 'seeking_forgiveness' | 'grateful' | 'reflective' | 'struggling';
  fasting?: boolean;
  charityDone?: boolean;
  salawatCount?: number;
}

export interface WaqfSignInfo {
  symbol: string;
  arabicName: string;
  name: string;
  ruleSimple: string; // The simplest one-line explanation
  instruction: string; // Practical guidance on what to do
  category: 'must_stop' | 'better_stop' | 'can_stop' | 'better_continue' | 'do_not_stop' | 'sajdah' | 'saktah';
  badgeColor: string;
}

export interface ReminderPreferences {
  namazAlerts: boolean;
  namazLeadMinutes: 0 | 5 | 10 | 15;
  selectedPrayers: {
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
    tahajjud: boolean;
  };
  dailyHadithAlert: boolean;
  dailyHadithTime: string; // HH:mm 24h
  dailyAyahAlert: boolean;
  dailyAyahTime: string; // HH:mm 24h
  specialEventReminders: boolean;
  specialEventTime: string; // HH:mm 24h
  soundChime: boolean;
}

export interface UserProfileData {
  name: string;
  dailyVerseGoal: number;
  dailyDhikrGoal?: number;
  dailyHadithGoal?: number;
  preferredReciter: string;
  arabicFontSize: number;
  translationFontSize: number;
  arabicGlowMode: 'gold' | 'emerald' | 'lunar' | 'off';
  glowIntensity: 'subtle' | 'intense';
  calligraphyFont: 'amiri' | 'scheherazade' | 'indopak';
  paperTheme?: 'light' | 'ivory' | 'obsidian' | 'midnight';
  showEnglish: boolean;
  showUrdu: boolean;
  showAssamese: boolean;
  showTafsir: boolean;
  readingLayout: 'cards' | 'paragraph' | 'thematic'; // 'paragraph' = pure Mushaf page sliding | 'thematic' = Thematic paragraph study with topic & question | 'cards' = verse cards
  mushafPageMode?: 'flip' | 'scroll';
  mushafFontSize: number; // Small, refined and readable font size for Mushaf mode (e.g. 21px)
  showTajweedSigns: boolean; // Highlights stopping rules & guidance
  favoriteSurahs: number[];
  lastRead: LastReadPosition;
  notificationsEnabled: boolean;
  notificationTimes: {
    fajr: string;
    dhuhr: string;
    asr: string;
    maghrib: string;
    isha: string;
    eveningReflection: string;
  };
  reminderPreferences?: ReminderPreferences;
  recitationLanguageMode?: RecitationLanguageMode;
  recitationLyricsLanguage?: RecitationLyricsLanguage;
  preferredUrduReciter?: string; // 'shamshad' | 'farhat'
  vocalClarityEnhancer?: boolean;
  ramadanPreviewMode?: boolean;
  ramadanPreviewDay?: number; // 1 to 30 when previewing Ramadan
}

export type RecitationLanguageMode =
  | 'arabic'
  | 'english'
  | 'urdu'
  | 'both'
  | 'arabic_english'
  | 'arabic_urdu';

export type RecitationLyricsLanguage = 'arabic' | 'english' | 'urdu' | 'assamese';

export interface Reciter {
  id: string;
  name: string;
  style: string;
  subfolder: string;
  language?: 'ar' | 'ur' | 'en';
}

export interface DownloadedSurahInfo {
  surahNumber: number;
  nameEnglish: string;
  nameArabic: string;
  ayahCount: number;
  downloadedAt: string;
  sizeKb: number;
  hasAudio: boolean;
}
