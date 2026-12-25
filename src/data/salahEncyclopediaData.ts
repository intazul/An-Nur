export type SalahCategoryId =
  | 'daily'
  | 'weekly_yearly'
  | 'voluntary'
  | 'occasions'
  | 'travel_illness'
  | 'funeral';

export interface DailyPrayerMatrixItem {
  id: string;
  name: string;
  arabicName: string;
  sunnahBefore: string;
  sunnahBeforeType: 'muakkadah' | 'ghair_muakkadah' | 'none';
  fard: string;
  sunnahAfter: string;
  nafl: string;
  witr?: string;
  totalTypical: string;
  recitationVolume: string;
  loudRakahs: string;
  timeWindow: string;
  hadithSource: string;
  keyNote: string;
}

export interface SalahTypeEntry {
  id: string;
  category: SalahCategoryId;
  title: string;
  arabicName: string;
  rulingLabel: string;
  rakahSummary: string;
  rakahBreakdown: { label: string; count: string; detail: string }[];
  timeWindow: string;
  frequencyOrWhen: string;
  recitationMode: string;
  recommendedSurahs: string;
  extraSpecialThings: string[];
  stepByStep: string[];
  hadithProof: string;
  hadithSource: string;
  schoolNotes: string;
  gradingNote?: string;
}

export type RecitationStage =
  | 'opening'
  | 'standing'
  | 'bowing_prostrating'
  | 'sitting_ending'
  | 'qunut_janazah'
  | 'after_salah';

export interface SalahRecitationItem {
  id: string;
  stage: RecitationStage;
  title: string;
  positionLabel: string;
  repeatLabel: string;
  arabic: string;
  transliteration: string;
  translation: string;
  hadithSource: string;
  extraNote?: string;
}

export interface RuleCardItem {
  title: string;
  arabic?: string;
  summary: string;
  points: string[];
  source?: string;
}

export interface SalahRulesSection {
  id: string;
  title: string;
  subtitle: string;
  items: RuleCardItem[];
}

export type PostureShapeKey =
  | 'standing'
  | 'hands_folded'
  | 'bowing'
  | 'rising'
  | 'prostrating'
  | 'sitting'
  | 'salam';

export interface SahihPostureStep {
  stepNumber: number;
  postureKey: PostureShapeKey;
  title: string;
  arabicTitle: string;
  isCompulsory: boolean;
  rulingLabel: string;
  whenSaid: string;
  postureDetails: string;
  whatToSayArabic: string;
  whatToSayTransliteration: string;
  whatToSayMeaning: string;
  allHadithReferences: string[];
  linkedDuaIds?: string[];
}

export interface WuduVerticalStep {
  stepNumber: number;
  title: string;
  arabicTitle: string;
  isCompulsory: boolean;
  rulingLabel: string;
  arabicDua?: string;
  transliteration?: string;
  duaMeaning?: string;
  instruction: string;
  references: string[];
}

export const SALAH_CATEGORIES: { id: SalahCategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Types' },
  { id: 'daily', label: 'Daily & Night' },
  { id: 'weekly_yearly', label: 'Jumu‘ah & Eid' },
  { id: 'voluntary', label: 'Sunnah & Nafl' },
  { id: 'occasions', label: 'Special Occasions' },
  { id: 'travel_illness', label: 'Travel & Illness' },
  { id: 'funeral', label: 'Janazah' },
];

export const RECITATION_STAGES: { id: RecitationStage | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'opening', label: 'Opening' },
  { id: 'standing', label: 'Standing' },
  { id: 'bowing_prostrating', label: 'Ruku‘ & Sujud' },
  { id: 'sitting_ending', label: 'Tashahhud & Salam' },
  { id: 'qunut_janazah', label: 'Qunut & Janazah' },
  { id: 'after_salah', label: 'After Salah' },
];

export const RAWATIB_12_SUMMARY = {
  title: 'The 12 Confirmed Sunnah Rawatib',
  arabicQuote: 'مَنْ صَلَّى ثِنْتَيْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ',
  translation:
    '“Whoever prays twelve rak‘ahs of voluntary prayer in a day and night, a house will be built for him in Paradise because of them.”',
  source: 'Sahih Muslim 728',
  breakdown: [
    { prayer: 'Fajr', rakahs: '2 before', note: 'Most emphasized Sunnah of the day' },
    { prayer: 'Dhuhr', rakahs: '4 before + 2 after', note: 'Or 2 before + 2 after in some reports' },
    { prayer: 'Maghrib', rakahs: '2 after', note: 'Prayed calmly after the 3 Fard' },
    { prayer: 'Isha', rakahs: '2 after', note: 'Followed by Witr before dawn' },
  ],
};

export const DAILY_PRAYER_MATRIX: DailyPrayerMatrixItem[] = [
  {
    id: 'fajr',
    name: 'Fajr',
    arabicName: 'صَلَاةُ الْفَجْرِ',
    sunnahBefore: '2 Mu’akkadah',
    sunnahBeforeType: 'muakkadah',
    fard: '2',
    sunnahAfter: '—',
    nafl: '—',
    totalTypical: '4',
    recitationVolume: 'Loud (Jahri)',
    loudRakahs: 'Both Fard rak‘ahs aloud',
    timeWindow: 'True dawn (Subh Sadiq) until sunrise',
    hadithSource: 'Sahih Muslim 725',
    keyNote:
      'The 2 Sunnah before Fajr are better than the world and everything in it. Recite lightly (Al-Kafirun & Al-Ikhlas).',
  },
  {
    id: 'dhuhr',
    name: 'Dhuhr',
    arabicName: 'صَلَاةُ الظُّهْرِ',
    sunnahBefore: '4 Mu’akkadah',
    sunnahBeforeType: 'muakkadah',
    fard: '4',
    sunnahAfter: '2 Mu’akkadah',
    nafl: '2 optional',
    totalTypical: '10–12',
    recitationVolume: 'Silent (Sirri)',
    loudRakahs: 'All 4 Fard rak‘ahs silently',
    timeWindow: 'After solar zenith until Asr shadow begins',
    hadithSource: 'Sahih Muslim 728 · Abu Dawud 1269',
    keyNote:
      'In Jumu‘ah congregational prayer, Dhuhr is replaced by 2 Fard rak‘ahs aloud preceded by two sermons (Khutbahs).',
  },
  {
    id: 'asr',
    name: 'Asr',
    arabicName: 'صَلَاةُ الْعَصْرِ',
    sunnahBefore: '4 Ghair Mu’akkadah',
    sunnahBeforeType: 'ghair_muakkadah',
    fard: '4',
    sunnahAfter: '—',
    nafl: '—',
    totalTypical: '4–8',
    recitationVolume: 'Silent (Sirri)',
    loudRakahs: 'All 4 Fard rak‘ahs silently',
    timeWindow: 'Shadow 1× (Shafi‘i/Maliki/Hanbali) or 2× (Hanafi) until sunset',
    hadithSource: 'Jami‘ at-Tirmidhi 430 · Sahih Muslim 627',
    keyNote:
      '“May Allah have mercy on the one who prays four rak‘ahs before Asr.” No voluntary Salah after Asr until Maghrib.',
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    arabicName: 'صَلَاةُ الْمَغْرِبِ',
    sunnahBefore: '2 brief (optional)',
    sunnahBeforeType: 'ghair_muakkadah',
    fard: '3',
    sunnahAfter: '2 Mu’akkadah',
    nafl: '2 optional',
    totalTypical: '5–7',
    recitationVolume: 'Loud then Silent',
    loudRakahs: 'First 2 aloud, 3rd silent',
    timeWindow: 'Sunset until red twilight (Shafaq) disappears',
    hadithSource: 'Sahih al-Bukhari 1183 · Muslim 728',
    keyNote:
      'Short first 2 rak‘ahs when pressed, or medium surahs on occasion. Do not delay Maghrib unnecessarily.',
  },
  {
    id: 'isha',
    name: 'Isha',
    arabicName: 'صَلَاةُ الْعِشَاءِ',
    sunnahBefore: '4 Ghair Mu’akkadah',
    sunnahBeforeType: 'ghair_muakkadah',
    fard: '4',
    sunnahAfter: '2 Mu’akkadah',
    nafl: '2 optional',
    witr: '3 (or 1/5/7/9/11)',
    totalTypical: '9–17',
    recitationVolume: 'Loud then Silent',
    loudRakahs: 'First 2 aloud, last 2 silent',
    timeWindow: 'Twilight disappears until Fajr (best before midnight)',
    hadithSource: 'Sahih Muslim 728 · Sahih al-Bukhari 990',
    keyNote:
      'Witr closes the night’s prayers. In Hanafi fiqh Witr is Wajib (3 rak‘ahs, 1 Salam); in majority schools it is Sunnah Mu’akkadah.',
  },
];

