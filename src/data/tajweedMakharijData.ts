/**
 * Complete Makharij al-Huruf (5 Articulation Zones & All 28 Arabic Letters)
 * plus Mutashabihat (Similar Verses Comparison) for Hifz precision.
 */

export type MakhrajZoneId = 'jawf' | 'halq' | 'lisan' | 'shafatan' | 'khayshum';

export interface MakhrajZoneInfo {
  id: MakhrajZoneId;
  nameEnglish: string;
  nameArabic: string;
  anatomicalDesc: string;
  lettersSummary: string;
}

export interface MakhrajLetterCard {
  id: string;
  zone: MakhrajZoneId;
  letter: string;
  nameEnglish: string;
  transliteration: string;
  exactPoint: string;
  howToArticulate: string;
  commonMistake: string;
  quranPracticeWord: string;
  sampleVerseRef: string;
  surahNumber: number;
  ayahNumber: number;
}

export interface MutashabihPair {
  id: string;
  title: string;
  verseA: { ref: string; arabic: string; clue: string; surah: number; ayah: number };
  verseB: { ref: string; arabic: string; clue: string; surah: number; ayah: number };
  memoryAnchor: string;
}

export const MAKHRAJ_ZONES: MakhrajZoneInfo[] = [
  {
    id: 'jawf',
    nameEnglish: 'Al-Jawf (Oral & Throat Cavity)',
    nameArabic: 'الْجَوْف',
    anatomicalDesc: 'Open space running through throat and mouth for elongated vowel sounds (Madd).',
    lettersSummary: 'ا (Alif Madd) · و (Waw Madd) · ي (Ya Madd)',
  },
  {
    id: 'halq',
    nameEnglish: 'Al-Halq (Deep, Mid & Upper Throat)',
    nameArabic: 'الْحَلْق',
    anatomicalDesc: 'Three distinct levels along the larynx and pharynx.',
    lettersSummary: 'ء هـ (Deep) · ع ح (Middle) · غ خ (Upper)',
  },
  {
    id: 'lisan',
    nameEnglish: 'Al-Lisan (Root, Mid, Side & Tip of Tongue)',
    nameArabic: 'اللِّسَان',
    anatomicalDesc: 'Ten detailed articulation points using back, middle, edges, and tip of tongue.',
    lettersSummary: 'ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث',
  },
  {
    id: 'shafatan',
    nameEnglish: 'Ash-Shafatan (Upper & Lower Lips)',
    nameArabic: 'الشَّفَتَان',
    anatomicalDesc: 'Inner lower lip with upper incisors, or gentle meeting/rounding of both lips.',
    lettersSummary: 'ف · و · ب · م',
  },
  {
    id: 'khayshum',
    nameEnglish: 'Al-Khayshum (Nasal Passage)',
    nameArabic: 'الْخَيْشُوم',
    anatomicalDesc: 'Upper nasal cavity producing resonant Ghunnah vibration for Noon & Meem.',
    lettersSummary: 'نّ · مّ (Ghunnah 2-count resonance)',
  },
];