export const ALL_SALAH_TYPES: SalahTypeEntry[] = [
  // ─── DAILY & NIGHT ──────────────────────────────────────────────────────────
  {
    id: 'fajr',
    category: 'daily',
    title: 'Salat al-Fajr (Dawn)',
    arabicName: 'صَلَاةُ الْفَجْرِ',
    rulingLabel: 'Fard ‘Ayn',
    rakahSummary: '2 Sunnah + 2 Fard',
    rakahBreakdown: [
      { label: 'Sunnah Before', count: '2', detail: 'Sunnah Mu’akkadah — brief recitation recommended' },
      { label: 'Fard', count: '2', detail: 'Loud recitation in both rak‘ahs (Fatihah + Surah)' },
    ],
    timeWindow: 'From true dawn (Subh Sadiq) until just before sunrise',
    frequencyOrWhen: 'Daily — first prayer of the day',
    recitationMode: 'Loud (Jahri) in Fard; silent in Sunnah',
    recommendedSurahs:
      'Sunnah: Al-Kafirun (109) & Al-Ikhlas (112). Fard: longer Mufassal surahs (e.g., Qaf to Ad-Duha); on Friday morning: As-Sajdah (32) & Al-Insan (76).',
    extraSpecialThings: [
      'Reciting Surah Al-Fajr Sunnah swiftly is Sunnah: Al-Kafirun in the 1st and Al-Ikhlas in the 2nd (Sahih Muslim 726).',
      'Prophetic reminder: “The two rak‘ahs of Fajr are better than the world and all that is in it.” (Sahih Muslim 725).',
      'Shafi‘i school recites Dua al-Qunut during I‘tidal of the 2nd Fard rak‘ah.',
      'No voluntary nafl is prayed after Fajr Fard until the sun has fully risen (approx. 15–20 min after sunrise).',
      'In the Adhan for Fajr, the caller adds: “As-salatu khayrun minan-nawm” (Prayer is better than sleep) twice.',
    ],
    stepByStep: [
      'Pray 2 brief Sunnah rak‘ahs with quiet recitation before joining the congregation.',
      'If arriving late for Jama‘ah and fear missing the Fard, join Fard directly and make up the 2 Sunnah after sunrise (or right after Fard per Shafi‘i/Hanbali).',
      'Perform 2 Fard rak‘ahs aloud (Al-Fatihah + Surah in both), followed by Tashahhud, Durood, Dua, and Salam.',
      'Stay seated for morning Adhkar and Ishraq if desired until sunrise passes.',
    ],
    hadithProof:
      '“Whoever prays the dawn prayer in congregation, he is under the protection of Allah.”',
    hadithSource: 'Sahih Muslim 657 · Sahih Muslim 725',
    schoolNotes:
      'Hanafi: Qunut is not read in Fajr; recommended to pray Fajr when dawn light brightens slightly (Isfar) while leaving time. Shafi‘i/Maliki/Hanbali: best prayed early in the twilight (Taghlis); Shafi‘i reads Qunut in Fajr.',
  },
  {
    id: 'dhuhr',
    category: 'daily',
    title: 'Salat ad-Dhuhr (Noon)',
    arabicName: 'صَلَاةُ الظُّهْرِ',
    rulingLabel: 'Fard ‘Ayn',
    rakahSummary: '4 Sunnah + 4 Fard + 2 Sunnah (+ 2 Nafl)',
    rakahBreakdown: [
      { label: 'Sunnah Before', count: '4', detail: 'Sunnah Mu’akkadah (one unit of 4 in Hanafi; 2+2 in majority)' },
      { label: 'Fard', count: '4', detail: 'Silent recitation — Surah added in first 2 rak‘ahs only' },
      { label: 'Sunnah After', count: '2', detail: 'Sunnah Mu’akkadah (confirmed Rawatib)' },
      { label: 'Extra Nafl', count: '2', detail: 'Recommended optional (total 4 after Fard)' },
    ],
    timeWindow: 'When the sun passes its zenith (Zawal) until Asr time begins',
    frequencyOrWhen: 'Daily except Friday (replaced by Jumu‘ah for those attending)',
    recitationMode: 'Silent (Sirri) in all rak‘ahs (Imam & follower)',
    recommendedSurahs:
      'Longer/middle Mufassal surahs in the first 2 Fard rak‘ahs (e.g., Al-A‘la, Al-Ghashiyah, Ash-Shams).',
    extraSpecialThings: [
      'First two rak‘ahs of Fard: Al-Fatihah + additional Surah. Last two rak‘ahs: Al-Fatihah only.',
      'In very intense summer heat, the Prophet ﷺ advised slightly delaying Dhuhr to cool down (Ibrad — Sahih al-Bukhari 536).',
      'Four rak‘ahs before and four after Dhuhr carry a special promise of protection from the Hellfire (Tirmidhi 428).',
      'No prayer should be started at the exact zenith (Zawal) — wait a few minutes until the sun clearly declines.',
    ],
    stepByStep: [
      'Pray 4 Sunnah before Dhuhr (Hanafi: one 4-rak‘ah prayer with Tashahhud in middle; Shafi‘i/Hanbali: two separate 2-rak‘ah prayers).',
      'Stand for 4 Fard rak‘ahs silently: Fatihah + Surah in rak‘ahs 1–2; middle Tashahhud after 2nd; Fatihah only in rak‘ahs 3–4; full Tashahhud + Durood + Dua + Salam.',
      'Conclude with 2 confirmed Sunnah rak‘ahs (and 2 optional Nafl for 4 after total).',
    ],
    hadithProof:
      '“Whoever maintains four rak‘ahs before Dhuhr and four after it, Allah will forbid the Fire to him.”',
    hadithSource: 'Sahih Muslim 728 · Jami‘ at-Tirmidhi 428',
    schoolNotes:
      'Hanafi counts 4 before Dhuhr as one continuous Sunnah Mu’akkadah prayer. Shafi‘i & Hanbali emphasize praying them as 2 + 2 with Salam between each pair.',
  },
  {
    id: 'asr',
    category: 'daily',
    title: 'Salat al-‘Asr (Afternoon)',
    arabicName: 'صَلَاةُ الْعَصْرِ',
    rulingLabel: 'Fard ‘Ayn',
    rakahSummary: '4 Sunnah (Optional) + 4 Fard',
    rakahBreakdown: [
      { label: 'Sunnah Before', count: '4', detail: 'Ghair Mu’akkadah (encouraged, prayed as 2+2 or 4)' },
      { label: 'Fard', count: '4', detail: 'Silent recitation — Surah in first 2 rak‘ahs only' },
    ],
    timeWindow: 'When an object’s shadow equals its length (1× or 2×) until sunset',
    frequencyOrWhen: 'Daily — widely recognized as the “Middle Prayer” (Salat al-Wusta)',
    recitationMode: 'Silent (Sirri) in all 4 Fard rak‘ahs',
    recommendedSurahs:
      'Middle/short Mufassal surahs (e.g., Al-Layl, Ad-Duha, Al-Bayyinah, Al-Qadr).',
    extraSpecialThings: [
      'Guarding Asr carries immense weight: missing it deliberately ruins one’s deeds (Sahih al-Bukhari 553).',
      'Angels of the day and night meet and gather during Fajr and Asr prayers (Sahih al-Bukhari 555).',
      'No voluntary (Nafl) Salah is prayed after finishing Asr Fard until the sun sets.',
      'Make time for Evening Adhkar right after Asr.',
    ],
    stepByStep: [
      'Optionally pray 4 gentle rak‘ahs before Asr (two pairs of 2, or 4 together).',
      'Perform 4 Fard rak‘ahs silently (Fatihah + Surah in 1–2; middle Tashahhud; Fatihah only in 3–4; full sitting + Salam).',
      'Recite post-Salah Adhkar without adding extra Nafl rak‘ahs afterward.',
    ],
    hadithProof:
      '“Whoever prays the two cool prayers (Fajr and Asr) will enter Paradise.”',
    hadithSource: 'Sahih al-Bukhari 574 · Jami‘ at-Tirmidhi 430',
    schoolNotes:
      'Shadow rule: Shafi‘i, Maliki, Hanbali start Asr when shadow = 1× object length; Hanafi starts when shadow = 2× object length (both valid scholarly views).',
  },
  {
    id: 'maghrib',
    category: 'daily',
    title: 'Salat al-Maghrib (Sunset)',
    arabicName: 'صَلَاةُ الْمَغْرِبِ',
    rulingLabel: 'Fard ‘Ayn',
    rakahSummary: '3 Fard + 2 Sunnah (+ 2 Nafl)',
    rakahBreakdown: [
      { label: 'Before Fard', count: '0–2', detail: 'Brief 2 rak‘ahs optional in Shafi‘i/Hanbali; Hanafi goes straight to Fard' },
      { label: 'Fard', count: '3', detail: 'First 2 aloud with Surah; 3rd silent (Fatihah only)' },
      { label: 'Sunnah After', count: '2', detail: 'Sunnah Mu’akkadah (confirmed Rawatib)' },
      { label: 'Extra Nafl', count: '2–6', detail: 'Optional Awwabin prayers between Maghrib & Isha' },
    ],
    timeWindow: 'Immediately after sunset until twilight glow fades',
    frequencyOrWhen: 'Daily — first prayer of the new Islamic night',
    recitationMode: 'Loud in rak‘ahs 1–2; silent in rak‘ah 3',
    recommendedSurahs:
      'Short Mufassal surahs (e.g., At-Tin, Al-Qari‘ah, Al-Kawthar, Al-Ikhlas); occasionally longer (At-Tur, Al-Mursalat).',
    extraSpecialThings: [
      'Always pray Maghrib promptly after sunset; do not delay until stars become dense.',
      'Maghrib is the unique daytime-to-night odd-numbered Fard prayer (3 rak‘ahs — “Witr of the day”).',
      'First sitting after the 2nd rak‘ah contains Tashahhud only (no Durood in Hanafi/Shafi‘i).',
    ],
    stepByStep: [
      'Stand promptly after sunset Adhan for 3 Fard rak‘ahs.',
      'Rak‘ahs 1 & 2: aloud (Fatihah + Surah). Sit after 2nd for Tashahhud only.',
      'Rak‘ah 3: rise silently, recite Al-Fatihah only, complete Ruku‘ & Sujud.',
      'Final sitting: Tashahhud + Durood Ibrahim + Pre-Salam Dua + Salam.',
      'Pray 2 confirmed Sunnah rak‘ahs calmly afterward.',
    ],
    hadithProof:
      '“My Ummah will remain upon the natural way (Fitrah) as long as they do not delay Maghrib until the stars appear thickly.”',
    hadithSource: 'Sunan Abi Dawud 418 · Sahih al-Bukhari 561',
    schoolNotes:
      'Hanafi avoids extra prayer between Adhan and Iqamah of Maghrib to preserve promptness. Shafi‘i and Hanbali allow 2 quick rak‘ahs if time allows.',
  },
  {
    id: 'isha',
    category: 'daily',
    title: 'Salat al-‘Isha (Night)',
    arabicName: 'صَلَاةُ الْعِشَاءِ',
    rulingLabel: 'Fard ‘Ayn',
    rakahSummary: '4 Sunnah (opt.) + 4 Fard + 2 Sunnah (+ 2 Nafl) + Witr',
    rakahBreakdown: [
      { label: 'Sunnah Before', count: '4', detail: 'Ghair Mu’akkadah (optional voluntary)' },
      { label: 'Fard', count: '4', detail: 'First 2 aloud with Surah; last 2 silent (Fatihah only)' },
      { label: 'Sunnah After', count: '2', detail: 'Sunnah Mu’akkadah (confirmed Rawatib)' },
      { label: 'Extra Nafl', count: '2', detail: 'Optional before Witr' },
      { label: 'Witr', count: '3', detail: 'Prayed after Isha before dawn (1/3/5/7/9/11 in Sunnah)' },
    ],
    timeWindow: 'After twilight disappears until Fajr (best before Islamic midnight)',
    frequencyOrWhen: 'Daily — final Fard prayer of the day',
    recitationMode: 'Loud in rak‘ahs 1–2; silent in rak‘ahs 3–4',
    recommendedSurahs:
      'Middle Mufassal surahs (e.g., Ash-Shams, Al-Buruj, At-Tariq, Al-Bara’ah excerpts).',
    extraSpecialThings: [
      'Praying Isha in congregation carries the reward of standing half the night; adding Fajr in congregation equals the entire night (Sahih Muslim 656).',
      'Disliked to engage in pointless conversation after Isha unless for knowledge, family, or need.',
      'Witr may be prayed immediately after Isha if unsure of waking before Fajr, or delayed to the last third of the night if confident.',
    ],
    stepByStep: [
      'Optionally pray 4 gentle Sunnah rak‘ahs before Fard.',
      'Perform 4 Fard rak‘ahs: first 2 aloud (Fatihah + Surah); middle Tashahhud; last 2 silent (Fatihah only); final sitting + Salam.',
      'Pray 2 confirmed Sunnah rak‘ahs (and optional 2 Nafl).',
      'Conclude with Witr (if sleeping early) or leave Witr for after Tahajjud.',
    ],
    hadithProof:
      '“Whoever prays Isha in congregation, it is as if he stood for half the night; whoever prays Fajr in congregation, it is as if he stood the entire night.”',
    hadithSource: 'Sahih Muslim 656',
    schoolNotes:
      'Recommended time extends to the first half of the night (Islamic midnight = midpoint between Maghrib and Fajr).',
  },
  {
    id: 'witr',
    category: 'daily',
    title: 'Salat al-Witr (Odd Night Prayer)',
    arabicName: 'صَلَاةُ الْوِتْرِ',
    rulingLabel: 'Wajib (Hanafi) · Sunnah Mu’akkadah (Majority)',
    rakahSummary: '3 Rak‘ahs (also valid: 1, 5, 7, 9, or 11)',
    rakahBreakdown: [
      { label: 'Hanafi Form', count: '3', detail: 'One continuous 3-rak‘ah prayer, sitting after 2nd, Qunut before Ruku‘ in 3rd' },
      { label: 'Majority (2+1)', count: '2 + 1', detail: '2 rak‘ahs with Salam + 1 odd rak‘ah; Qunut after Ruku‘ in last rak‘ah' },
      { label: 'Single Odd', count: '1', detail: 'Minimum valid Witr in Shafi‘i, Maliki, Hanbali schools' },
    ],
    timeWindow: 'After Isha Fard (and its Sunnah) until true dawn (Fajr)',
    frequencyOrWhen: 'Every night — final prayer of the night',
    recitationMode: 'Silent individually; loud in Ramadan congregation',
    recommendedSurahs:
      '1st rak‘ah: Al-A‘la (87) · 2nd: Al-Kafirun (109) · 3rd: Al-Ikhlas (112) (Abu Dawud 1423).',
    extraSpecialThings: [
      'Recite Dua al-Qunut in the final rak‘ah (raised hands before Ruku‘ in Hanafi; after rising from Ruku‘ in Shafi‘i/Hanbali).',
      'After Salam say: “Subhanal-Malikil-Quddus” 3 times, elongating the voice on the 3rd (Abu Dawud 1430).',
      'Never pray two Witrs in a single night (“La witran fi laylah” — Abu Dawud 1439).',
      'If praying Tahajjud after already praying Witr, simply pray Tahajjud in pairs of 2 without repeating Witr.',
    ],
    stepByStep: [
      'Hanafi (3 connected): Fatihah + Surah in all 3 rak‘ahs. Sit after 2nd for Tashahhud only. In 3rd after Surah, raise hands saying “Allahu Akbar”, fold hands, recite Dua al-Qunut, then Ruku‘, Sujud, final sitting, and Salam.',
      'Majority (2 + 1): Pray 2 rak‘ahs (Al-A‘la & Al-Kafirun) and say Salam. Stand for 1 rak‘ah (Fatihah + Al-Ikhlas), do Ruku‘, rise saying “Sami‘Allahu liman hamidah”, raise hands for Qunut, then Sujud, Tashahhud, and Salam.',
      'After finishing, say “Subhanal-Malikil-Quddus” three times.',
    ],
    hadithProof:
      '“Make Witr the last of your prayers at night.” · “Allah is One (Witr) and He loves what is odd.”',
    hadithSource: 'Sahih al-Bukhari 998 · Sahih Muslim 2677',
    schoolNotes:
      'Hanafi treats Witr as Wajib (mandatory, missed Witr requires Qaza) and says Takbir + Qunut before Ruku‘. Shafi‘i, Maliki, Hanbali hold it Sunnah Mu’akkadah; Maliki discourages Qunut in Witr except optional practices; Hanbali/Shafi‘i read Qunut after Ruku‘.',
  },
  {
    id: 'tahajjud',
    category: 'daily',
    title: 'Tahajjud & Qiyam al-Layl',
    arabicName: 'صَلَاةُ التَّهَجُّدِ',
    rulingLabel: 'Highly Emphasized Sunnah',
    rakahSummary: '2 to 8 Rak‘ahs (in pairs of 2) + Witr (total up to 11)',
    rakahBreakdown: [
      { label: 'Pairs of 2', count: '2+2+2+2', detail: 'Salat al-Layl mathna mathna — Salam after every 2 rak‘ahs' },
      { label: 'Seal with Witr', count: '1 or 3', detail: 'Prophet ﷺ routinely prayed 11 (or 13) rak‘ahs total' },
    ],
    timeWindow: 'After waking from sleep at night; best in the final third before Fajr',
    frequencyOrWhen: 'Nightly or as often as able (most rewarded voluntary prayer)',
    recitationMode: 'Moderate / quietly aloud when alone',
    recommendedSurahs:
      'Any memorized portion of the Qur’an — prolonged Ruku‘, Sujud, and standing with deep reflection.',
    extraSpecialThings: [
      'True Tahajjud follows at least a short nap after Isha; Qiyam al-Layl includes night prayer even before sleeping.',
      'Final third of the night is the divine hour when supplications are answered (Sahih al-Bukhari 1145).',
      'Wake gently, wipe the face, recite the last 10 verses of Surah Aal ‘Imran (3:190–200), use Siwak/brush, make Wudu.',
      'The Prophet ﷺ sometimes started with 2 very light rak‘ahs before lengthening the next prayers (Sahih Muslim 768).',
    ],
    stepByStep: [
      'Wake in the final third of the night, perform calm Wudu.',
      'Optionally start with 2 light opening rak‘ahs.',
      'Pray in sets of 2 rak‘ahs (2, 4, 6, or 8) with heartfelt, unhurried recitation and long Sujud filled with personal Dua.',
      'Conclude the night with Witr (if not prayed earlier after Isha).',
    ],
    hadithProof:
      '“The best prayer after the obligatory prayers is the night prayer.”',
    hadithSource: 'Sahih Muslim 1163 · Sahih al-Bukhari 1147',
    schoolNotes:
      'All schools agree night prayer is offered 2 rak‘ahs at a time (“mathna mathna” — Bukhari 990), with flexibility in total count.',
  },

  // ─── WEEKLY & YEARLY ────────────────────────────────────────────────────────
  {
    id: 'jumuah',
    category: 'weekly_yearly',
    title: 'Salat al-Jumu‘ah (Friday)',
    arabicName: 'صَلَاةُ الْجُمُعَةِ',
    rulingLabel: 'Fard ‘Ayn (Men) · Recommended (Women at Home)',
    rakahSummary: '4 Sunnah + 2 Fard (w/ Khutbah) + 4 Sunnah (+ 2)',
    rakahBreakdown: [
      { label: 'Sunnah Before', count: '4', detail: 'Before the Khutbah (Tahiyyat al-Masjid 2 if arriving during sermon in majority)' },
      { label: 'Two Khutbahs', count: 'Sermon', detail: 'Replaces 2 rak‘ahs of Dhuhr — listen in complete silence' },
      { label: 'Fard', count: '2', detail: 'Prayed aloud in congregation led by the Imam' },
      { label: 'Sunnah After', count: '4 (or 2)', detail: '4 in mosque (Sahih Muslim 881) or 2 at home' },
    ],
    timeWindow: 'Dhuhr time window every Friday (replaces Dhuhr for attendees)',
    frequencyOrWhen: 'Every Friday (Yawm al-Jumu‘ah)',
    recitationMode: 'Loud (Jahri) in both Fard rak‘ahs',
    recommendedSurahs:
      'Al-Jumu‘ah (62) & Al-Munafiqun (63), OR Al-A‘la (87) & Al-Ghashiyah (88) (Sahih Muslim 878–879).',
    extraSpecialThings: [
      'Take Ghusl (full bath), apply perfume, wear cleanest clothes, arrive early, and clip nails.',
      'Recite Surah Al-Kahf (18) during Friday and send abundant Salawat upon Prophet Muhammad ﷺ.',
      'Absolute silence during the Khutbah — even telling someone “Be quiet” breaks your Friday reward (Sahih al-Bukhari 934).',
      'Watch for Sa‘at al-Istijabah (the golden hour of accepted Dua on Friday, especially the last hour before Maghrib).',
    ],
    stepByStep: [
      'Arrive early, pray Tahiyyat al-Masjid / 4 Qabliyah Sunnah before the Imam ascends the pulpit.',
      'Listen attentively to both Khutbahs; say brief personal Dua quietly when Imam sits between sermons.',
      'Stand for 2 Fard rak‘ahs aloud behind the Imam.',
      'After Salam, pray 4 Sunnah rak‘ahs in the mosque (2+2) or 2 Sunnah rak‘ahs if returning home.',
    ],
    hadithProof:
      '“When any of you finishes the Friday prayer, let him pray four rak‘ahs after it.”',
    hadithSource: 'Sahih Muslim 881 · Sahih al-Bukhari 934',
    schoolNotes:
      'If arriving while the Imam is already delivering the Khutbah: Shafi‘i/Hanbali instruct praying 2 brief Tahiyyat al-Masjid rak‘ahs; Hanafi/Maliki instruct sitting immediately to listen silently.',
  },
  {
    id: 'taraweeh',
    category: 'weekly_yearly',
    title: 'Salat at-Taraweeh (Ramadan)',
    arabicName: 'صَلَاةُ التَّرَاوِيحِ',
    rulingLabel: 'Sunnah Mu’akkadah (Ramadan Nights)',
    rakahSummary: '8 or 20 Rak‘ahs (in pairs of 2) + 3 Witr',
    rakahBreakdown: [
      { label: 'Pairs of 2', count: '8 or 20', detail: 'Prayed in sets of 2 with brief rest (Tarwihah) after every 4 rak‘ahs' },
      { label: 'Witr Jama‘ah', count: '3', detail: 'In Ramadan, Witr is also prayed aloud in congregation' },
    ],
    timeWindow: 'Every night of Ramadan after Isha Fard & Sunnah, before Fajr',
    frequencyOrWhen: 'Nightly throughout Ramadan',
    recitationMode: 'Loud (Jahri) in congregation',
    recommendedSurahs:
      'Traditional Sunnah Khatm: completing the entire Qur’an across the nights of Ramadan (approx. 1 Juz per night).',
    extraSpecialThings: [
      'The word “Taraweeh” comes from resting (“Tarwihah”) calmly after every 4 rak‘ahs to make Dhikr or silent Dua.',
      'Praying behind the Imam until he finishes completely records the reward of praying the ENTIRE night (Tirmidhi 806).',
      'Both 8 rak‘ahs (+3 Witr = 11) and 20 rak‘ahs (+3 Witr = 23) are valid historic practices of the Sunnah & rightly guided Caliphs.',
    ],
    stepByStep: [
      'Complete Isha Fard and its 2 Sunnah rak‘ahs first.',
      'Pray sets of 2 rak‘ahs aloud behind the Imam (or alone at home).',
      'Pause gently after every 4 rak‘ahs for quiet remembrance and breath.',
      'Finish the night with Witr prayed aloud in congregation (or delayed if waking for Tahajjud).',
    ],
    hadithProof:
      '“Whoever stands in prayer during Ramadan out of sincere faith and hoping for reward, his past sins will be forgiven.”',
    hadithSource: 'Sahih al-Bukhari 37 · Jami‘ at-Tirmidhi 806',
    schoolNotes:
      'Hanafi, Shafi‘i, and Hanbali generally pray 20 rak‘ahs in mosques (following ‘Umar ibn al-Khattab’s revival); Maliki tradition includes 36; 8 rak‘ahs (+3 Witr) follows Aisha’s report of the Prophet’s personal night count.',
  },
  {
    id: 'eid_fitr',
    category: 'weekly_yearly',
    title: 'Salat al-‘Id al-Fitr',
    arabicName: 'صَلَاةُ عِيدِ الْفِطْرِ',
    rulingLabel: 'Wajib (Hanafi) · Fard Kifayah / Sunnah Mu’akkadah',
    rakahSummary: '2 Rak‘ahs + Extra Takbirs (No Adhan or Iqamah)',
    rakahBreakdown: [
      { label: '1st Rak‘ah', count: '1', detail: 'Opening Takbir + extra Takbirs (3 in Hanafi; 7 in Shafi‘i/Maliki/Hanbali)' },
      { label: '2nd Rak‘ah', count: '1', detail: 'Extra Takbirs (3 after Surah in Hanafi; 5 before Fatihah in majority)' },
      { label: 'Khutbah', count: 'After', detail: 'Two Eid sermons delivered AFTER the 2 rak‘ahs' },
    ],
    timeWindow: 'After sunrise rises ~15–20 minutes (Ishraq) until just before Dhuhr zenith',
    frequencyOrWhen: '1st Shawwal (morning after Ramadan ends)',
    recitationMode: 'Loud (Jahri) — no Adhan or Iqamah',
    recommendedSurahs:
      'Al-A‘la (87) & Al-Ghashiyah (88), OR Qaf (50) & Al-Qamar (54) (Sahih Muslim 878, 891).',
    extraSpecialThings: [
      'NO Adhan, NO Iqamah, and NO Sunnah prayer prayed before or after Eid prayer at the Musalla.',
      'Eat an odd number of dates (1, 3, or 5) BEFORE leaving for Eid al-Fitr prayer (Sahih al-Bukhari 953).',
      'Pay Zakat al-Fitr BEFORE the Eid prayer begins.',
      'Take Ghusl, wear best clothes, use Miswak/perfume, go by one route and return by a different route reciting Takbirat.',
      'Takbir text: “Allahu Akbar, Allahu Akbar, La ilaha illallah, wallahu Akbar, Allahu Akbar, wa lillahil-hamd.”',
    ],
    stepByStep: [
      'Arrive early reciting the Takbirat softly along the way.',
      '1st Rak‘ah: Follow Imam’s extra Takbirs (Hanafi: Sana, then 3 extra Takbirs raising hands, fold on 3rd, then Fatihah + Surah. Shafi‘i/Hanbali: 7 extra Takbirs after opening Takbir before Fatihah).',
      'Complete Ruku‘ and two Sujuds normally.',
      '2nd Rak‘ah: (Hanafi: Fatihah + Surah first, then 3 extra Takbirs raising hands, 4th goes to Ruku‘. Shafi‘i/Hanbali: 5 extra Takbirs before Fatihah).',
      'Finish Tashahhud, Durood, Salam, then remain seated to listen to the 2 Eid Khutbahs.',
    ],
    hadithProof:
      '“The Messenger of Allah ﷺ would not go out on the day of al-Fitr until he had eaten some dates, and he ate an odd number.”',
    hadithSource: 'Sahih al-Bukhari 953 · Sahih Muslim 885',
    schoolNotes:
      'Extra Takbirs: Hanafi = 3 in 1st (before Fatihah) & 3 in 2nd (after Surah). Shafi‘i/Hanbali = 7 in 1st & 5 in 2nd (both before Fatihah). Maliki = 6 extra in 1st & 5 in 2nd.',
  },
  {
    id: 'eid_adha',
    category: 'weekly_yearly',
    title: 'Salat al-‘Id al-Adha',
    arabicName: 'صَلَاةُ عِيدِ الْأَضْحَى',
    rulingLabel: 'Wajib (Hanafi) · Fard Kifayah / Sunnah Mu’akkadah',
    rakahSummary: '2 Rak‘ahs + Extra Takbirs + Takbirat at-Tashriq',
    rakahBreakdown: [
      { label: '1st Rak‘ah', count: '1', detail: 'Opening Takbir + extra Takbirs (3 Hanafi / 7 Majority)' },
      { label: '2nd Rak‘ah', count: '1', detail: 'Extra Takbirs (3 after Surah Hanafi / 5 before Fatihah Majority)' },
      { label: 'Khutbah', count: 'After', detail: 'Two sermons after the prayer' },
    ],
    timeWindow: 'After sunrise rises ~15–20 minutes until before zenith (prayed earlier than Fitr for Qurbani)',
    frequencyOrWhen: '10th Dhu al-Hijjah (Festival of Sacrifice)',
    recitationMode: 'Loud (Jahri) — no Adhan or Iqamah',
    recommendedSurahs:
      'Al-A‘la (87) & Al-Ghashiyah (88), OR Qaf (50) & Al-Qamar (54).',
    extraSpecialThings: [
      'Unlike Eid al-Fitr, DO NOT eat before Eid al-Adha prayer — fast lightly until after the prayer (ideally breaking fast with Qurbani meat — Tirmidhi 542).',
      'Takbirat at-Tashriq: recite aloud (men) / softly (women) after EVERY Fard prayer from Fajr of 9th Dhu al-Hijjah until Asr of 13th Dhu al-Hijjah (23 prayers).',
      'Prayed slightly earlier than Eid al-Fitr to give families ample time for the Udhiyah/Qurbani sacrifice.',
      'Take one route to the prayer ground and return home via another route.',
    ],
    stepByStep: [
      'Take Ghusl, wear clean clothing, refrain from eating before prayer, walk reciting Takbir aloud.',
      'Pray 2 rak‘ahs following the Imam’s extra Takbirs exactly as in Eid al-Fitr.',
      'Remain seated for both Khutbahs reminding the community of Ibrahim’s (AS) devotion and charity.',
      'Greet loved ones: “Taqabbal Allahu minna wa minkum” (May Allah accept from us and from you).',
    ],
    hadithProof:
      '“The Prophet ﷺ would not eat on the day of al-Adha until he returned from the prayer, and he would eat from his sacrifice.”',
    hadithSource: 'Jami‘ at-Tirmidhi 542 · Sahih al-Bukhari 981',
    schoolNotes:
      'Same extra Takbir count difference as Eid al-Fitr. Takbir at-Tashriq after every Fard prayer is Wajib in Hanafi and Sunnah in majority schools during the Days of Tashriq.',
  },
  {
    id: 'laylatul_qadr',
    category: 'weekly_yearly',
    title: 'Laylatul Qadr Night Prayers',
    arabicName: 'صَلَاةُ لَيْلَةِ الْقَدْرِ',
    rulingLabel: 'Voluntary Night Devotion',
    rakahSummary: '2+2+2+2+... (No fixed number — focus on quality)',
    rakahBreakdown: [
      { label: 'Pairs of 2', count: 'Any even', detail: 'Most reward is in long standing, humble tears, and sincere Dua' },
      { label: 'Witr', count: '1 or 3', detail: 'Close the night before true dawn (Fajr)' },
    ],
    timeWindow: 'Last 10 nights of Ramadan — especially odd nights (21, 23, 25, 27, 29)',
    frequencyOrWhen: 'Ramadan final 10 nights, Maghrib to Fajr',
    recitationMode: 'Quietly aloud or silent with reflection',
    recommendedSurahs:
      'Surah Al-Qadr (97), Surah Ad-Dukhan, Al-Mulk, or slow recitation of your memorized Qur’an.',
    extraSpecialThings: [
      'No special fixed rak‘ah ritual exists — avoid fabricated formulas; follow standard Prophetic Qiyam (2 rak‘ahs at a time).',
      'Repeat the authentic Dua taught to Aisha (RA): “Allahumma innaka ‘afuwwun tuhibbul-‘afwa fa‘fu ‘anni” (Tirmidhi 3513).',
      'Worship during this single night exceeds 1,000 months (~83+ years) of devotion (Qur’an 97:3).',
    ],
    stepByStep: [
      'Perform Isha & Taraweeh in congregation, renew Wudu and intend sincere devotion.',
      'Divide the night across 2-rak‘ah Qiyam prayers, calm Qur’an reading, Istighfar, and charity.',
      'Repeat the Laylatul Qadr forgiveness Dua frequently between prayers and in Sujud.',
      'Conclude with Witr before Suhoor ends and Fajr in congregation.',
    ],
    hadithProof:
      '“Whoever stands in prayer on Laylatul Qadr out of faith and seeking reward, all his previous sins are forgiven.”',
    hadithSource: 'Sahih al-Bukhari 1901 · Jami‘ at-Tirmidhi 3513',
    schoolNotes:
      'All schools agree on keeping Qiyam in pairs of 2 rak‘ahs with heartfelt sincerity and avoiding unverified rak‘ah formulas.',
  },

  // ─── VOLUNTARY SUNNAH & NAFL ────────────────────────────────────────────────
  {
    id: 'duha',
    category: 'voluntary',
    title: 'Salat ad-Duha (Chasht / Forenoon)',
    arabicName: 'صَلَاةُ الضُّحَى',
    rulingLabel: 'Sunnah Mu’akkadah (Highly Encouraged)',
    rakahSummary: '2 to 8 Rak‘ahs (up to 12) in pairs of 2',
    rakahBreakdown: [
      { label: 'Minimum', count: '2', detail: 'Suffices as daily charity for all 360 joints of the body' },
      { label: 'Common Sunnah', count: '4–8', detail: 'Prophet ﷺ prayed 8 rak‘ahs at the Conquest of Makkah' },
      { label: 'Maximum cited', count: '12', detail: 'Prayed in sets of 2 rak‘ahs' },
    ],
    timeWindow: 'Begins ~20 min after sunrise until ~10 min before Dhuhr zenith (best when sun heats up)',
    frequencyOrWhen: 'Every morning / forenoon',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs:
      'Ash-Shams (91) & Ad-Duha (93), or Al-Kafirun (109) & Al-Ikhlas (112) — any surah is valid.',
    extraSpecialThings: [
      'Pays the daily charity (Sadaqah) owed by every single one of your 360 joints (Sahih Muslim 720).',
      'Best time is when the desert heat intensifies (Salat al-Awwabin — “when young camels feel the hot sand”, Muslim 748).',
      'Abu Hurayrah (RA) was personally advised by the Prophet ﷺ never to abandon 2 rak‘ahs of Duha until death (Bukhari 1178).',
    ],
    stepByStep: [
      'Wait until the sun has risen well above the horizon (~15–20 min after sunrise).',
      'Pray 2, 4, 6, or 8 rak‘ahs in pairs of 2 silently.',
      'Sit calmly after Salam and thank Allah for health, limbs, and daily provision.',
    ],
    hadithProof:
      '“Two rak‘ahs prayed in the forenoon (Duha) suffice for all of those (360 joints of charity).”',
    hadithSource: 'Sahih Muslim 720 · Sahih al-Bukhari 1178',
    schoolNotes:
      'Shafi‘i recommends max 8; Hanafi/Maliki allow up to 12 in sets of 2 or 4. All agree 2 rak‘ahs are sufficient.',
  },
  {
    id: 'ishraq',
    category: 'voluntary',
    title: 'Salat al-Ishraq (Post-Sunrise)',
    arabicName: 'صَلَاةُ الْإِشْرَاقِ',
    rulingLabel: 'Voluntary Sunnah (Nafl)',
    rakahSummary: '2 Rak‘ahs (after Fajr Dhikr until sunrise)',
    rakahBreakdown: [
      { label: 'Prayer', count: '2', detail: 'Prayed ~15–20 minutes after sunrise rises to spear-height' },
    ],
    timeWindow: 'Begins ~15–20 min after sunrise (when sunrise prohibition ends)',
    frequencyOrWhen: 'Daily — for those who remain in remembrance after Fajr',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs: 'Any surahs (commonly short Mufassal or Al-Kafirun & Al-Ikhlas).',
    extraSpecialThings: [
      'Carries the immense promise of a complete Hajj and ‘Umrah reward — “complete, complete, complete” (Tirmidhi 586).',
      'Requires sitting in your place of Fajr remembering Allah (Dhikr/Qur’an) until the sun rises before praying the 2 rak‘ahs.',
      'Scholars note Ishraq is the earliest portion of Salat ad-Duha.',
    ],
    stepByStep: [
      'Pray Fajr in congregation (or calmly on time at home).',
      'Remain seated remembering Allah, reading morning Adhkar or Qur’an until sunrise plus 15–20 minutes.',
      'Stand and pray 2 simple, grateful rak‘ahs.',
    ],
    hadithProof:
      '“Whoever prays Fajr in congregation, then sits remembering Allah until the sun rises, then prays two rak‘ahs, will have a reward like that of Hajj and ‘Umrah.”',
    hadithSource: 'Jami‘ at-Tirmidhi 586',
    schoolNotes:
      'Considered part of the Duha prayer time window across all four Sunni schools.',
  },
  {
    id: 'tahiyyat_masjid',
    category: 'voluntary',
    title: 'Tahiyyat al-Masjid (Greeting the Mosque)',
    arabicName: 'تَحِيَّةُ الْمَسْجِدِ',
    rulingLabel: 'Sunnah Mu’akkadah (Upon Entering)',
    rakahSummary: '2 Rak‘ahs (Before sitting down)',
    rakahBreakdown: [
      { label: 'Greeting', count: '2', detail: 'Must be performed BEFORE sitting down in any mosque' },
    ],
    timeWindow: 'Any permissible time when entering a mosque (even outside forbidden minutes)',
    frequencyOrWhen: 'Whenever entering a masjid with Wudu',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs: 'Keep them brief and respectful (e.g., Al-Kafirun & Al-Ikhlas).',
    extraSpecialThings: [
      'If you immediately join a Fard or Sunnah prayer upon entering, that prayer automatically fulfills Tahiyyat al-Masjid.',
      'Enter with your right foot saying: “Allahumma-ftah li abwaba rahmatik” (O Allah, open for me the gates of Your mercy).',
    ],
    stepByStep: [
      'Enter the mosque calmly with the right foot.',
      'Before sitting down, stand facing Qiblah and pray 2 light rak‘ahs.',
      'Only then sit to read Qur’an, attend a lesson, or wait for Jama‘ah.',
    ],
    hadithProof:
      '“When any one of you enters the mosque, let him not sit down until he has prayed two rak‘ahs.”',
    hadithSource: 'Sahih al-Bukhari 444 · Sahih Muslim 714',
    schoolNotes:
      'Shafi‘i permits praying Tahiyyat al-Masjid even during forbidden times because it has a direct cause (Sabab). Hanafi advises refraining during the 3 strict Makruh times (sunrise, zenith, sunset).',
  },
  {
    id: 'tahiyyat_wudu',
    category: 'voluntary',
    title: 'Tahiyyat al-Wudu (After Ablution)',
    arabicName: 'سُنَّةُ الْوُضُوءِ',
    rulingLabel: 'Voluntary Sunnah (Nafl)',
    rakahSummary: '2 Rak‘ahs (While ablution water is fresh)',
    rakahBreakdown: [
      { label: 'Gratitude', count: '2', detail: 'Prayed immediately after completing a mindful Wudu' },
    ],
    timeWindow: 'Immediately after Wudu (excluding the 3 strict forbidden times)',
    frequencyOrWhen: 'Whenever performing Wudu before any prayer or recitation',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs: 'Any short surahs recited with deep presence of heart.',
    extraSpecialThings: [
      'The famous virtue of Bilal ibn Rabah (RA): the Prophet ﷺ heard the sound of his footsteps ahead of him in Paradise because Bilal prayed 2 rak‘ahs after every Wudu (Sahih al-Bukhari 1149).',
      'Can be combined with Sunnah Rawatib or Tahiyyat al-Masjid with shared intention.',
    ],
    stepByStep: [
      'Complete Wudu carefully and recite the Shahadah after Wudu.',
      'Stand promptly and pray 2 focused, distraction-free rak‘ahs.',
    ],
    hadithProof:
      '“I heard the sound of your sandals in front of me in Paradise.” (Because Bilal never made Wudu without praying two rak‘ahs.)',
    hadithSource: 'Sahih al-Bukhari 1149 · Sahih Muslim 2458',
    schoolNotes: 'Universal Sunnah encouraged across all schools.',
  },
  {
    id: 'awwabin',
    category: 'voluntary',
    title: 'Salat al-Awwabin (Evening Return)',
    arabicName: 'صَلَاةُ الْأَوَّابِينَ',
    rulingLabel: 'Optional Nafl (Note on Grading)',
    rakahSummary: '6 Rak‘ahs (or 2–20) between Maghrib & Isha',
    rakahBreakdown: [
      { label: 'Pairs of 2', count: '2+2+2', detail: 'After Maghrib Fard & its 2 Sunnah (can include the 2 Sunnah as part of 6)' },
    ],
    timeWindow: 'Between Maghrib prayer and Isha time',
    frequencyOrWhen: 'Optional evening devotion',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs: 'Any short surahs or quiet Qur’an recitation.',
    extraSpecialThings: [
      'Authentic Sahih Muslim 748 actually applies the exact name “Salat al-Awwabin” to late Salat ad-Duha; praying voluntary rak‘ahs between Maghrib and Isha is good Nafl worship.',
      'Keep evening speech gentle and focused on Dhikr without overburdening yourself.',
    ],
    stepByStep: [
      'Finish Maghrib Fard (3) and its confirmed Sunnah (2).',
      'Optionally pray 2 or 4 more gentle rak‘ahs (2+2) quietly before Isha.',
    ],
    hadithProof:
      '“The Prophet ﷺ used to pray voluntary prayers between Maghrib and Isha.” (Sahih reports confirm general night-opening devotion.)',
    hadithSource: 'Jami‘ at-Tirmidhi 435 (weak chain noted) · Sahih Muslim 748',
    gradingNote:
      'The 6-rak‘ah “12 years of worship” report in Tirmidhi 435 has a weak narrator chain per classical Hadith scholars; however praying general Nafl between Maghrib and Isha is encouraged.',
    schoolNotes:
      'Hanafi includes the 2 Sunnah of Maghrib within the 6 rak‘ahs; others count 6 additional rak‘ahs.',
  },

  // ─── SPECIAL OCCASIONS ──────────────────────────────────────────────────────
  {
    id: 'istikharah',
    category: 'occasions',
    title: 'Salat al-Istikharah (Seeking Guidance)',
    arabicName: 'صَلَاةُ الْإِسْتِخَارَةِ',
    rulingLabel: 'Authentic Prophetic Sunnah',
    rakahSummary: '2 Rak‘ahs + Special Istikharah Dua',
    rakahBreakdown: [
      { label: 'Nafl Prayer', count: '2', detail: 'Two calm non-obligatory rak‘ahs' },
      { label: 'Dua', count: 'After Salam', detail: 'Recite the complete Prophetic Dua al-Istikharah naming your matter' },
    ],
    timeWindow: 'Any permissible time when facing an important permissible life decision',
    frequencyOrWhen: 'Whenever choosing marriage, career, relocation, purchase, or major halal step',
    recitationMode: 'Silent (Sirri) + heartfelt Dua afterward',
    recommendedSurahs:
      'Traditionally Al-Kafirun (109) in 1st & Al-Ikhlas (112) in 2nd (though any surahs are completely valid).',
    extraSpecialThings: [
      'You DO NOT need to wait for a dream — Istikharah works by Allah opening ease/doors toward what is best and placing gentle peace in your heart.',
      'Recite the Dua mentioning the exact decision where it says “hadhal-amr” (this matter).',
      'Start the Dua with praising Allah and sending Salawat on Prophet Muhammad ﷺ, and end the same way.',
      'You may repeat Istikharah up to 7 times if still uncertain, alongside wise consultation (Istisharah).',
    ],
    stepByStep: [
      'Make fresh Wudu and keep your heart open (do not rigidly pre-decide before asking Allah).',
      'Pray 2 standard Nafl rak‘ahs cleanly and say Salam.',
      'Raise hands and recite Dua al-Istikharah (Bukhari 1162), naming your exact matter.',
      'Take practical steps forward trusting Allah to turn you toward what is truly best in Dunya & Akhirah.',
    ],
    hadithProof:
      '“The Messenger of Allah ﷺ used to teach us Istikharah in all matters just as he taught us a Surah from the Qur’an.”',
    hadithSource: 'Sahih al-Bukhari 1162',
    schoolNotes:
      'All four schools agree Istikharah is 2 rak‘ahs + the authentic Dua after Salam (it can also be said before Salam in Hanbali/some Shafi‘i opinions).',
  },
  {
    id: 'tawbah',
    category: 'occasions',
    title: 'Salat at-Tawbah (Repentance)',
    arabicName: 'صَلَاةُ التَّوْبَةِ',
    rulingLabel: 'Authentic Sunnah Upon Slipping',
    rakahSummary: '2 Rak‘ahs + Sincere Istighfar',
    rakahBreakdown: [
      { label: 'Repentance', count: '2', detail: 'Prayed immediately after purifying oneself with Wudu' },
    ],
    timeWindow: 'Immediately upon regretting any sin (outside the 3 strict forbidden times)',
    frequencyOrWhen: 'Whenever asking Allah to erase a mistake or major sin',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs: 'Any surahs; reflect on mercy verses (e.g., Az-Zumar 39:53).',
    extraSpecialThings: [
      'True Tawbah has 3 conditions: stop the sin immediately, feel genuine regret, and resolve firmly never to return to it (plus restoring rights if another person was wronged).',
      'Follow the prayer with Sayyid al-Istighfar and abundant “Astaghfirullahal-‘Azim”.',
    ],
    stepByStep: [
      'Stop the sin and feel sincere remorse in your heart.',
      'Make an exceptionally careful, calm Wudu.',
      'Pray 2 humble rak‘ahs (prolong Sujud speaking directly to Allah).',
      'After Salam, ask Allah earnestly for complete forgiveness and renewed steadfastness.',
    ],
    hadithProof:
      '“There is no servant who commits a sin, then purifies himself well, stands and prays two rak‘ahs, and asks Allah for forgiveness, except that Allah forgives him.”',
    hadithSource: 'Sunan Abi Dawud 1521 · Jami‘ at-Tirmidhi 406 (Sahih)',
    schoolNotes:
      'Unanimously encouraged across all schools of thought.',
  },
  {
    id: 'hajah',
    category: 'occasions',
    title: 'Salat al-Hajah (Prayer of Need)',
    arabicName: 'صَلَاةُ الْحَاجَةِ',
    rulingLabel: 'Recommended Devotional Practice',
    rakahSummary: '2 Rak‘ahs + Praise, Salawat & Need Dua',
    rakahBreakdown: [
      { label: 'Nafl Prayer', count: '2', detail: 'Two focused rak‘ahs (some Hanafi scholars allow up to 4 or 12)' },
    ],
    timeWindow: 'Any permissible time — especially the last third of the night',
    frequencyOrWhen: 'When facing hardship, illness, financial strain, exams, or urgent lawful need',
    recitationMode: 'Silent (Sirri) + heartfelt personal Dua',
    recommendedSurahs: 'Ayat al-Kursi (2:255) / Al-Ikhlas (112) or any heartfelt portion.',
    extraSpecialThings: [
      'Never ask Allah with haste; first praise Allah richly, send Salawat on the Prophet ﷺ, then present your specific need humbly.',
      'Include the supplication: “La ilaha illallahul-Halimul-Karim, Subhanallahi Rabbil-‘Arshil-‘Azim, Al-hamdulillahi Rabbil-‘Alamin...”',
    ],
    stepByStep: [
      'Perform fresh Wudu carefully.',
      'Pray 2 calm, focused rak‘ahs seeking Allah’s aid.',
      'After Salam, praise Allah, send blessings on the Prophet ﷺ, recite Dua al-Hajah, and ask for your specific lawful need in your own language too.',
    ],
    hadithProof:
      '“Whoever has a need from Allah or from any human, let him make Wudu well, pray two rak‘ahs, then praise Allah and send blessings upon the Prophet ﷺ...”',
    hadithSource: 'Jami‘ at-Tirmidhi 479 · Ibn Majah 1384',
    gradingNote:
      'The specific long Dua wording in Tirmidhi 479 has scholarly grading discussion (Da‘if/Hasan li-ghayrihi), though turning to Salah in times of distress is directly established in Qur’an 2:45 & Sahih Muslim.',
    schoolNotes:
      'Recognized across all schools as a meaningful devotional turn to Allah during need.',
  },
  {
    id: 'tasbih',
    category: 'occasions',
    title: 'Salat at-Tasbih (300 Tasbihs)',
    arabicName: 'صَلَاةُ التَّسْبِيحِ',
    rulingLabel: 'Disputed / Encouraged Nafl',
    rakahSummary: '4 Rak‘ahs (75 Tasbihs each = 300 Total)',
    rakahBreakdown: [
      { label: 'Standing', count: '15 + 10', detail: '15 after Sana (before Fatihah) + 10 after Surah' },
      { label: 'Ruku‘', count: '10', detail: 'After “Subhana Rabbiyal-‘Azim”' },
      { label: 'Standing (I‘tidal)', count: '10', detail: 'After “Rabbana wa lakal-hamd”' },
      { label: '1st Sujud & Sitting', count: '10 + 10', detail: '10 in 1st Sujud + 10 sitting between prostrations' },
      { label: '2nd Sujud', count: '10', detail: '10 in 2nd Sujud (= 75 per rak‘ah × 4 = 300 total)' },
    ],
    timeWindow: 'Any permissible time (once in a lifetime, yearly, monthly, weekly, or daily if able)',
    frequencyOrWhen: 'Special repentance & remembrance prayer',
    recitationMode: 'Silent (Sirri)',
    recommendedSurahs:
      'Optionally: Az-Zalzalah (99), Al-‘Adiyat (100), An-Nasr (110), Al-Ikhlas (112) — or any memorized surahs.',
    extraSpecialThings: [
      'Exact Tasbih phrase: “Subhanallahi, wal-hamdulillahi, wa la ilaha illallahu, wallahu Akbar.” (Count mentally or softly press fingers — do NOT count out loud).',
      'Total per rak‘ah = 15 + 10 + 10 + 10 + 10 + 10 + 10 = 75 × 4 = 300 Tasbihs.',
      'Alternative Tirmidhi placement: 15 after Fatihah+Surah and 10 sitting briefly after 2nd Sujud before rising.',
    ],
    stepByStep: [
      'Start with Takbir & Sana, then recite the 4-phrase Tasbih 15 times.',
      'Recite Fatihah + Surah, then recite the Tasbih 10 times.',
      'Bow in Ruku‘, say Ruku‘ tasbih, then recite the 4-phrase Tasbih 10 times.',
      'Rise (I‘tidal), say Rabbana lakal-hamd, recite Tasbih 10 times.',
      'Prostrate (1st Sujud), say Sujud tasbih, recite Tasbih 10 times.',
      'Sit between prostrations, say Rabbighfir li, recite Tasbih 10 times.',
      'Prostrate (2nd Sujud), say Sujud tasbih, recite Tasbih 10 times. Repeat for all 4 rak‘ahs.',
    ],
    hadithProof:
      '“If you can pray it once every day do so; else once every Friday, month, year, or once in your lifetime.”',
    hadithSource: 'Sunan Abi Dawud 1297 · Ibn Majah 1387',
    gradingNote:
      'Classical scholars differ respectfully on its chain: authenticated/graded Hasan by Ibn Hajar, Hakim, Mubarakpuri, and Albani; considered weak by Ahmad ibn Hanbal & Ibn Taymiyyah. Safe to pray as voluntary Dhikr.',
    schoolNotes:
      'Widely practiced in Hanafi & Shafi‘i circles; Hanbali treats it as optional without strong emphasis.',
  },
  {
    id: 'kusuf',
    category: 'occasions',
    title: 'Salat al-Kusuf (Solar Eclipse)',
    arabicName: 'صَلَاةُ الْكُسُوفِ',
    rulingLabel: 'Sunnah Mu’akkadah (Unique Form)',
    rakahSummary: '2 Rak‘ahs with 4 Ruku‘s & 4 Sujuds (Extra Long)',
    rakahBreakdown: [
      { label: '1st Rak‘ah', count: '2 Ruku‘s', detail: 'Long stand + Ruku‘ + rise + 2nd long stand (Fatihah+Surah) + 2nd Ruku‘ + 2 Sujuds' },
      { label: '2nd Rak‘ah', count: '2 Ruku‘s', detail: 'Same doubled structure, slightly shorter than the 1st rak‘ah' },
      { label: 'Khutbah', count: 'After', detail: 'Reminder to seek forgiveness, give charity, and remember the Hour' },
    ],
    timeWindow: 'Begins when the solar eclipse starts until it completely clears',
    frequencyOrWhen: 'During a visible solar eclipse (no Adhan or Iqamah — announce “As-salatu jami‘ah”)',
    recitationMode: 'Loud (Shafi‘i/Hanbali/Maliki) or Silent (Hanafi)',
    recommendedSurahs:
      'Very long surahs (e.g., Al-Baqarah, Aal ‘Imran, An-Nisa, Al-Ma’idah) adjusted to duration of eclipse.',
    extraSpecialThings: [
      'UNIQUE FORM: Each of the 2 rak‘ahs has TWO standings with Fatihah+Surah and TWO Ruku‘s before going down for two long Sujuds!',
      'Call people with “As-salatu jami‘ah” (Prayer in congregation!) instead of Adhan.',
      'Combine with abundant Istighfar, Dhikr, charity, and humble reflection — eclipses are signs of Allah’s majesty, not tied to human death/birth.',
    ],
    stepByStep: [
      'Gather in the mosque when the eclipse begins; announce “As-salatu jami‘ah.”',
      '1st Rak‘ah: Recite Fatihah + very long Surah, bow in a long Ruku‘. Rise saying “Sami‘Allahu liman hamidah — Rabbana wa lakal-hamd.”',
      'Instead of going to Sujud, stay standing! Recite Fatihah + a slightly shorter long Surah, bow for a 2nd Ruku‘, rise, then perform 2 VERY long Sujuds.',
      '2nd Rak‘ah: Repeat the exact same double-standing, double-Ruku‘ pattern (slightly shorter than 1st), followed by 2 long Sujuds, Tashahhud, Durood, and Salam.',
      'Listen to the Khutbah; make Dua and charity until the sun shines brightly again.',
    ],
    hadithProof:
      '“The sun and moon are two of the signs of Allah; they do not eclipse for anyone’s death or life. When you see them, hasten to prayer, charity, and remembrance.”',
    hadithSource: 'Sahih al-Bukhari 1044 · Sahih Muslim 901',
    schoolNotes:
      'Majority (Shafi‘i, Maliki, Hanbali) follow the Sahih Bukhari double-Ruku‘ per rak‘ah form aloud. Hanafi offers 2 standard rak‘ahs (1 Ruku‘ each) silently with extended standing and Dua afterward.',
  },
  {
    id: 'khusuf',
    category: 'occasions',
    title: 'Salat al-Khusuf (Lunar Eclipse)',
    arabicName: 'صَلَاةُ الْخُسُوفِ',
    rulingLabel: 'Sunnah Mu’akkadah',
    rakahSummary: '2 Rak‘ahs (Congregation or Individual)',
    rakahBreakdown: [
      { label: 'Structure', count: '2 Rak‘ahs', detail: 'Same double-Ruku‘ method as Solar Eclipse (or standard 2 rak‘ahs in Hanafi)' },
    ],
    timeWindow: 'From the start of a visible lunar eclipse until the moon fully clears',
    frequencyOrWhen: 'During a visible lunar eclipse at night',
    recitationMode: 'Loud (Jahri)',
    recommendedSurahs: 'Long surahs as time permits, recited thoughtfully.',
    extraSpecialThings: [
      'May be prayed individually at home or together in the mosque.',
      'Do not end early if the eclipse continues — lengthen Dua, Takbir, and Istighfar until normal moonlight returns.',
    ],
    stepByStep: [
      'Perform Wudu when the lunar eclipse begins.',
      'Pray 2 extended rak‘ahs (double Ruku‘ per rak‘ah per majority Sahih reports, or standard 2 long rak‘ahs per Hanafi).',
      'Remain in Dua, Istighfar, and charity until the moon is fully unveiled.',
    ],
    hadithProof:
      '“When you see an eclipse, call upon Allah, glorify Him, pray, and give charity.”',
    hadithSource: 'Sahih al-Bukhari 1044 · Sahih Muslim 901',
    schoolNotes:
      'Hanafi encourages praying individually at home during lunar eclipse; Shafi‘i/Hanbali also welcome congregational prayer aloud.',
  },
  {
    id: 'istisqa',
    category: 'occasions',
    title: 'Salat al-Istisqa (Prayer for Rain)',
    arabicName: 'صَلَاةُ الْإِسْتِسْقَاءِ',
    rulingLabel: 'Sunnah Mu’akkadah (During Drought)',
    rakahSummary: '2 Rak‘ahs in Open Ground + Cloak-Turning Dua',
    rakahBreakdown: [
      { label: 'Open-Air Prayer', count: '2 Rak‘ahs', detail: 'Prayed outdoors humbly with loud recitation (no Adhan/Iqamah)' },
      { label: 'Khutbah & Dua', count: 'After', detail: 'Imam raises hands very high; flips outer cloak (Rida’) inside-out' },
    ],
    timeWindow: 'Preferred in the morning (like Eid time) during drought or severe water scarcity',
    frequencyOrWhen: 'During drought, failed harvest, or water crisis',
    recitationMode: 'Loud (Jahri) in open air',
    recommendedSurahs: 'Al-A‘la (87) & Al-Ghashiyah (88).',
    extraSpecialThings: [
      'People come out wearing SIMPLE, humble everyday clothes (NOT festive Eid finery) expressing complete reliance on Allah.',
      'Seek collective forgiveness (Tawbah), settle disputes, return stolen rights, and fast 3 days beforehand if guided.',
      'Flipping the cloak (Tahwil ar-Rida’): right side placed on left shoulder symbolizes asking Allah to turn hardship into rain and relief.',
      'Imam raises hands so high that the whiteness of his underarms becomes visible in earnest Dua (Bukhari 1031).',
    ],
    stepByStep: [
      'Walk humbly outdoors to an open ground (Musalla) without Adhan or Iqamah.',
      'Pray 2 loud rak‘ahs (extra Takbirs like Eid in Shafi‘i/Hanbali; standard 2 in Maliki/Abu Yusuf).',
      'Listen to the Khutbah filled with Istighfar (Surah Nuh 71:10–12).',
      'Face the Qiblah, switch outer cloak/shawl right-to-left, raise hands high, and supplicate earnestly for merciful rain.',
    ],
    hadithProof:
      '“The Prophet ﷺ went out to the praying place, turned his cloak inside out while facing the Qiblah, made Dua, and prayed two rak‘ahs reciting aloud.”',
    hadithSource: 'Sahih al-Bukhari 1011 · Sahih Muslim 894',
    schoolNotes:
      'Imam Abu Hanifa emphasized Istighfar and collective Dua without formal Salah; his students Abu Yusuf & Muhammad plus Shafi‘i, Maliki, and Hanbali confirm the 2-rak‘ah open-air prayer.',
  },

  // ─── TRAVEL, ILLNESS & MISSED ───────────────────────────────────────────────
  {
    id: 'musafir',
    category: 'travel_illness',
    title: 'Salat al-Musafir (Traveler — Qasr)',
    arabicName: 'صَلَاةُ الْمُسَافِرِ (قَصْر)',
    rulingLabel: 'Mercy / Concession (Wajib in Hanafi)',
    rakahSummary: 'Dhuhr 2 · Asr 2 · Isha 2 (Fajr 2 & Maghrib 3 unchanged)',
    rakahBreakdown: [
      { label: 'Dhuhr / Asr / Isha', count: '4 → 2', detail: 'Shortened (Qasr) from 4 rak‘ahs down to 2 Fard rak‘ahs' },
      { label: 'Fajr & Maghrib', count: '2 & 3', detail: 'Never shortened — always prayed in full' },
      { label: 'Witr', count: '3', detail: 'Stays 3 in Hanafi; flexible in majority' },
    ],
    timeWindow: 'Once leaving city boundaries on a journey ≥ ~78–88 km (~48–55 miles)',
    frequencyOrWhen: 'Whenever traveling (staying less than 15 days Hanafi / 4 days majority)',
    recitationMode: 'Same loud/silent pattern as resident prayer',
    recommendedSurahs: 'Short, unhurried surahs keeping focus calm on the road.',
    extraSpecialThings: [
      'Qasr is a gift of charity from Allah — “Do not reject His charity” (Sahih Muslim 686).',
      'Optional Sunnah Rawatib may be skipped on the road except the 2 Sunnah of Fajr and Witr.',
      'Joining (Jam‘): Shafi‘i, Maliki, Hanbali allow combining Dhuhr+Asr and Maghrib+Isha during travel. Hanafi allows only “apparent joining” (praying Dhuhr at end of its time and Asr at start of its time), except at Arafah & Muzdalifah during Hajj.',
      'If praying behind a resident (local) Imam, you MUST complete all 4 rak‘ahs with him.',
    ],
    stepByStep: [
      'Confirm you have exited your home city/town boundaries with a travel distance of ~48+ miles.',
      'Intend Qasr (shortening) for Dhuhr, Asr, and Isha — pray 2 Fard rak‘ahs and finish with Salam.',
      'Keep Fajr as 2, Maghrib as 3, and Witr intact.',
      'Optional Nafl prayers may be prayed while seated facing your travel direction on planes/trains/cars (only if not driving!).',
    ],
    hadithProof:
      '“It is a charity that Allah has bestowed upon you, so accept His charity.”',
    hadithSource: 'Sahih Muslim 686 · Sahih al-Bukhari 1081',
    schoolNotes:
      'Stay limit: Hanafi considers you a traveler for stays under 15 days; Shafi‘i/Maliki/Hanbali under 4 days (excluding arrival & departure days).',
  },
  {
    id: 'marid',
    category: 'travel_illness',
    title: 'Salat al-Marid (Prayer While Ill)',
    arabicName: 'صَلَاةُ الْمَرِيضِ',
    rulingLabel: 'Fard ‘Ayn (Scaled to Capacity)',
    rakahSummary: 'Same Rak‘ahs — Adapted Posture (No Salah Dropped)',
    rakahBreakdown: [
      { label: 'Level 1', count: 'Standing', detail: 'Pray standing (even leaning on a wall or cane) if able' },
      { label: 'Level 2', count: 'Sitting', detail: 'Sit on floor/chair; nod slightly lower for Sujud than for Ruku‘' },
      { label: 'Level 3', count: 'Reclining', detail: 'Lie on your right side facing Qiblah, or flat on back with feet toward Qiblah' },
      { label: 'Level 4', count: 'Gestures / Heart', detail: 'Head nods, or eyes/heart if completely unable to move' },
    ],
    timeWindow: 'Regular 5 daily prayer windows',
    frequencyOrWhen: 'During sickness, surgery recovery, severe pain, or pregnancy/elderly strain',
    recitationMode: 'Same loud/silent pattern (or whispered/mental if unable to speak)',
    recommendedSurahs: 'Short surahs or even Al-Fatihah alone when exhausted.',
    extraSpecialThings: [
      'Salah is NEVER excused as long as the mind is conscious — Allah only removes posture difficulty.',
      'If unable to use water safely, perform Tayammum (dry purification) using clean earth/dust/stone.',
      'Never lift a pillow/cushion up to your forehead to prostrate on — simply incline your head/body lower for Sujud than Ruku‘.',
      'If bedridden on a chair, keep your feet relaxed and make sure the lower tilt clearly distinguishes Sujud from Ruku‘.',
    ],
    stepByStep: [
      'Use whatever posture is safest without worsening illness or causing unbearable pain.',
      'If sitting in a chair: sit straight for Qiyam, lean gently forward for Ruku‘, lean clearly LOWER for Sujud.',
      'If lying flat: bend knees gently with feet toward Qiblah (or lie on right side facing Qiblah) and gesture with head or eyes.',
    ],
    hadithProof:
      '“Pray standing; if you cannot, then sitting; and if you cannot, then on your side.”',
    hadithSource: 'Sahih al-Bukhari 1117',
    schoolNotes:
      'All schools agree on the compassionate stair-step concession so no believer loses connection with Salah during illness.',
  },
  {
    id: 'khawf',
    category: 'travel_illness',
    title: 'Salat al-Khawf (Danger / Emergency)',
    arabicName: 'صَلَاةُ الْخَوْفِ',
    rulingLabel: 'Permitted Concession (Qur’an 4:102)',
    rakahSummary: 'Full/Shortened Fard Adapted for Safety',
    rakahBreakdown: [
      { label: 'Normal Danger', count: '2 Groups', detail: 'Half guard while half pray 1 rak‘ah, then swap positions seamlessly' },
      { label: 'Extreme Danger', count: 'As Able', detail: 'Walking, riding, or by head gestures — even away from Qiblah if fleeing danger' },
    ],
    timeWindow: 'During active threat, rescue operation, disaster, or life-threatening emergency',
    frequencyOrWhen: 'Rare emergency situations only',
    recitationMode: 'Brief & alert',
    recommendedSurahs: 'Short surahs while keeping complete safety vigilance.',
    extraSpecialThings: [
      'Directly revealed in Surah An-Nisa (4:102) showing how vital Salah remains even amidst crisis.',
      'If escaping flood, fire, or imminent harm, pray briefly while moving/riding in whichever direction safety requires.',
    ],
    stepByStep: [
      'Group A stands behind Imam for 1st rak‘ah while Group B stands watch.',
      'Group A retreats to guard while Group B joins Imam for 2nd rak‘ah; both complete their remaining rak‘ah cleanly.',
      'In acute personal emergency, pray immediately by gentle gesture facing any safe direction.',
    ],
    hadithProof:
      '“And when they have prostrated, let them be behind you and let another group come forward and pray with you.”',
    hadithSource: 'Qur’an 4:102 · Sahih al-Bukhari 942',
    schoolNotes:
      'Multiple authentic variations exist in Bukhari & Muslim depending on whether the threat is toward Qiblah or another direction.',
  },
  {
    id: 'qaza',
    category: 'travel_illness',
    title: 'Qaza Salah (Making Up Missed Fard)',
    arabicName: 'صَلَاةُ الْقَضَاءِ',
    rulingLabel: 'Obligatory to Repay (Fard & Wajib Witr)',
    rakahSummary: 'Only Fard Rak‘ahs (+ 3 Witr in Hanafi)',
    rakahBreakdown: [
      { label: 'Fajr Qaza', count: '2 Fard', detail: '2 Sunnah missed after sunrise same morning may also be made up until zenith' },
      { label: 'Dhuhr / Asr / Isha', count: '4 Fard', detail: '2 Fard if missed while traveling (Qasr)' },
      { label: 'Maghrib Qaza', count: '3 Fard', detail: 'Always 3 Fard' },
      { label: 'Witr (Hanafi)', count: '3 Wajib', detail: 'Made up in Hanafi school' },
    ],
    timeWindow: 'Any permissible time (avoid the 3 strict forbidden sunrise/zenith/sunset moments)',
    frequencyOrWhen: 'Whenever a prayer was missed through oversleeping, forgetfulness, or past neglect',
    recitationMode: 'Same loud/silent pattern if praying alone (whispered if preferred)',
    recommendedSurahs: 'Short surahs to stay consistent and avoid burnout.',
    extraSpecialThings: [
      'NO Sunnah or Nafl rak‘ahs are made up from past missed days — ONLY the Fard prayers (+ Witr in Hanafi).',
      'If missed while traveling (Qasr), make it up as 2 rak‘ahs even once back home!',
      'Make genuine Tawbah alongside steadily clearing your Qaza ledger (e.g., 1 missed prayer alongside each daily prayer).',
      'A person with ≤5 missed prayers (Sahib at-Tartib in Hanafi) restores them in exact chronological order.',
    ],
    stepByStep: [
      'Make sincere intention (e.g., “I intend to pray my oldest missed Dhuhr Fard prayer”).',
      'Pray the exact Fard count calmly (2 for Fajr, 4 for Dhuhr/Asr/Isha, 3 for Maghrib).',
      'Track each repaid prayer in the Qaza Ledger inside the Worship Suite.',
    ],
    hadithProof:
      '“Whoever forgets a prayer or sleeps through it, its expiation is to pray it as soon as he remembers it.”',
    hadithSource: 'Sahih al-Bukhari 597 · Sahih Muslim 684',
    schoolNotes:
      'All four schools agree forgotten/slept-through prayers must be made up; the majority also obligate making up deliberately missed prayers alongside sincere Tawbah.',
  },

  // ─── FUNERAL ────────────────────────────────────────────────────────────────
  {
    id: 'janazah',
    category: 'funeral',
    title: 'Salat al-Janazah (Funeral Prayer)',
    arabicName: 'صَلَاةُ الْجَنَازَةِ',
    rulingLabel: 'Fard Kifayah (Communal Obligation)',
    rakahSummary: '4 Takbirs · Standing ONLY (NO Ruku‘ · NO Sujud)',
    rakahBreakdown: [
      { label: '1st Takbir', count: 'Standing', detail: 'Sana (Hanafi) / Surah Al-Fatihah (Shafi‘i/Hanbali/Maliki)' },
      { label: '2nd Takbir', count: 'Standing', detail: 'Durood Ibrahim (complete Salawat)' },
      { label: '3rd Takbir', count: 'Standing', detail: 'Authentic Dua for the deceased (adult, male/female, or child)' },
      { label: '4th Takbir', count: 'Salam', detail: 'Brief silence / Dua, then Salam to end' },
    ],
    timeWindow: 'Anytime after Ghusl & shrouding (avoid the exact 3 forbidden moments if possible)',
    frequencyOrWhen: 'Upon the passing of every Muslim brother, sister, or child',
    recitationMode: 'Silent (Sirri) — Imam calls out ONLY the 4 Takbirs & Salam aloud',
    recommendedSurahs:
      'Al-Fatihah (mandatory in Shafi‘i/Hanbali/Maliki); Sana with “wa jalla thana’uka” in Hanafi.',
    extraSpecialThings: [
      'NO Ruku‘, NO Sujud, NO sitting, and NO Tashahhud! You remain standing the entire time.',
      'Stand in odd-numbered rows (ideally 3+ rows — Abu Dawud 3166) with deep humility and shoes off (or clean soles).',
      'Raise hands ONLY on the 1st Takbir in Hanafi/Maliki; raise on all 4 Takbirs in Shafi‘i/Hanbali.',
      'Reward of attending Janazah alone = 1 Qirat (a mountain like Uhud); accompanying to burial = 2 Qirats (Bukhari 1325).',
      'Imam stands aligned with the deceased’s HEAD for a man, and the MIDDLE for a woman (Abu Dawud 3194).',
    ],
    stepByStep: [
      'Line up cleanly behind the Imam (prefer 3 or more rows), make silent intention for Janazah.',
      '1st Takbir (“Allahu Akbar”): Raise hands, fold hands. Recite Sana (adding “wa jalla thana’uka”) and/or Surah Al-Fatihah.',
      '2nd Takbir (“Allahu Akbar”): Recite full Durood Ibrahim (“Allahumma salli ‘ala Muhammad...”).',
      '3rd Takbir (“Allahu Akbar”): Recite the authentic Dua for the deceased adult or child (found in the “What to Say” tab).',
      '4th Takbir (“Allahu Akbar”): Pause briefly (or say “Rabbana atina...”), then turn head for Salam to the right (and left per Hanafi/Shafi‘i/Hanbali).',
    ],
    hadithProof:
      '“Whoever attends a funeral until the prayer is offered will have one Qirat of reward; whoever stays until the burial will have two Qirats — each like Mount Uhud.”',
    hadithSource: 'Sahih al-Bukhari 1325 · Sahih Muslim 945',
    schoolNotes:
      '1st Takbir: Shafi‘i/Hanbali mandate Al-Fatihah; Hanafi recites Sana (Fatihah allowed silently with intention of praise, not recitation). Salam: Hanafi/Shafi‘i give 2 Salams; Maliki/Hanbali give 1 Salam to the right (2nd valid).',
  },
];