export const MAKHRAJ_LETTERS: MakhrajLetterCard[] = [
  {
    id: 'alif_madd',
    zone: 'jawf',
    letter: 'ا / و / ي',
    nameEnglish: 'Huroof al-Madd (Elongated Vowels)',
    transliteration: 'ā / ū / ī',
    exactPoint: 'Empty space of throat and mouth (Al-Jawf)',
    howToArticulate:
      'Keep mouth gently open without touching tongue or lips so air flows smoothly for 2, 4, or 6 counts.',
    commonMistake: 'Closing the throat nasalizing Alif or pinching lips too tight on Waw Madd.',
    quranPracticeWord: 'قَالُوا ۝ فِيهَا',
    sampleVerseRef: 'Al-Fatihah 1:1',
    surahNumber: 1,
    ayahNumber: 1,
  },
  {
    id: 'hamzah_ha',
    zone: 'halq',
    letter: 'ء / هـ',
    nameEnglish: 'Hamzah & Ha’ (Deepest Throat)',
    transliteration: '’ / h',
    exactPoint: 'Aqsa al-Halq (Lowest vocal cords near chest)',
    howToArticulate:
      'Hamzah releases crisply from vocal cords; Ha’ flows effortlessly with warm breath (not pinched).',
    commonMistake: 'Making Ha’ sound raspy like ح or softening Hamzah completely.',
    quranPracticeWord: 'اهْدِنَا ۝ أَنْعَمْتَ',
    sampleVerseRef: 'Al-Fatihah 1:6',
    surahNumber: 1,
    ayahNumber: 6,
  },
  {
    id: 'ayn_haa',
    zone: 'halq',
    letter: 'ع / ح',
    nameEnglish: '‘Ayn & Hā’ (Middle Throat)',
    transliteration: '‘ / ḥ',
    exactPoint: 'Wasat al-Halq (Epiglottis / Middle Pharynx)',
    howToArticulate:
      'Constrict the mid-throat slightly—‘Ayn voiced gently without choking, Hā’ crisp voiceless whisper like fogging glass.',
    commonMistake: 'Swallowing ‘Ayn into an English “A” or turning sharp Hā’ into airy Ha’ (هـ).',
    quranPracticeWord: 'نَعْبُدُ ۝ الرَّحْمَٰنِ',
    sampleVerseRef: 'Al-Fatihah 1:5',
    surahNumber: 1,
    ayahNumber: 5,
  },
  {
    id: 'ghayn_khaa',
    zone: 'halq',
    letter: 'غ / خ',
    nameEnglish: 'Ghayn & Khā’ (Upper Throat)',
    transliteration: 'gh / kh',
    exactPoint: 'Adna al-Halq (Top of throat near uvula)',
    howToArticulate:
      'Elevated heavy sound near the soft palate: Ghayn smooth like gargling gently, Khā’ clear without excessive scraping.',
    commonMistake: 'Over-scraping Khā’ harshly or pronouncing Ghayn too thin.',
    quranPracticeWord: 'غَيْرِ الْمَغْضُوبِ ۝ خَالِقُ',
    sampleVerseRef: 'Al-Fatihah 1:7',
    surahNumber: 1,
    ayahNumber: 7,
  },
  {
    id: 'qaf_kaf',
    zone: 'lisan',
    letter: 'ق / ك',
    nameEnglish: 'Qāf (Heavy) & Kāf (Light)',
    transliteration: 'q / k',
    exactPoint: 'Deepest back of tongue against soft palate (ق) vs hard/soft junction (ك)',
    howToArticulate:
      'Qāf hits further back with deep fullness and Qalqalah bounce when sukoon; Kāf strikes slightly forward with crisp light breath.',
    commonMistake: 'Turning heavy Qāf into English K or omitting Qalqalah bounce on الْحَقّ.',
    quranPracticeWord: 'الْحَقُّ ۝ إِيَّاكَ',
    sampleVerseRef: 'Al-Fatihah 1:5',
    surahNumber: 1,
    ayahNumber: 5,
  },
  {
    id: 'jim_shin_ya',
    zone: 'lisan',
    letter: 'ج / ش / ي',
    nameEnglish: 'Jīm, Shīn & Yā’ (Middle Tongue)',
    transliteration: 'j / sh / y',
    exactPoint: 'Center of tongue rising to hard upper palate',
    howToArticulate:
      'Jīm closes cleanly then bounces cleanly (no soft “zh” French sound); Shīn spreads airy hissing (Tafashshi); Yā’ flows gently.',
    commonMistake: 'Pronouncing Jīm like “zh” or flattening Shīn near teeth.',
    quranPracticeWord: 'يَوْمِ ۝ الشَّيْطَانِ ۝ جَنَّاتٍ',
    sampleVerseRef: 'Al-Fatihah 1:4',
    surahNumber: 1,
    ayahNumber: 4,
  },
  {
    id: 'dad',
    zone: 'lisan',
    letter: 'ض',
    nameEnglish: 'Dād (Side Edge of Tongue)',
    transliteration: 'ḍ',
    exactPoint: 'Left, right, or both side edges of tongue pressing upper back molars',
    howToArticulate:
      'Unique to Arabic: press lateral tongue edge against upper molars and let sound stretch lightly (Istitalah) before release.',
    commonMistake: 'Turning Dād into a heavy Dāl (د) or Zā’ (ظ).',
    quranPracticeWord: 'وَلَا الضَّالِّينَ',
    sampleVerseRef: 'Al-Fatihah 1:7',
    surahNumber: 1,
    ayahNumber: 7,
  },
  {
    id: 'lam_nun_ra',
    zone: 'lisan',
    letter: 'ل / ن / ر',
    nameEnglish: 'Lām, Nūn & Rā’ (Front Edge & Tip)',
    transliteration: 'l / n / r',
    exactPoint: 'Front curved tongue edge to upper gum ridge behind front teeth',
    howToArticulate:
      'Lām glides smoothly; Nūn pairs tongue tap with subtle nasal hum; Rā’ taps ONCE (never excessive trill rolling).',
    commonMistake: 'Heavy “R” rolling multiple times or making Lām heavy outside the Name Allah.',
    quranPracticeWord: 'الرَّحِيمِ ۝ نَسْتَعِينُ',
    sampleVerseRef: 'Al-Fatihah 1:3',
    surahNumber: 1,
    ayahNumber: 3,
  },
  {
    id: 'ta_dal_taa',
    zone: 'lisan',
    letter: 'ط / د / ت',
    nameEnglish: 'Tā’ (Heavy), Dāl & Tā’ (Light)',
    transliteration: 'ṭ / d / t',
    exactPoint: 'Tip of tongue against inner root/gum base of top front teeth',
    howToArticulate:
      'Tā’ (ط) fills mouth upward with heavy elevation; Dāl & Tā’ remain crisp and light (Hams whisper on ت when sukoon).',
    commonMistake: 'Using heavy Tā’ (ط) sound for light Tā’ (ت), or adding buzzing “ts” to Tā’.',
    quranPracticeWord: 'الصِّرَاطَ ۝ الْمُسْتَقِيمَ',
    sampleVerseRef: 'Al-Fatihah 1:6',
    surahNumber: 1,
    ayahNumber: 6,
  },
  {
    id: 'sad_zay_sin',
    zone: 'lisan',
    letter: 'ص / ز / س',
    nameEnglish: 'Sād (Heavy), Zāy & Sīn (Whistle)',
    transliteration: 'ṣ / z / s',
    exactPoint: 'Tip of tongue near lower inner front incisors',
    howToArticulate:
      'Air channels cleanly through front teeth creating sharp whistle (Safir): Sād lifts back tongue for depth; Zāy & Sīn stay bright.',
    commonMistake: 'Rounding lips forward during Sād (lips stay relaxed; back tongue lifts!).',
    quranPracticeWord: 'الصِّرَاطَ ۝ أُنْزِلَ ۝ بِسْمِ',
    sampleVerseRef: 'Al-Fatihah 1:6',
    surahNumber: 1,
    ayahNumber: 6,
  },
  {
    id: 'za_dhal_tha',
    zone: 'lisan',
    letter: 'ظ / ذ / ث',
    nameEnglish: 'Zā’ (Heavy), Dhāl & Thā’ (Interdental)',
    transliteration: 'ẓ / dh / th',
    exactPoint: 'Very tip of tongue touching bottom edge of upper front teeth',
    howToArticulate:
      'Gently peek tongue tip to upper tooth edge: Thā’ as in “think”, Dhāl as in “this”, Zā’ heavy counterpart.',
    commonMistake: 'Pronouncing Dhāl/Zā’ as buzzing Zāy (ز) or Thā’ as Sīn (س).',
    quranPracticeWord: 'الَّذِينَ ۝ ثُمَّ ۝ عَظِيمًا',
    sampleVerseRef: 'Al-Fatihah 1:7',
    surahNumber: 1,
    ayahNumber: 7,
  },
  {
    id: 'fa_waw_ba_mim',
    zone: 'shafatan',
    letter: 'ف / و / ب / م',
    nameEnglish: 'Fā’, Wāw, Bā’ & Mīm (Lip Letters)',
    transliteration: 'f / w / b / m',
    exactPoint: 'Top front teeth on inner lower lip (ف) · Both lips rounded/closed (و ب م)',
    howToArticulate:
      'Round lips completely in tight circle for non-Madd Wāw; press softly without tension for Bā’ & Mīm.',
    commonMistake: 'Saying Wāw with English V sound or blowing out Bā’ like English P.',
    quranPracticeWord: 'بِسْمِ ۝ وَإِيَّاكَ ۝ فَأَمَّا',
    sampleVerseRef: 'Al-Fatihah 1:1',
    surahNumber: 1,
    ayahNumber: 1,
  },
  {
    id: 'ghunnah',
    zone: 'khayshum',
    letter: 'نّ / مّ',
    nameEnglish: 'Ghunnah (Nasal Resonance)',
    transliteration: 'nn / mm (2 counts)',
    exactPoint: 'Al-Khayshum (Upper nasal cavity)',
    howToArticulate:
      'Hold doubled Nūn (نّ) or doubled Mīm (مّ) cleanly for two full unhurried rhythmic beats vibrating softly through nose.',
    commonMistake: 'Skipping past doubled نّ/مّ in 0.5 beats like ordinary letters.',
    quranPracticeWord: 'إِنَّا ۝ ثُمَّ ۝ النَّاسِ',
    sampleVerseRef: 'An-Nas 114:1',
    surahNumber: 114,
    ayahNumber: 1,
  },
];