export const SALAH_RECITATIONS: SalahRecitationItem[] = [
  // OPENING
  {
    id: 'takbir',
    stage: 'opening',
    title: 'Takbirat al-Ihram (Opening Takbir)',
    positionLabel: 'Standing facing Qiblah · Entering Salah',
    repeatLabel: '1×',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allāhu Akbar',
    translation: 'Allah is the Greatest.',
    hadithSource: 'Sahih Muslim 498 · Sunan Abi Dawud 61',
    extraNote:
      'Raise hands to earlobes (Hanafi) or shoulders (Shafi‘i/Maliki/Hanbali). From this moment, worldly speech, eating, and turning away are forbidden.',
  },
  {
    id: 'sana',
    stage: 'opening',
    title: 'Opening Sana (Thana / Subhanaka)',
    positionLabel: 'Standing · After Takbir, before Al-Fatihah',
    repeatLabel: '1× (1st rak‘ah only)',
    arabic:
      'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ',
    transliteration:
      'Subḥānaka Allāhumma wa biḥamdika, wa tabāraka-smuka, wa ta‘ālā jadduka, wa lā ilāha ghayruk.',
    translation:
      'Glory be to You, O Allah, and all praise is Yours; blessed is Your Name, exalted is Your Majesty, and there is no deity worthy of worship besides You.',
    hadithSource: 'Sunan Abi Dawud 776 · Jami‘ at-Tirmidhi 243',
  },
  {
    id: 'istiftah_alt',
    stage: 'opening',
    title: 'Alternative Opening Dua (Bukhari 744)',
    positionLabel: 'Standing · Alternative to Sana (1st rak‘ah)',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْ خَطَايَايَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ',
    transliteration:
      'Allāhumma bā‘id baynī wa bayna khaṭāyāya kamā bā‘adta baynal-mashriqi wal-maghrib. Allāhumma naqqinī minal-khaṭāyā kamā yunaqqath-thawbul-abyaḍu minad-danas. Allāhumma-ghsil khaṭāyāya bil-mā’i wath-thalji wal-barad.',
    translation:
      'O Allah, distance me from my sins just as You have distanced the East from the West. O Allah, cleanse me from my sins as a white garment is cleansed from filth. O Allah, wash away my sins with water, snow, and hail.',
    hadithSource: 'Sahih al-Bukhari 744 · Sahih Muslim 598',
  },
  // STANDING
  {
    id: 'taawwudh',
    stage: 'standing',
    title: 'Ta‘awwudh & Tasmiyah',
    positionLabel: 'Silently before Surah Al-Fatihah',
    repeatLabel: '1×',
    arabic:
      'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
    transliteration:
      'A‘ūdhu billāhi minash-shayṭānir-rajīm. Bismillāhir-Raḥmānir-Raḥīm.',
    translation:
      'I seek refuge in Allah from the accursed Satan. In the name of Allah, the Most Compassionate, the Most Merciful.',
    hadithSource: 'Qur’an 16:98 · Sahih al-Bukhari 761',
    extraNote:
      'Say Ta‘awwudh in the 1st rak‘ah (Hanafi/Shafi‘i). Shafi‘i reads Bismillah aloud in loud prayers; Hanafi & Hanbali whisper it silently.',
  },
  {
    id: 'fatihah',
    stage: 'standing',
    title: 'Surah Al-Fatihah (Complete — Pillar of Every Rak‘ah)',
    positionLabel: 'Standing · Every single rak‘ah',
    repeatLabel: '1× per rak‘ah',
    arabic:
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ۝ آمِين',
    transliteration:
      'Al-ḥamdu lillāhi Rabbil-‘ālamīn. Ar-Raḥmānir-Raḥīm. Māliki yawmid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭal-ladhīna an‘amta ‘alayhim ghayril-maghḍūbi ‘alayhim wa laḍ-ḍāllīn. (Āmīn)',
    translation:
      'All praise is for Allah, Lord of all worlds. The Most Compassionate, the Most Merciful. Master of the Day of Judgment. You alone we worship and You alone we ask for help. Guide us to the straight path — the path of those You have blessed, not of those who earned anger or went astray. (Amen)',
    hadithSource: 'Sahih al-Bukhari 756 · Sahih Muslim 394',
    extraNote:
      'Say “Āmīn” right after “wa laḍ-ḍāllīn” — silently in Hanafi/Maliki, aloud in loud prayers in Shafi‘i/Hanbali.',
  },
  // BOWING & PROSTRATING
  {
    id: 'ruku',
    stage: 'bowing_prostrating',
    title: 'Ruku‘ Tasbih (While Bowing)',
    positionLabel: 'Bowing with back flat & hands gripping knees',
    repeatLabel: '3× (or odd: 5, 7)',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    transliteration: 'Subḥāna Rabbiyal-‘Aẓīm',
    translation: 'Glory be to my Lord, the Most Great.',
    hadithSource: 'Sahih Muslim 772 · Sunan Abi Dawud 870',
    extraNote:
      'Alternative authentic addition: “Subbūḥun Quddūsun Rabbul-malā’ikati war-rūḥ” (Sahih Muslim 487). Keep head aligned smoothly with spine.',
  },
  {
    id: 'itidal',
    stage: 'bowing_prostrating',
    title: 'Rising from Ruku‘ (I‘tidal / Qawmah)',
    positionLabel: 'Rising upright until every joint settles calmly',
    repeatLabel: '1×',
    arabic:
      'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
    transliteration:
      'Sami‘Allāhu liman ḥamidah. Rabbanā wa lakal-ḥamdu ḥamdan kathīran ṭayyiban mubārakan fīh.',
    translation:
      'Allah hears whoever praises Him. Our Lord, to You belongs all praise — abundant, pure, and blessed praise!',
    hadithSource: 'Sahih al-Bukhari 799',
    extraNote:
      'Imam & solo pray both parts; follower in congregation says “Rabbanā wa lakal-ḥamd...” (Hanafi/Maliki). Adding “ḥamdan kathīran...” made 30+ angels rush to record it!',
  },
  {
    id: 'sujud',
    stage: 'bowing_prostrating',
    title: 'Sujud Tasbih (While Prostrating)',
    positionLabel: '7 bones touching floor: forehead+nose, 2 palms, 2 knees, toes of both feet',
    repeatLabel: '3× (or odd: 5, 7) + personal Dua in Nafl',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
    transliteration: 'Subḥāna Rabbiyal-A‘lā',
    translation: 'Glory be to my Lord, the Most High.',
    hadithSource: 'Sahih Muslim 772 · Sahih Muslim 482',
    extraNote:
      '“The closest a servant comes to his Lord is when he is in prostration — so increase in supplication.” (Muslim 482). Keep forearms lifted OFF the floor.',
  },
  {
    id: 'jalsah',
    stage: 'bowing_prostrating',
    title: 'Jalsah (Sitting Between the Two Sujuds)',
    positionLabel: 'Calm upright sitting between 1st and 2nd prostration',
    repeatLabel: '1× (pause briefly)',
    arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَاجْبُرْنِي، وَارْزُقْنِي',
    transliteration:
      'Rabbighfir lī, warḥamnī, wahdinī, wajburnī, warzuqnī.',
    translation:
      'My Lord, forgive me, have mercy on me, guide me, restore/mend me, and grant me provision.',
    hadithSource: 'Sunan Abi Dawud 850 · Jami‘ at-Tirmidhi 284',
    extraNote:
      'Minimum authentic text: “Rabbighfir lī, Rabbighfir lī” (twice). Pause completely upright — rushing Jalsah invalidates calmness (Tuma’ninah).',
  },
  // SITTING & ENDING
  {
    id: 'tashahhud',
    stage: 'sitting_ending',
    title: 'At-Tashahhud (At-Tahiyyat)',
    positionLabel: 'Middle sitting (2nd rak‘ah) & Final sitting',
    repeatLabel: '1×',
    arabic:
      'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    transliteration:
      'At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt. As-salāmu ‘alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu ‘alaynā wa ‘alā ‘ibādillāhiṣ-ṣāliḥīn. Ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan ‘abduhū wa rasūluh.',
    translation:
      'All greetings, prayers, and pure things belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no deity worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger.',
    hadithSource: 'Sahih al-Bukhari 831 · Sahih Muslim 402',
    extraNote:
      'Raise the right index finger on “lā ilāha” and lower/keep steady on “illallāh” (all schools agree on raising the index finger with subtle movement details).',
  },
  {
    id: 'durood',
    stage: 'sitting_ending',
    title: 'Durood Ibrahim (Salawat)',
    positionLabel: 'Final sitting · Right after Tashahhud',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۝ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration:
      'Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallayta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, innaka Ḥamīdun Majīd. Allāhumma bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, innaka Ḥamīdun Majīd.',
    translation:
      'O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and upon the family of Ibrahim; indeed You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; indeed You are Praiseworthy and Glorious.',
    hadithSource: 'Sahih al-Bukhari 3370',
  },
  {
    id: 'pre_salam',
    stage: 'sitting_ending',
    title: 'Pre-Salam Protection Dua (4 Protections)',
    positionLabel: 'Final sitting · After Durood, right before Salam',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
    transliteration:
      'Allāhumma innī a‘ūdhu bika min ‘adhābi jahannam, wa min ‘adhābil-qabr, wa min fitnatil-maḥyā wal-mamāt, wa min sharri fitnatil-masīḥid-dajjāl.',
    translation:
      'O Allah, I seek refuge in You from the punishment of Hellfire, from the punishment of the grave, from the trials of life and death, and from the evil trial of the False Messiah (Dajjal).',
    hadithSource: 'Sahih Muslim 588',
    extraNote:
      'You may also add Abu Bakr’s Dua (Bukhari 834): “Allāhumma innī ẓalamtu nafsī ẓulman kathīrā...” before saying Salam.',
  },
  {
    id: 'salam',
    stage: 'sitting_ending',
    title: 'Taslim (Closing Salam)',
    positionLabel: 'Turning face gently right, then left',
    repeatLabel: '2× (Right then Left)',
    arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    transliteration: 'As-salāmu ‘alaykum wa raḥmatullāh',
    translation: 'Peace and the mercy of Allah be upon you.',
    hadithSource: 'Sahih Muslim 582 · Sunan Abi Dawud 996',
    extraNote:
      'Intend greeting the angels on your right and left as well as fellow worshippers alongside you. Concludes the Salah.',
  },
  // QUNUT & JANAZAH
  {
    id: 'qunut_majority',
    stage: 'qunut_janazah',
    title: 'Dua al-Qunut (Hasan ibn Ali — Witr / Fajr)',
    positionLabel: 'Witr final rak‘ah (Shafi‘i / Hanbali after Ruku‘; Fajr in Shafi‘i)',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، إِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ',
    transliteration:
      'Allāhumma-hdinī fīman hadayt, wa ‘āfinī fīman ‘āfayt, wa tawallanī fīman tawallayt, wa bārik lī fīmā a‘ṭayt, wa qinī sharra mā qaḍayt, fa-innaka taqḍī wa lā yuqḍā ‘alayk, innahū lā yadhillu man wālayt, tabārakta Rabbanā wa ta‘ālayt.',
    translation:
      'O Allah, guide me among those You have guided, grant me well-being among those You have granted well-being, take me into Your care among those You have cared for, bless me in what You have given, and protect me from the evil You have decreed. Truly You decree and none can decree against You; none is humiliated whom You befriend. Blessed and Exalted are You, our Lord.',
    hadithSource: 'Sunan Abi Dawud 1425 · Jami‘ at-Tirmidhi 464',
  },
  {
    id: 'qunut_hanafi',
    stage: 'qunut_janazah',
    title: 'Dua al-Qunut (Hanafi Witr)',
    positionLabel: '3rd rak‘ah of Witr · After Surah, before Ruku‘',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ، وَنَشْكُرُكَ وَلَا نَكْفُرُكَ، وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ، اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ، وَإِلَيْكَ نَسْعَى وَنَحْفِدُ، نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ، إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ',
    transliteration:
      'Allāhumma innā nasta‘īnuka wa nastaghfiruka wa nu’minu bika wa natawakkalu ‘alayka wa nuthnī ‘alaykal-khayr, wa nashkuruka wa lā nakfuruk, wa nakhla‘u wa natruku man yafjuruk. Allāhumma iyyāka na‘budu wa laka nuṣallī wa nasjud, wa ilayka nas‘ā wa naḥfid, narjū raḥmataka wa nakhshā ‘adhābak, inna ‘adhābaka bil-kuffāri mulḥiq.',
    translation:
      'O Allah, we seek Your help, Your forgiveness, believe in You, rely upon You, and praise You with all good. We thank You and are not ungrateful; we forsake and abandon whoever disobeys You. O Allah, You alone we worship, to You we pray and prostrate, toward You we hasten and serve. We hope for Your mercy and fear Your punishment; truly Your punishment will overtake the disbelievers.',
    hadithSource: 'Musannaf Ibn Abi Shaybah · Reported from ‘Umar (RA)',
  },
  {
    id: 'janazah_adult',
    stage: 'qunut_janazah',
    title: 'Salat al-Janazah Dua (Adult)',
    positionLabel: 'Standing · After the 3rd Takbir',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ',
    transliteration:
      'Allāhumma-ghfir liḥayyinā wa mayyitinā, wa shāhidinā wa ghā’ibinā, wa ṣaghīrinā wa kabīrinā, wa dhakarinā wa unthānā. Allāhumma man aḥyaytahū minnā fa-aḥyihī ‘alal-Islām, wa man tawaffaytahū minnā fatawaffahū ‘alal-īmān.',
    translation:
      'O Allah, forgive our living and our dead, those present and those absent, our young and our old, our males and our females. O Allah, whomever of us You keep alive, keep him alive upon Islam; and whomever You take in death, take him in death upon faith.',
    hadithSource: 'Sunan Abi Dawud 3201 · Jami‘ at-Tirmidhi 1024',
    extraNote:
      'For a child: “Allāhumma-j‘alhu lanā faratan, waj‘alhu lanā ajran wa dhukhrā, waj‘alhu lanā shāfi‘an wa mushaffa‘ā” (O Allah, make him a forerunner, reward, treasure, and accepted intercessor for us).',
  },
  // AFTER SALAH
  {
    id: 'after_istighfar',
    stage: 'after_salah',
    title: 'Immediate Post-Salah Istighfar & Salam',
    positionLabel: 'Seated immediately after closing Salam',
    repeatLabel: '3× Astaghfirullah + 1× Dua',
    arabic:
      'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ ۝ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration:
      'Astaghfirullāh (×3). Allāhumma Antas-Salāmu wa minkas-salām, tabārakta yā Dhal-Jalāli wal-Ikrām.',
    translation:
      'I ask Allah for forgiveness (3 times). O Allah, You are Peace and from You comes peace; blessed are You, O Owner of Majesty and Honor.',
    hadithSource: 'Sahih Muslim 591',
  },
  {
    id: 'tasbih_fatimah',
    stage: 'after_salah',
    title: 'Tasbih Fatimah (33 · 33 · 34)',
    positionLabel: 'Seated after Fard Salah (count on right hand)',
    repeatLabel: '33× · 33× · 34× = 100',
    arabic:
      'سُبْحَانَ اللَّهِ (٣٣) ۝ الْحَمْدُ لِلَّهِ (٣٣) ۝ اللَّهُ أَكْبَرُ (٣٣) ۝ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'Subḥānallāh (33×) · Al-ḥamdulillāh (33×) · Allāhu Akbar (33×) · Lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ‘alā kulli shay’in qadīr (1× to complete 100).',
    translation:
      'Glory be to Allah (33×), All praise is for Allah (33×), Allah is the Greatest (33×). None has the right to be worshipped but Allah alone, with no partner; to Him belongs all sovereignty and praise, and He is over all things Capable.',
    hadithSource: 'Sahih Muslim 597',
    extraNote:
      '“His sins will be forgiven even if they are as abundant as the foam of the sea.” Also recite Ayat al-Kursi (2:255) after every Fard prayer — nothing stands between its reciter and Paradise except death (An-Nasa’i 9928).',
  },
  // ADDITIONAL PROPHETIC DUA TYPES ACROSS ALL POSITIONS
  {
    id: 'istiftah_wajjahtu',
    stage: 'opening',
    title: 'Opening Dua (Wajjahtu Wajhiya — Surrendering to the Creator)',
    positionLabel: 'Standing · After Takbirat al-Ihram (especially night & Qiyam)',
    repeatLabel: '1×',
    arabic:
      'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ لَا شَرِيكَ لَهُ، وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
    transliteration:
      'Wajjahtu wajhiya lilladhī faṭaras-samāwāti wal-arḍa ḥanīfan wa mā ana minal-mushrikīn. Inna ṣalātī wa nusukī wa maḥyāya wa mamātī lillāhi Rabbil-‘ālamīna lā sharīka lah, wa bidhālika umirtu wa ana minal-muslimīn.',
    translation:
      'I turn my face sincerely toward the One Who originated the heavens and the earth, inclining cleanly to truth, and I am not among those who associate partners with Him. Truly my prayer, my sacrifice, my living, and my dying belong solely to Allah, Lord of all worlds.',
    hadithSource: 'Sahih Muslim 771 · Sunan Abi Dawud 760 · Jami‘ at-Tirmidhi 3421 · Sunan an-Nasa’i 897',
  },
  {
    id: 'istiftah_allahu_akbar_kabira',
    stage: 'opening',
    title: 'Opening Dua (Allahu Akbar Kabira — Gates of Heaven Opened)',
    positionLabel: 'Standing · Immediately after Opening Takbir',
    repeatLabel: '1×',
    arabic:
      'اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا',
    transliteration:
      'Allāhu Akbaru kabīrā, wal-ḥamdu lillāhi kathīrā, wa subḥānallāhi bukratan wa aṣīlā.',
    translation:
      'Allah is Most Great in greatness; abundant praise belongs to Allah; and glory be to Allah morning and evening.',
    hadithSource: 'Sahih Muslim 601 · Sunan an-Nasa’i 885 · Jami‘ at-Tirmidhi 3592',
    extraNote:
      'The Prophet ﷺ said: “I was amazed by it — the gates of heaven were opened for these words!”',
  },
  {
    id: 'istiftah_hamdan_kathiran',
    stage: 'opening',
    title: 'Opening Dua (Al-Hamdulillahi Hamdan Kathiran — Twelve Angels Competed)',
    positionLabel: 'Standing · Entering Prayer',
    repeatLabel: '1×',
    arabic: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
    transliteration: 'Al-ḥamdu lillāhi ḥamdan kathīran ṭayyiban mubārakan fīh.',
    translation: 'All praise belongs to Allah — abundant, pure, and blessed praise!',
    hadithSource: 'Sahih Muslim 600 · Sunan Abi Dawud 763 · Sunan an-Nasa’i 901',
  },
  {
    id: 'ruku_subbuhun',
    stage: 'bowing_prostrating',
    title: 'Ruku‘ & Sujud Praise (Subbuhun Quddusun — Pure Lord of Angels)',
    positionLabel: 'During Ruku‘ or Sujud',
    repeatLabel: '1× or 3×',
    arabic: 'سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ',
    transliteration: 'Subbūḥun Quddūsun Rabbul-malā’ikati war-rūḥ.',
    translation:
      'All-Glorious, All-Holy, Lord of the angels and of the Spirit (Gabriel).',
    hadithSource: 'Sahih Muslim 487 · Sunan Abi Dawud 872 · Sunan an-Nasa’i 1048',
  },
  {
    id: 'ruku_ghfirli',
    stage: 'bowing_prostrating',
    title: 'Ruku‘ & Sujud Forgiveness Dua (Qur’an 110 Command)',
    positionLabel: 'Bowing (Ruku‘) and Prostrating (Sujud)',
    repeatLabel: 'Frequently after Surah An-Nasr',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي',
    transliteration: 'Subḥānaka Allāhumma Rabbanā wa biḥamdika, Allāhumma-ghfir lī.',
    translation:
      'Glory be to You, O Allah, our Lord, and praise be to You; O Allah, forgive me.',
    hadithSource: 'Sahih al-Bukhari 794, 817 · Sahih Muslim 484 · Sunan Abi Dawud 877 · Ibn Majah 889',
  },
  {
    id: 'ruku_surrender',
    stage: 'bowing_prostrating',
    title: 'Ruku‘ Complete Surrender (Allahumma Laka Raka‘tu)',
    positionLabel: 'While Bowed in Ruku‘',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ لَكَ رَكَعْتُ، وَبِكَ آمَنْتُ، وَلَكَ أَسْلَمْتُ، خَشَعَ لَكَ سَمْعِي وَبَصَرِي وَمُخِّي وَعَظْمِي وَعَصَبِي',
    transliteration:
      'Allāhumma laka raka‘tu, wa bika āmantu, wa laka aslamtu; khasha‘a laka sam‘ī wa baṣarī wa mukhkhī wa ‘aẓmī wa ‘aṣabī.',
    translation:
      'O Allah, to You I bow, in You I believe, and to You I submit. My hearing, sight, marrow, bones, and sinews humble themselves before You.',
    hadithSource: 'Sahih Muslim 771 · Sunan Abi Dawud 760 · Jami‘ at-Tirmidhi 3422 · Sunan an-Nasa’i 1051',
  },
  {
    id: 'itidal_full',
    stage: 'bowing_prostrating',
    title: 'Full Standing Praise After Ruku‘ (I‘tidal — Filling Heavens & Earth)',
    positionLabel: 'Standing completely upright after bowing',
    repeatLabel: '1×',
    arabic:
      'رَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ، أَهْلَ الثَّنَاءِ وَالْمَجْدِ، أَحَقُّ مَا قَالَ الْعَبْدُ وَكُلُّنَا لَكَ عَبْدٌ',
    transliteration:
      'Rabbanā lakal-ḥamdu mil’as-samāwāti wa mil’al-arḍi wa mil’a mā shi’ta min shay’in ba‘d. Ahlath-thanā’i wal-majd, aḥaqqu mā qālal-‘abdu wa kullunā laka ‘abd.',
    translation:
      'Our Lord, to You belongs praise filling the heavens, filling the earth, and filling whatever else You will beyond them — O Worthy of all praise and glory, the truest thing a servant can say, and all of us are Your servants.',
    hadithSource: 'Sahih Muslim 476, 477, 771 · Sunan Abi Dawud 847 · Sunan an-Nasa’i 1068',
  },
  {
    id: 'sujud_all_sins',
    stage: 'bowing_prostrating',
    title: 'Sujud Comprehensive Forgiveness Dua (All Sins Small & Great)',
    positionLabel: 'Prostrating deeply on all 7 bones',
    repeatLabel: '1× in Sujud',
    arabic:
      'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ: دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ',
    transliteration:
      'Allāhumma-ghfir lī dhanbī kullahu: diqqahū wa jillahū, wa awwalahū wa ākhirahū, wa ‘alāniyatahū wa sirrahū.',
    translation:
      'O Allah, forgive all my sins — the small and the great, the first and the last, the open and the secret.',
    hadithSource: 'Sahih Muslim 483 · Sunan Abi Dawud 878',
  },
  {
    id: 'sujud_satisfaction',
    stage: 'bowing_prostrating',
    title: 'Sujud Dua of Divine Pleasure & Protection (Tahajjud Night)',
    positionLabel: 'Prostrating in humility',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ، لَا أُحْصِي ثَنَاءً عَلَيْكَ أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ',
    transliteration:
      'Allāhumma innī a‘ūdhu biriḍāka min sakhaṭika, wa bimu‘āfātika min ‘uqūbatika, wa a‘ūdhu bika minka; lā uḥṣī thanā’an ‘alayka Anta kamā athnayta ‘alā nafsik.',
    translation:
      'O Allah, I seek refuge in Your pleasure from Your anger, in Your pardon from Your punishment, and I seek refuge in You from You. I cannot count all praises due to You; You are as You have praised Yourself.',
    hadithSource: 'Sahih Muslim 486 · Sunan Abi Dawud 879 · Jami‘ at-Tirmidhi 3566 · Ibn Majah 3841',
  },
  {
    id: 'pre_salam_abubakr',
    stage: 'sitting_ending',
    title: 'Abu Bakr’s Pre-Salam Dua (Forgiveness of Soul)',
    positionLabel: 'Final sitting · After Durood Ibrahim before closing Salam',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
    transliteration:
      'Allāhumma innī ẓalamtu nafsī ẓulman kathīrā, wa lā yaghfirudh-dhunūba illā Anta, faghfir lī maghfiratan min ‘indika warḥamnī, innaka Antal-Ghafūrur-Raḥīm.',
    translation:
      'O Allah, I have greatly wronged myself, and none forgives sins except You. So grant me a great forgiveness from Yourself and have mercy on me; truly You are the Most Forgiving, Most Merciful.',
    hadithSource: 'Sahih al-Bukhari 834, 6326 · Sahih Muslim 2705 · Jami‘ at-Tirmidhi 3531',
    extraNote:
      'Taught directly by the Prophet ﷺ when Abu Bakr as-Siddiq (RA) asked: “Teach me a Dua I can make inside my prayer.”',
  },
  {
    id: 'pre_salam_muadh',
    stage: 'sitting_ending',
    title: 'Mu‘adh’s Pre-Salam Dua (Help in Dhikr, Gratitude & Excellence)',
    positionLabel: 'Final sitting before Salam (or directly after every prayer)',
    repeatLabel: '1× after every Salah',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allāhumma a‘innī ‘alā dhikrika wa shukrika wa ḥusni ‘ibādatik.',
    translation:
      'O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.',
    hadithSource: 'Sunan Abi Dawud 1522 · Sunan an-Nasa’i 1303 · Musnad Ahmad 22119 (Sahih)',
    extraNote:
      'The Prophet ﷺ held Mu‘adh ibn Jabal’s hand and said: “By Allah, I love you, Mu‘adh! Never forget to say this at the end of every prayer.”',
  },
  {
    id: 'istikharah_full',
    stage: 'qunut_janazah',
    title: 'Complete Salat al-Istikharah Dua (Guidance in Decisions)',
    positionLabel: 'After 2 Rak‘ahs of Istikharah (name your exact decision inside)',
    repeatLabel: '1×',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ',
    transliteration:
      'Allāhumma innī astakhīruka bi‘ilmika, wa astaqdiruka biqudratika, wa as’aluka min faḍlikal-‘aẓīm, fa-innaka taqdiru wa lā aqdir, wa ta‘lamu wa lā a‘lam, wa Anta ‘Allāmul-ghuyūb. Allāhumma in kunta ta‘lamu anna hādhal-amra khayrun lī fī dīnī wa ma‘āshī wa ‘āqibati amrī faqdurhu lī wa yassirhu lī thumma bārik lī fīh; wa in kunta ta‘lamu anna hādhal-amra sharrun lī fī dīnī wa ma‘āshī wa ‘āqibati amrī faṣrifhu ‘annī waṣrifnī ‘anhu waqdur liyal-khayra ḥaythu kāna thumma arḍinī bih.',
    translation:
      'O Allah, I seek Your guidance by Your knowledge, I seek ability by Your power, and I ask You of Your immense bounty; for You have power while I do not, You know while I do not, and You are the Knower of all unseen matters. O Allah, if You know this matter is good for me in my religion, livelihood, and ultimate outcome, decree it for me, make it easy, and bless it for me; and if You know it is harmful for me, turn it away from me, turn me away from it, decree good for me wherever it may be, and make me pleased with it.',
    hadithSource: 'Sahih al-Bukhari 1162 · Sunan Abi Dawud 1538 · Jami‘ at-Tirmidhi 480',
  },
  {
    id: 'eid_takbirat_text',
    stage: 'qunut_janazah',
    title: 'Eid Takbirat & Days of Tashriq Chant',
    positionLabel: 'Walking to Eid Prayer & after Fard Prayers (9–13 Dhu al-Hijjah)',
    repeatLabel: 'Abundantly',
    arabic:
      'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ',
    transliteration:
      'Allāhu Akbar, Allāhu Akbar, Lā ilāha illallāh, wallāhu Akbar, Allāhu Akbar, wa lillāhil-ḥamd.',
    translation:
      'Allah is the Greatest, Allah is the Greatest; there is no deity worthy of worship except Allah; Allah is the Greatest, Allah is the Greatest, and to Allah belongs all praise.',
    hadithSource: 'Musannaf Ibn Abi Shaybah · Reported from Ibn Mas‘ud & ‘Umar (RA)',
  },
  {
    id: 'after_no_preventer',
    stage: 'after_salah',
    title: 'Post-Salah Tawhid & Contentment Dua (La Mani‘a Lima A‘tayta)',
    positionLabel: 'Seated after Fard Salah right after Allahumma Antas-Salam',
    repeatLabel: '1×',
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
    transliteration:
      'Lā ilāha illallāhu waḥdahū lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ‘alā kulli shay’in qadīr. Allāhumma lā māni‘a limā a‘ṭayta, wa lā mu‘ṭiya limā mana‘ta, wa lā yanfa‘u dhal-jaddi minkal-jadd.',
    translation:
      'None has the right to be worshipped but Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things Capable. O Allah, none can withhold what You give, none can give what You withhold, and wealth or status cannot benefit anyone against Your decree.',
    hadithSource: 'Sahih al-Bukhari 844 · Sahih Muslim 593 · Sunan Abi Dawud 1505 · Sunan an-Nasa’i 1341',
  },
];