export const MUTASHABIHAT_PAIRS: MutashabihPair[] = [
  {
    id: 'mut_baqarah_araf_garden',
    title: 'Adam & Hawwa Entering Paradise',
    verseA: {
      ref: 'Al-Baqarah 2:35',
      arabic: 'وَكُلَا مِنْهَا رَغَدًا حَيْثُ شِئْتُمَا',
      clue: 'Uses وَكُلَا (and eat freely from it with abundance رَغَدًا).',
      surah: 2,
      ayah: 35,
    },
    verseB: {
      ref: 'Al-A‘raf 7:19',
      arabic: 'فَكُلَا مِنْ حَيْثُ شِئْتُمَا',
      clue: 'Uses فَكُلَا (without مِنْهَا and without رَغَدًا).',
      surah: 7,
      ayah: 19,
    },
    memoryAnchor: 'Surah Al-Baqarah starts richly with “wa kula minha raghadan” — Baqarah is the longer expanded Madani chapter!',
  },
  {
    id: 'mut_falaq_nas_refuge',
    title: 'Seeking Refuge at Dawn vs Hearts',
    verseA: {
      ref: 'Al-Falaq 113:1',
      arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      clue: '1 Attribute of Allah (Lord of Daybreak) guarding against 4 external harms.',
      surah: 113,
      ayah: 1,
    },
    verseB: {
      ref: 'An-Nas 114:1–3',
      arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ',
      clue: '3 Attributes of Allah (Lord, King, God of mankind) guarding against 1 inner whisperer.',
      surah: 114,
      ayah: 1,
    },
    memoryAnchor: 'Guarding the inner heart (An-Nas) invokes THREE majestic Titles of Allah because internal whispers are subtler than external night.',
  },
  {
    id: 'mut_baqarah_ali_imran_huda',
    title: 'Who Are Those Rightly Guided?',
    verseA: {
      ref: 'Al-Baqarah 2:5',
      arabic: 'أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ',
      clue: 'Has هُدًى مِّن رَّبِّهِمْ (“from their Lord”) near opening of Qur’an.',
      surah: 2,
      ayah: 5,
    },
    verseB: {
      ref: 'Luqman 31:5',
      arabic: 'أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ',
      clue: 'Identical ending to Baqarah 2:5, preceded in 31:4 by yuqimunas-salah & yutunaz-zakah (present tense) instead of past tense in 2:3!',
      surah: 31,
      ayah: 5,
    },
    memoryAnchor: 'Al-Baqarah 2:3 lists believers already practicing; Luqman 31:4 uses present-tense verbs describing the Muhsinin.',
  },
  {
    id: 'mut_shura_taghabun',
    title: 'With Hardship Comes Ease',
    verseA: {
      ref: 'Ash-Sharh 94:5',
      arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
      clue: 'Begins with فـَ (Fa-inna): connected directly to the uplift of the Prophet’s chest.',
      surah: 94,
      ayah: 5,
    },
    verseB: {
      ref: 'Ash-Sharh 94:6',
      arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
      clue: 'Repeats without فـَ (Inna ma‘al-‘usri yusra) — one definite “the hardship”, two indefinite “eases”!',
      surah: 94,
      ayah: 6,
    },
    memoryAnchor: 'Arabic grammar gem: Al-‘Usr repeats with “Al-” (one hardship), while Yusr lacks “Al-” twice (two distinct eases triumph over one hardship).',
  },
];