/**
 * Single pure Sahih-Hadith Vertical Line of Namaz Posture ("Pray as you have seen me praying")
 * Compulsory Pillars (Fard) marked cleanly with isCompulsory: true -> rendered in Gold.
 */
export const SAHIH_POSTURE_TIMELINE: SahihPostureStep[] = [
  {
    stepNumber: 1,
    postureKey: 'standing',
    title: '1. Face Qiblah Standing & Intend in Your Heart',
    arabicTitle: 'الْقِيَامُ وَالنِّيَّةُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'Before opening the prayer — standing upright with calm feet shoulder-width apart',
    postureDetails:
      'Stand upright facing the Ka‘bah (Qiblah) with eyes lowered gently toward where your forehead will touch in Sujud. Form a quiet, sincere intention (Niyyah) in your heart for the specific prayer — never uttering intention aloud, as no Sahih Hadith narrates verbal intention.',
    whatToSayArabic: 'النِّيَّةُ مَحَلُّهَا الْقَلْبُ',
    whatToSayTransliteration: 'Silent heart intention (no spoken words)',
    whatToSayMeaning:
      'Actions are judged solely by sincere heart intentions; standing upright facing Qiblah is a Compulsory pillar for every able worshipper.',
    allHadithReferences: [
      'Qur’an 2:144 (Qiblah)',
      'Sahih al-Bukhari 1 (Intentions)',
      'Sahih al-Bukhari 631 (“Pray as you saw me pray”)',
      'Sahih al-Bukhari 757 & 1117 (Standing Pillar)',
      'Sahih Muslim 1907',
    ],
  },
  {
    stepNumber: 2,
    postureKey: 'standing',
    title: '2. Takbirat al-Ihram (Opening Takbir)',
    arabicTitle: 'تَكْبِيرَةُ الْإِحْرَامِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'At the exact moment of entering Salah while raising both hands',
    postureDetails:
      'Raise both open palms (fingers naturally together, not stiffly spread) parallel to your shoulders or earlobes facing Qiblah while saying “Allahu Akbar”. Once spoken, worldly speech and distractions are sealed outside.',
    whatToSayArabic: 'اللَّهُ أَكْبَرُ',
    whatToSayTransliteration: 'Allāhu Akbar',
    whatToSayMeaning:
      'Allah is the Greatest. The Prophet ﷺ said: “Its key is purification, its opening barrier is the Takbir, and its closing seal is the Taslim.”',
    allHadithReferences: [
      'Sahih al-Bukhari 735, 738 (Raising hands to shoulders/ears)',
      'Sahih Muslim 390, 498',
      'Sunan Abi Dawud 61, 722',
      'Jami‘ at-Tirmidhi 238, 255',
      'Sunan an-Nasa’i 876',
      'Sunan Ibn Majah 858',
    ],
    linkedDuaIds: ['takbir'],
  },
  {
    stepNumber: 3,
    postureKey: 'hands_folded',
    title: '3. Fold Right Hand Over Left & Recite Opening Dua (Istiftah)',
    arabicTitle: 'الْقَبْضُ وَدُعَاءُ الِاسْتِفْتَاحِ',
    isCompulsory: false,
    rulingLabel: 'Authentic Sunnah',
    whenSaid: 'Quietly in the 1st rak‘ah right after Takbirat al-Ihram and before Al-Fatihah',
    postureDetails:
      'Place the palm of your right hand over the back of your left hand, wrist, and forearm on your chest (or slightly above the navel). Keep gaze steady toward the Sujud spot — never look up to the sky (Sahih al-Bukhari 750).',
    whatToSayArabic:
      'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
    whatToSayTransliteration:
      'Subḥānaka Allāhumma wa biḥamdika, wa tabāraka-smuka, wa ta‘ālā jadduka, wa lā ilāha ghayruk.',
    whatToSayMeaning:
      'Glory and praise be to You, O Allah; blessed is Your Name, exalted is Your Majesty, and there is no deity besides You. (Or recite “Allāhumma bā‘id baynī…” from Bukhari 744.)',
    allHadithReferences: [
      'Sahih al-Bukhari 740 (Right hand over left forearm), 744, 750',
      'Sahih Muslim 401, 598, 771',
      'Sunan Abi Dawud 759, 776',
      'Jami‘ at-Tirmidhi 243, 252',
      'Sunan an-Nasa’i 887, 899',
      'Sunan Ibn Majah 809',
    ],
    linkedDuaIds: ['sana', 'istiftah_alt', 'istiftah_wajjahtu', 'istiftah_allahu_akbar_kabira'],
  },
  {
    stepNumber: 4,
    postureKey: 'hands_folded',
    title: '4. Recite Ta‘awwudh, Surah Al-Fatihah & Additional Surah',
    arabicTitle: 'الْقِرَاءَةُ وَالْفَاتِحَةُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar · Al-Fatihah)',
    whenSaid: 'In every rak‘ah (add a second Surah in the 1st and 2nd rak‘ahs)',
    postureDetails:
      'Seek refuge in Allah silently, recite Bismillah softly, then recite Surah Al-Fatihah distinctly verse by verse (pausing cleanly at each Ayah ending — Abu Dawud 4001), ending with “Āmīn”. In rak‘ahs 1 & 2, recite another Surah calmly afterward.',
    whatToSayArabic:
      'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ... آمِين',
    whatToSayTransliteration:
      'A‘ūdhu billāhi minash-shayṭānir-rajīm · Bismillāhir-Raḥmānir-Raḥīm · [Surah Al-Fatihah] · Āmīn',
    whatToSayMeaning:
      '“There is no valid prayer for one who does not recite the Opening of the Book (Al-Fatihah).” Reciting Al-Fatihah in every rak‘ah is Compulsory.',
    allHadithReferences: [
      'Sahih al-Bukhari 756, 761, 780',
      'Sahih Muslim 394, 396',
      'Sunan Abi Dawud 822, 932, 4001',
      'Jami‘ at-Tirmidhi 247, 248',
      'Sunan an-Nasa’i 910, 926',
      'Sunan Ibn Majah 837',
    ],
    linkedDuaIds: ['taawwudh', 'fatihah'],
  },
  {
    stepNumber: 5,
    postureKey: 'bowing',
    title: '5. Ruku‘ (Calm Bowing with Level Spine)',
    arabicTitle: 'الرُّكُوعُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'Raise hands saying “Allāhu Akbar” while descending; recite Tasbih while settled flat',
    postureDetails:
      'Raise both hands to shoulders saying “Allāhu Akbar”, then bow cleanly with palms grasping knees tightly (fingers spaced apart), arms held slightly away from the ribcage, back completely level like water wouldn’t spill, and head aligned evenly with the spine (neither raised nor dropped). Settle still with complete tranquility (Tuma’ninah).',
    whatToSayArabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    whatToSayTransliteration: 'Subḥāna Rabbiyal-‘Aẓīm (3× or more in odd counts)',
    whatToSayMeaning:
      'Glory be to my Lord, the Most Great. Pause calmly until every bone and joint settles comfortably in bowing.',
    allHadithReferences: [
      'Sahih al-Bukhari 735, 757, 792, 794, 828',
      'Sahih Muslim 484, 487, 498, 772',
      'Sunan Abi Dawud 730, 859, 870',
      'Jami‘ at-Tirmidhi 260, 261',
      'Sunan an-Nasa’i 1027, 1044',
      'Sunan Ibn Majah 872, 888',
    ],
    linkedDuaIds: ['ruku', 'ruku_subbuhun', 'ruku_ghfirli', 'ruku_surrender'],
  },
  {
    stepNumber: 6,
    postureKey: 'rising',
    title: '6. I‘tidal (Rising Completely Upright After Ruku‘)',
    arabicTitle: 'الِاعْتِدَالُ بَعْدَ الرُّكُوعِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'Say “Sami‘Allāhu liman ḥamidah” while rising; say “Rabbanā wa lakal-ḥamd” once standing',
    postureDetails:
      'Raise both hands while rising straight until EVERY vertebra returns squarely to its upright resting place with complete stillness. Never rush from Ruku‘ straight down to Sujud — Allah does not look at a prayer where one’s spine does not straighten upright between Ruku‘ and Sujud (Ahmad 16297).',
    whatToSayArabic:
      'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
    whatToSayTransliteration:
      'Sami‘Allāhu liman ḥamidah · Rabbanā wa lakal-ḥamdu ḥamdan kathīran ṭayyiban mubārakan fīh.',
    whatToSayMeaning:
      'Allah hears whoever praises Him. Our Lord, to You belongs abundant, pure, and blessed praise!',
    allHadithReferences: [
      'Sahih al-Bukhari 735, 789, 795, 799, 800',
      'Sahih Muslim 392, 471, 476, 771',
      'Sunan Abi Dawud 847, 855',
      'Jami‘ at-Tirmidhi 266',
      'Sunan an-Nasa’i 1061, 1068',
      'Musnad Ahmad 16297',
    ],
    linkedDuaIds: ['itidal', 'itidal_full'],
  },
  {
    stepNumber: 7,
    postureKey: 'prostrating',
    title: '7. First Sujud (Prostration on All Seven Bones)',
    arabicTitle: 'السَّجْدَةُ الْأُولَى',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'Say “Allāhu Akbar” descending (no hand raise); recite Tasbih & Dua once grounded',
    postureDetails:
      'Touch down smoothly and rest ALL 7 bones firmly on the floor: (1) Forehead AND nose together, (2–3) both flat palms beside shoulders/ears fingers pointing Qiblah, (4–5) both knees, and (6–7) undersides of toes of both feet pressed toward Qiblah with heels together. Lift forearms completely off the ground and keep elbows comfortably out from your sides.',
    whatToSayArabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
    whatToSayTransliteration: 'Subḥāna Rabbiyal-A‘lā (3×) + heartfelt Dua',
    whatToSayMeaning:
      'Glory be to my Lord, the Most High. “The closest a servant comes to his Lord is while in prostration — so increase your supplication there.”',
    allHadithReferences: [
      'Sahih al-Bukhari 803, 807, 809, 812, 822',
      'Sahih Muslim 482, 483, 490, 493, 772',
      'Sunan Abi Dawud 870, 894, 897',
      'Jami‘ at-Tirmidhi 272, 273, 277',
      'Sunan an-Nasa’i 1094, 1101',
      'Sunan Ibn Majah 883, 892',
    ],
    linkedDuaIds: ['sujud', 'sujud_all_sins', 'sujud_satisfaction'],
  },
  {
    stepNumber: 8,
    postureKey: 'sitting',
    title: '8. Jalsah (Calm Upright Sitting Between the Two Sujuds)',
    arabicTitle: 'الْجَلْسَةُ بَيْنَ السَّجْدَتَيْنِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'Rise saying “Allāhu Akbar”, sit calmly upright (Iftirash) and ask forgiveness',
    postureDetails:
      'Say “Allāhu Akbar” while rising, flatten your left foot and sit squarely upon it while keeping your right foot propped upright with toes pointing toward the Qiblah (Iftirash). Place palms comfortably on thighs near knees. Pause until every bone settles peacefully before descending again.',
    whatToSayArabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَاجْبُرْنِي، وَارْزُقْنِي',
    whatToSayTransliteration:
      'Rabbighfir lī, warḥamnī, wahdinī, wajburnī, warzuqnī (or “Rabbighfir lī” twice).',
    whatToSayMeaning:
      'My Lord, forgive me, have mercy on me, guide me, mend me, and grant me provision. Never skip settling upright here.',
    allHadithReferences: [
      'Sahih al-Bukhari 757, 820, 828',
      'Sahih Muslim 471, 498',
      'Sunan Abi Dawud 850, 960',
      'Jami‘ at-Tirmidhi 284',
      'Sunan an-Nasa’i 1145',
      'Sunan Ibn Majah 897, 898',
    ],
    linkedDuaIds: ['jalsah'],
  },
  {
    stepNumber: 9,
    postureKey: 'prostrating',
    title: '9. Second Sujud (Completing the Rak‘ah)',
    arabicTitle: 'السَّجْدَةُ الثَّانِيَةُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar)',
    whenSaid: 'Say “Allāhu Akbar” going down; recite Tasbih & Dua calmly while settled',
    postureDetails:
      'Perform the second prostration on all 7 bones with the exact same stillness and lifted forearms as the first. Then push up to stand for the next rak‘ah (resting for a brief moment seated — Jalsat al-Istirahah — per Bukhari 823) saying “Allāhu Akbar”.',
    whatToSayArabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى ۝ اللَّهُ أَكْبَرُ',
    whatToSayTransliteration: 'Subḥāna Rabbiyal-A‘lā (3×) · Allāhu Akbar (rising)',
    whatToSayMeaning:
      'Completes one full rak‘ah. Repeat steps 4–9 cleanly for the 2nd rak‘ah.',
    allHadithReferences: [
      'Sahih al-Bukhari 757, 823, 824',
      'Sahih Muslim 482, 490',
      'Sunan Abi Dawud 844',
      'Musnad Ahmad 2247',
    ],
    linkedDuaIds: ['sujud'],
  },
  {
    stepNumber: 10,
    postureKey: 'sitting',
    title: '10. Middle Sitting & At-Tashahhud (After 2nd Rak‘ah)',
    arabicTitle: 'التَّشَهُّدُ الْأَوَّلُ',
    isCompulsory: false,
    rulingLabel: 'Strongly Emphasized (Wajib / Confirmed Sunnah)',
    whenSaid: 'After finishing the 2nd Sujud of the 2nd rak‘ah (in 3- and 4-rak‘ah prayers)',
    postureDetails:
      'Sit in Iftirash (on flattened left foot, right toes braced toward Qiblah). Left palm rests open on left knee; curl ring & pinky fingers of right hand, make a gentle circle with thumb & middle finger, and raise the right index finger toward Qiblah keeping gaze on it. After Tashahhud, rise raising hands to shoulders saying “Allāhu Akbar” (Bukhari 739).',
    whatToSayArabic:
      'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    whatToSayTransliteration:
      'At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt… Ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan ‘abduhū wa rasūluh.',
    whatToSayMeaning:
      'Keep this middle sitting crisp and moderate without lengthening into extra Duas before rising for the 3rd rak‘ah (reciting only Al-Fatihah silently in rak‘ahs 3 & 4 of Fard).',
    allHadithReferences: [
      'Sahih al-Bukhari 739, 827, 830, 831',
      'Sahih Muslim 402, 579, 580',
      'Sunan Abi Dawud 968, 986',
      'Jami‘ at-Tirmidhi 289, 294',
      'Sunan an-Nasa’i 1168, 1265',
      'Sunan Ibn Majah 899',
    ],
    linkedDuaIds: ['tashahhud'],
  },
  {
    stepNumber: 11,
    postureKey: 'sitting',
    title: '11. Final Sitting (Tawarruk), Tashahhud, Durood & Pre-Salam Duas',
    arabicTitle: 'الْجُلُوسُ الْأَخِيرُ وَالصَّلَاةُ الْإِبْرَاهِيمِيَّةُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar · Final Sitting)',
    whenSaid: 'Seated at the end of the final rak‘ah before closing Salam',
    postureDetails:
      'In prayers with two sittings (3- & 4-rak‘ah prayers), sit in Tawarruk: rest your left hip directly on the ground, tuck the left shin underneath your right leg, and keep your right foot propped upright facing Qiblah (Bukhari 828). Point the right index finger cleanly while reciting Tashahhud, then Durood Ibrahim, then the 4 Protections & personal Prophetic Duas.',
    whatToSayArabic:
      'التَّحِيَّاتُ... ۝ اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ... ۝ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ...',
    whatToSayTransliteration:
      'At-Tashahhud · Allāhumma ṣalli ‘alā Muḥammad… (Durood Ibrahim) · Allāhumma innī a‘ūdhu bika min ‘adhābi jahannam…',
    whatToSayMeaning:
      'Complete praise of Allah, peace & blessings upon Prophet Muhammad ﷺ and Ibrahim (AS), and earnest refuge from Hellfire, the grave, trials of life/death, and the Dajjal — then ask Allah freely from authentic Duas!',
    allHadithReferences: [
      'Sahih al-Bukhari 828 (Tawarruk sitting), 831, 834, 835, 3370',
      'Sahih Muslim 402, 406, 588, 2705',
      'Sunan Abi Dawud 963, 976, 1522',
      'Jami‘ at-Tirmidhi 292, 3531',
      'Sunan an-Nasa’i 1261, 1287, 1303',
    ],
    linkedDuaIds: ['tashahhud', 'durood', 'pre_salam', 'pre_salam_abubakr', 'pre_salam_muadh'],
  },
  {
    stepNumber: 12,
    postureKey: 'salam',
    title: '12. Closing Taslim (Right then Left) & Post-Salah Adhkar',
    arabicTitle: 'التَّسْلِيمُ وَالْأَذْكَارُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory (Fard Pillar · Closing Taslim)',
    whenSaid: 'Turning the face smoothly right until cheek is visible from behind, then left',
    postureDetails:
      'Turn your head calmly to the right saying “As-salāmu ‘alaykum wa raḥmatullāh”, then turn smoothly to the left repeating “As-salāmu ‘alaykum wa raḥmatullāh”. Never wave your palms sideways when saying Salam (Sahih Muslim 431). Remain seated briefly for Istighfar (3×), Tasbih Fatimah (33·33·34), and Ayat al-Kursi.',
    whatToSayArabic:
      'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ ۝ أَسْتَغْفِرُ اللَّهَ (٣) ۝ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ',
    whatToSayTransliteration:
      'As-salāmu ‘alaykum wa raḥmatullāh (Right & Left) · Astaghfirullāh (3×) · Allāhumma Antas-Salām…',
    whatToSayMeaning:
      'Peace and mercy of Allah be upon you (exiting Salah cleanly), followed immediately by seeking forgiveness and glorifying Allah.',
    allHadithReferences: [
      'Sahih al-Bukhari 837, 844, 6329',
      'Sahih Muslim 431, 582, 591, 593, 597',
      'Sunan Abi Dawud 996, 1505, 1523',
      'Jami‘ at-Tirmidhi 295',
      'Sunan an-Nasa’i 1319, 1341, 9928',
    ],
    linkedDuaIds: ['salam', 'after_istighfar', 'after_no_preventer', 'tasbih_fatimah'],
  },
];

/**
 * Complete Wudu Steps highlighting Gold Compulsory Pillars (Qur'an 5:6) vs Authentic Sunnah steps.
 */
export const WUDU_COMPULSORY_TIMELINE: WuduVerticalStep[] = [
  {
    stepNumber: 1,
    title: '1. Heart Intention (Niyyah) & Say Bismillah',
    arabicTitle: 'النِّيَّةُ وَالتَّسْمِيَةُ',
    isCompulsory: true,
    rulingLabel: 'Compulsory Condition & Opening (Niyyah + Bismillah)',
    arabicDua: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillāh',
    duaMeaning: 'In the name of Allah (whispered silently if inside a restroom).',
    instruction:
      'Intend calmly in your heart to purify yourself for Salah (Bukhari 1) and begin in the name of Allah (“There is no complete Wudu for one who does not mention Allah’s name upon it” — Abu Dawud 101).',
    references: ['Sahih al-Bukhari 1', 'Sunan Abi Dawud 101', 'Jami‘ at-Tirmidhi 25', 'Sunan Ibn Majah 399'],
  },
  {
    stepNumber: 2,
    title: '2. Wash Both Hands to the Wrists (3×)',
    arabicTitle: 'غَسْلُ الْكَفَّيْنِ',
    isCompulsory: false,
    rulingLabel: 'Authentic Sunnah',
    instruction:
      'Wash both palms, backs of hands, and wrists three times cleanly, interlacing fingers and moving tight rings so water reaches beneath.',
    references: ['Sahih al-Bukhari 159, 164', 'Sahih Muslim 226', 'Sunan Abi Dawud 142'],
  },
  {
    stepNumber: 3,
    title: '3. Rinse Mouth (Madmadah) & Cleanse Nostrils (Istinshaq) (3×)',
    arabicTitle: 'الْمَضْمَضَةُ وَالِاسْتِنْشَاقُ',
    isCompulsory: false,
    rulingLabel: 'Emphasized Sunnah (Part of Face Purity)',
    instruction:
      'Take one handful of fresh water to rinse the mouth thoroughly and draw lightly into the nostrils, exhaling gently using the left hand (3×). Avoid deep inhaling while fasting (Abu Dawud 142).',
    references: ['Sahih al-Bukhari 161, 185', 'Sahih Muslim 237', 'Sunan Abi Dawud 140, 142', 'Jami‘ at-Tirmidhi 38'],
  },
  {
    stepNumber: 4,
    title: '4. Wash the Entire Face Completely',
    arabicTitle: 'غَسْلُ الْوَجْهِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory Pillar (Fard · Qur’an 5:6)',
    instruction:
      'Wash the entire face from the normal hairline down beneath the chin, and from earlobe to earlobe (once is Compulsory; 3× is Sunnah). Run wet fingers gently through a thick beard (Abu Dawud 145).',
    references: ['Qur’an 5:6 (“Wash your faces…”)', 'Sahih al-Bukhari 140, 159', 'Sahih Muslim 226', 'Sunan Abi Dawud 145'],
  },
  {
    stepNumber: 5,
    title: '5. Wash Both Forearms Up To & Including the Elbows',
    arabicTitle: 'غَسْلُ الْيَدَيْنِ إِلَى الْمِرْفَقَيْنِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory Pillar (Fard · Qur’an 5:6)',
    instruction:
      'Wash the right forearm starting from the fingertips all the way up past the elbow joint completely, then the left forearm (once is Compulsory; 3× is Sunnah). Never leave dry spots behind the elbows.',
    references: ['Qur’an 5:6 (“…and your arms to the elbows”)', 'Sahih al-Bukhari 159, 168', 'Sahih Muslim 246'],
  },
  {
    stepNumber: 6,
    title: '6. Wipe the Wet Head (Masah) & Clean Ears',
    arabicTitle: 'مَسْحُ الرَّأْسِ وَالْأُذُنَيْنِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory Pillar (Fard · Qur’an 5:6)',
    instruction:
      'With freshly wetted hands, wipe smoothly across the head from the front hairline to the nape of the neck and back again once (Compulsory). Immediately clean the inner curves and outer backs of both ears using the same moisture (Sunnah — Abu Dawud 121).',
    references: ['Qur’an 5:6 (“…wipe over your heads”)', 'Sahih al-Bukhari 185', 'Sahih Muslim 235', 'Sunan Abi Dawud 121'],
  },
  {
    stepNumber: 7,
    title: '7. Wash Both Feet Up To & Covering Both Ankles',
    arabicTitle: 'غَسْلُ الرِّجْلَيْنِ إِلَى الْكَعْبَيْنِ',
    isCompulsory: true,
    rulingLabel: 'Compulsory Pillar (Fard · Qur’an 5:6)',
    instruction:
      'Wash the right foot then the left foot cleanly including both ankle bones and backs of the heels, running the left pinky finger between every toe (Abu Dawud 148). “Woe to the dry heels from the Fire!” (Bukhari 60). Sequence (Tartib) & continuity without long dry pauses are Compulsory.',
    references: ['Qur’an 5:6 (“…and wash your feet to the ankles”)', 'Sahih al-Bukhari 60, 159', 'Sahih Muslim 241', 'Sunan Abi Dawud 148'],
  },
  {
    stepNumber: 8,
    title: '8. Recite the Closing Shahadah & Dua of Tawbah',
    arabicTitle: 'الشَّهَادَةُ بَعْدَ الْوُضُوءِ',
    isCompulsory: false,
    rulingLabel: 'Authentic Sunnah (8 Gates of Paradise Open)',
    arabicDua:
      'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ ۝ اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
    transliteration:
      'Ash-hadu an lā ilāha illallāhu waḥdahū lā sharīka lah, wa ash-hadu anna Muḥammadan ‘abduhū wa rasūluh. Allāhumma-j‘alnī minat-tawwābīna waj‘alnī minal-mutaṭahhirīn.',
    duaMeaning:
      'I bear witness that there is no deity except Allah alone without partner, and Muhammad is His servant and Messenger. O Allah, make me among those who constantly repent and those who purify themselves. (Whoever says this cleanly after Wudu has all eight gates of Paradise opened to enter from whichever they wish — Sahih Muslim 234 & Tirmidhi 55!)',
    instruction:
      'Turn face gently upward/forward after drying off or finishing and recite this Shahadah & Dua quietly.',
    references: ['Sahih Muslim 234', 'Jami‘ at-Tirmidhi 55', 'Sunan Abi Dawud 169', 'Sunan Ibn Majah 470'],
  },
];

export const WUDU_NULLIFIERS = [
  'Anything exiting from the front or back private passages (urine, stool, wind/gas — Bukhari 135, Muslim 225).',
  'Deep sleep lying down where awareness is completely lost (Abu Dawud 203; light dozing sitting upright firmly does not break Wudu — Muslim 376).',
  'Loss of consciousness, fainting, or intoxication.',
  'Direct skin-to-skin contact with private parts without barrier (Abu Dawud 181 — scholars differ respectfully; washing again is cautious).',
  'Eating camel meat (Sahih Muslim 360 — obligatory in Hanbali fiqh; encouraged cautiously elsewhere).',
  'Heavy flowing blood/pus or mouthful vomiting breaks Wudu according to the Hanafi school (based on Tirmidhi 87 & Companion reports).',
];


export const SALAH_RULES_SECTIONS: SalahRulesSection[] = [
  {
    id: 'conditions',
    title: '8 Conditions Before Salah (Shurut)',
    subtitle: 'Must be met before saying the opening Takbir',
    items: [
      {
        title: 'Pre-Prayer Checklist',
        summary: 'If any condition is knowingly omitted, the prayer is not valid and must be repeated.',
        points: [
          'Islam, sanity (‘Aql), and discernment (Tamyiz).',
          'Proper prayer time has entered (never pray before the window starts).',
          'Ritual purity: free from minor impurity (Wudu) and major impurity (Ghusl).',
          'Physical purity: clean body, clean clothing, and clean prayer spot (free from Najasah).',
          'Covering ‘Awrah properly (men: navel to knees + shoulders covered; women: entire body except face & hands).',
          'Facing the Qiblah toward the Ka‘bah in Makkah (unless unable in severe illness/danger).',
          'Sincere intention (Niyyah) in the heart specifying which prayer you are praying (no need to shout it).',
        ],
        source: 'Classical consensus across all four schools',
      },
    ],
  },
  {
    id: 'pillars',
    title: 'Pillars (Fard) vs Wajib vs Sunnah',
    subtitle: 'What breaks Salah vs what Sajdah Sahw repairs',
    items: [
      {
        title: 'Core Pillars (Arkan / Fard)',
        summary: 'Cannot be skipped even forgetfully — leaving one out requires redoing that rak‘ah or prayer.',
        points: [
          'Opening Takbir (“Allahu Akbar”) & standing (Qiyam) if able.',
          'Reciting Surah Al-Fatihah (in Shafi‘i/Maliki/Hanbali; any Qur’an verse in Hanafi Fard, with Fatihah as Wajib).',
          'Ruku‘ (bowing) with complete stillness (Tuma’ninah).',
          'Rising upright from Ruku‘ (I‘tidal) calmly.',
          'Two Sujuds (prostrations) per rak‘ah with calm sitting (Jalsah) between them.',
          'Final sitting for Tashahhud & closing Salam.',
          'Preserving exact order (Tartib) of every posture.',
        ],
        source: 'Sahih al-Bukhari 757 (Hadith of the one who prayed hastily)',
      },
      {
        title: 'Wajib Duties (Hanafi Category)',
        summary: 'If missed forgetfully, repaired by Sajdah Sahw (no need to restart the prayer).',
        points: [
          'Reciting Surah Al-Fatihah in every rak‘ah & adding a Surah in the first 2 rak‘ahs of Fard (and all of Witr/Sunnah).',
          'Middle sitting after the 2nd rak‘ah in 3- and 4-rak‘ah prayers.',
          'Reciting Tashahhud in both middle and final sittings.',
          'Saying Dua al-Qunut in Witr & extra Takbirs in Eid prayers.',
          'Loud recitation in Fajr/first 2 of Maghrib & Isha, and silent in Dhuhr/Asr.',
        ],
      },
      {
        title: 'Emphasized Sunnahs (Adorning Salah)',
        summary: 'Missing them does NOT invalidate Salah or require Sajdah Sahw, though guarding them multiplies reward.',
        points: [
          'Raising hands for Takbir, opening Sana, Ta‘awwudh, saying “Amin.”',
          'Subhana Rabbiyal-‘Azim (3×) in Ruku‘ and Subhana Rabbiyal-A‘la (3×) in Sujud.',
          'Placing hands correctly (on chest/navel per school) and looking calmly toward the place of Sujud.',
          'Moving toes toward Qiblah during Sujud & reciting Durood + Pre-Salam Dua.',
        ],
      },
    ],
  },
  {
    id: 'forbidden_times',
    title: '3 Strict Forbidden Times (No Voluntary Salah)',
    subtitle: 'Sahih Muslim 831 — Times to avoid starting Salah',
    items: [
      {
        title: 'Three Strict Windows',
        arabic: 'ثَلَاثُ سَاعَاتٍ كَانَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَنْهَانَا أَنْ نُصَلِّيَ فِيهِنَّ',
        summary: '“There are three times in which the Messenger of Allah ﷺ forbade us to pray or bury our dead.”',
        points: [
          'Sunrise: From the moment the sun’s edge appears until it rises completely (~15–20 min).',
          'Solar Zenith (Zawal): When the sun is directly overhead until it clearly declines (~5–10 min before Dhuhr).',
          'Sunset: When the sun turns pale/orange and begins setting until it completely sets.',
          'Also refrain from voluntary Nafl right after praying Fajr (until sunrise clears) and after praying Asr (until sunset). Note: if you still owe THAT day’s Fajr or Asr Fard, pray it immediately!',
        ],
        source: 'Sahih Muslim 831 · Sahih al-Bukhari 581',
      },
    ],
  },
  {
    id: 'sajdah_sahw',
    title: 'Sajdah Sahw (Forgetfulness Prostration)',
    subtitle: 'How to cleanly fix accidental mistakes inside Salah',
    items: [
      {
        title: 'When & How to Perform It',
        summary: 'Two extra prostrations at the end of Salah repair accidental omissions, additions, or doubts.',
        points: [
          'Hanafi Method: In final sitting, finish Tashahhud ONLY, say ONE Salam to the right, perform 2 calm Sujuds saying “Subhana Rabbiyal-A‘la” (3× each), then sit again and recite FULL Tashahhud + Durood + Dua + both Salams.',
          'Shafi‘i / Hanbali Method: Finish Tashahhud + Durood + Dua, perform 2 Sujuds BEFORE Salam, then turn right & left for Salam.',
          'Maliki Method: Do 2 Sujuds BEFORE Salam if something was omitted (Nuqs); AFTER Salam if something extra was added (Ziyadah).',
          'Doubt in rak‘ah count (e.g., “Did I pray 3 or 4?”): Build upon certainty (the LOWER number, 3), complete the extra rak‘ah, then perform Sajdah Sahw (Sahih Muslim 571).',
          'Prayer behind an Imam: If a follower makes a small slip alone, the Imam carries it — DO NOT do Sajdah Sahw separately unless the Imam does.',
        ],
        source: 'Sahih al-Bukhari 1224 · Sahih Muslim 571',
      },
    ],
  },
  {
    id: 'sajdah_tilawah',
    title: 'Sajdah Tilawah (Prostration of Recitation)',
    subtitle: 'Single prostration when reading or hearing a verse of prostration',
    items: [
      {
        title: 'Exact Method & Recitation',
        arabic: 'سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَصَوَّرَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ',
        summary:
          '“My face has prostrated to the One Who created it, fashioned it, and brought forth its hearing and sight by His power and might.” (Tirmidhi 580)',
        points: [
          'Occurs at 14 (Hanafi/Hanbali/Maliki) or 15 (Shafi‘i) marked Qur’anic verses (e.g., 7:206, 13:15, 16:50, 19:58, 32:15, 96:19).',
          'Outside Salah: Stand facing Qiblah with Wudu, say “Allahu Akbar” (no hand raise in Hanafi), perform ONE prostration (say “Subhana Rabbiyal-A‘la” 3× + Dua above), rise saying “Allahu Akbar.” No Tashahhud or Salam required.',
          'Inside Salah: Say “Allahu Akbar,” prostrate once directly from standing, rise saying “Allahu Akbar,” continue reciting or go into Ruku‘.',
        ],
        source: 'Sahih Muslim 771 · Jami‘ at-Tirmidhi 580',
      },
    ],
  },
  {
    id: 'jamaah_masbuq',
    title: 'Congregation (Jama‘ah) & Joining Late (Masbuq)',
    subtitle: '27× reward and exact rules when catching the Imam late',
    items: [
      {
        title: 'Joining Late Without Panic',
        summary: 'Congregational prayer carries 27 times the reward of praying alone (Sahih al-Bukhari 645).',
        points: [
          'What catches a rak‘ah? Catching the Imam standing OR bowed in Ruku‘ (sharing even a moment of stillness with him in Ruku‘ counts as that full rak‘ah!).',
          'If you arrive while the Imam is in Sujud or sitting: join immediately with Takbir — do NOT wait standing for him to rise! That rak‘ah simply doesn’t count, yet you earn full reward for following.',
          'When Imam says Salam: do NOT stand early and do NOT say Salam! Wait until he finishes BOTH Salams, then stand calmly and complete your missed rak‘ahs.',
          'Keep your feet & ankles steady without crowding; fill front gaps first.',
        ],
        source: 'Sahih al-Bukhari 645 · Sunan Abi Dawud 893',
      },
    ],
  },
  {
    id: 'nullifiers',
    title: 'Nullifiers & Common Mistakes to Avoid',
    subtitle: 'Protecting validity, serenity (Khushu‘), and Prophetic perfection',
    items: [
      {
        title: 'What Breaks Salah (Mubtilat)',
        summary: 'Avoid these actions to keep every prayer intact.',
        points: [
          'Deliberate worldly speech, eating, drinking, or loud laughter (loud laughter breaks Wudu too in Hanafi fiqh).',
          'Turning chest/body completely away from Qiblah or losing Wudu.',
          'Excessive continuous unrelated movement (e.g., three consecutive non-prayer motions).',
          'Knowingly exposing ‘Awrah beyond a passing moment or skipping a Pillar without fixing it.',
        ],
      },
      {
        title: 'Frequent Mistakes to Correct Immediately',
        summary: 'Small habits that quietly steal reward and tranquility.',
        points: [
          'Rushing without Tuma’ninah (“pecking like a crow”): every posture must settle completely still before transitioning.',
          'Looking UP toward the sky during Salah — strictly warned against (Sahih al-Bukhari 750). Keep eyes lowered on the Sujud spot.',
          'Crossing directly in front of someone praying without a Sutrah (barrier) — step around or wait.',
          'Letting forearms collapse flat on the ground in Sujud (keep elbows raised off the ground and slightly away from ribs).',
          'Preceding the Imam: moving into Ruku‘ or Sujud before the Imam finishes his Takbir.',
        ],
        source: 'Sahih al-Bukhari 750, 757 · Sahih Muslim 493',
      },
    ],
  },
];
