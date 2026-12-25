/**
 * Offline Worship, Multi-School Wudu/Salah Step Guides, Heart Rescue Duas,
 * Salat al-Istikharah, and Prophetic Wellness Checklist Data.
 */

import { PrayerSchool } from '../utils/prayerTimes';

export interface WuduStep {
  stepNumber: number;
  title: string;
  isCompulsory?: boolean;
  arabicPhrase?: string;
  transliteration?: string;
  englishInstruction: string;
  schoolNotes: Partial<Record<PrayerSchool, string>>;
}

export interface SalahStep {
  stepNumber: number;
  postureKey: 'standing' | 'hands_folded' | 'bowing' | 'rising' | 'prostrating' | 'sitting' | 'salam';
  title: string;
  isCompulsory?: boolean;
  arabicText: string;
  transliteration: string;
  englishMeaning: string;
  schoolNotes: Record<PrayerSchool, string>;
}

export interface RawatibDefinition {
  id: 'fajrPre2' | 'dhuhrPre4' | 'dhuhrPost2' | 'maghribPost2' | 'ishaPost2' | 'duha2' | 'witr';
  title: string;
  rakahs: number;
  category: 'rawatib_12' | 'voluntary';
  virtue: string;
}

export interface HeartRescueSituation {
  id: string;
  title: string;
  subtitle: string;
  arabicDua: string;
  transliteration: string;
  englishMeaning: string;
  actionSteps: string[];
  source: string;
  quranRef?: { label: string; surahNumber: number; ayahNumber: number };
}

export interface PropheticWellnessItem {
  id: string;
  title: string;
  arabicLabel: string;
  category: 'Morning' | 'Nutrition' | 'Body' | 'Evening';
  benefit: string;
  source: string;
}

export const WUDU_STEPS: WuduStep[] = [
  {
    stepNumber: 1,
    title: 'Niyyah (Intention) & Bismillah',
    arabicPhrase: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah',
    englishInstruction:
      'Set a calm intention in your heart to purify yourself for Salah and say Bismillah aloud or quietly before touching water.',
    schoolNotes: {
      Hanafi: 'Intention is Sunnah; reciting Bismillah at the start is Sunnah Mu’akkadah.',
      Shafii: 'Intention in the heart at the first wash of the face is Fard (obligatory).',
      Maliki: 'Intention is Fard; sequence and uninterrupted continuity (Muwalat) are required.',
      Hanbali: 'Intention is a condition; reciting Bismillah when remembered is obligatory.',
      Jafari: 'Intention of Qurbah (nearness to Allah) is obligatory; washing starts directly from the face top-down.',
    },
  },
  {
    stepNumber: 2,
    title: 'Wash Both Hands to the Wrists (3×)',
    englishInstruction:
      'Wash both hands thoroughly up to the wrists, interlacing fingers and removing rings/tight watches so water reaches every fold.',
    schoolNotes: {
      Hanafi: 'Sunnah at the beginning before dipping hands into any vessel.',
      Jafari: 'Rinsing hands before starting (Mustahabb) precedes the face wash.',
    },
  },
  {
    stepNumber: 3,
    title: 'Rinse Mouth (Madmadah) & Nose (Istinshaq) (3×)',
    englishInstruction:
      'Swirl fresh water gently inside the mouth and sniff cool water lightly into the nostrils, blowing it out gently with the left hand.',
    schoolNotes: {
      Hanafi: 'Deep rinsing when not fasting; wiping mouth & nose are Sunnah.',
      Shafii: 'Sunnah Mu’akkadah; avoid deep sniffing while fasting.',
      Hanbali: 'Obligatory inside Wudu according to the relied-upon Hanbali view.',
      Jafari: 'Mustahabb (highly recommended) preparatory purification before washing the face.',
    },
  },
  {
    stepNumber: 4,
    title: 'Wash the Entire Face (3× / Top-to-Chin)',
    isCompulsory: true,
    englishInstruction:
      'Wash from the hairline to beneath the chin, and from earlobe to earlobe. Ensure water passes lightly through the beard.',
    schoolNotes: {
      Hanafi: 'Fard once; 2nd & 3rd times are Sunnah.',
      Shafii: 'Wash slightly beyond hairline and jawline to guarantee completeness.',
      Jafari: 'Mandatory to pour water downwards from top of forehead to tip of chin (not upwards).',
    },
  },
  {
    stepNumber: 5,
    title: 'Wash Right Arm, Then Left Arm Over Elbows',
    isCompulsory: true,
    englishInstruction:
      'Wash the right forearm starting from fingertips up to and including the elbow, then repeat on the left forearm.',
    schoolNotes: {
      Hanafi: 'Includes the elbows completely (3× is Sunnah).',
      Shafii: 'Includes elbows; start with right forearm (Sunnah).',
      Jafari: 'Pour water strictly downward from slightly above the elbow down to the fingertips (right then left).',
    },
  },
  {
    stepNumber: 6,
    title: 'Wipe (Masah) the Head & Ears',
    isCompulsory: true,
    englishInstruction:
      'With freshly moistened hands (or remaining moisture in Ja‘fari), wipe gently over the head and cleanse the inner & outer folds of the ears.',
    schoolNotes: {
      Hanafi: 'Quarter of the head is Fard; wiping whole head & ears is Sunnah.',
      Shafii: 'Any portion of hair/scalp suffices for Fard; full head wipe is Sunnah.',
      Maliki: 'Wiping the entire head front-to-back-to-front is obligatory.',
      Hanbali: 'Wiping the entire head including ears once is obligatory.',
      Jafari: 'Do NOT take new water; use remaining wetness on right palm to wipe front top quarter of the head downward.',
    },
  },
  {
    stepNumber: 7,
    title: 'Wash / Wipe the Feet to Ankles & Closing Dua',
    isCompulsory: true,
    arabicPhrase: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    transliteration:
      "Ash-hadu an la ilaha illAllahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
    englishInstruction:
      'Cleanse right foot then left foot thoroughly up to and covering both ankles (between every toe with the small finger), then recite the Shahadah & Dua of Tawbah.',
    schoolNotes: {
      Hanafi: 'Wash both feet thoroughly including ankles and between toes.',
      Shafii: 'Wash ankles and slightly above with right-first order.',
      Maliki: 'Wash feet carefully rubbing heels and spaces between toes.',
      Hanbali: 'Wash feet up to ankles in strict sequence.',
      Jafari: 'Wipe the top surface of right foot then left foot from toes up to the ankle joint using remaining moisture.',
    },
  },
];

export const SALAH_STEPS: SalahStep[] = [
  {
    stepNumber: 1,
    postureKey: 'standing',
    title: '1. Facing Qiblah & Takbiratul Ihram',
    isCompulsory: true,
    arabicText: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    englishMeaning: 'Allah is the Greatest — entering sacred stillness by leaving worldly thoughts behind.',
    schoolNotes: {
      Hanafi: 'Raise hands until thumbs align near earlobes (chest height for women), then fold below navel.',
      Shafii: 'Raise hands parallel to shoulders/ears, palms facing Qiblah, then fold above navel / below chest.',
      Maliki: 'Raise hands to shoulders while saying Allahu Akbar; may let arms hang naturally at sides (Sadl) or fold.',
      Hanbali: 'Raise hands to shoulders or earlobes, then fold comfortably below the navel or on chest.',
      Jafari: 'Raise both hands beside ears/cheeks while reciting Takbiratul Ihram, then release arms naturally alongside the body (Sadl).',
    },
  },
  {
    stepNumber: 2,
    postureKey: 'hands_folded',
    title: '2. Opening Supplication, Al-Fatihah & Surah',
    isCompulsory: true,
    arabicText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    transliteration: 'Bismillahir-Rahmanir-Rahim. Al-hamdu lillahi Rabbil-‘alamin...',
    englishMeaning: 'Recite Surah Al-Fatihah gently in every rak‘ah, followed by a Surah in the first two rak‘ahs.',
    schoolNotes: {
      Hanafi: 'Open with Subhanaka; recite Bismillah & Ameen softly; follower behind Imam listens quietly without reciting.',
      Shafii: 'Recite Bismillah aloud in loud prayers, recite Al-Fatihah in every rak‘ah even behind Imam, say Ameen aloud.',
      Maliki: 'Omit Bismillah at start of Fatihah inside Fard Salah; fold or Sadl; Ameen silently.',
      Hanbali: 'Recite Istiftah opening Dua; say Bismillah softly; say Ameen aloud in loud prayers.',
      Jafari: 'Bismillah is an inseparable first verse of every Surah recited aloud in Fajr/Maghrib/Isha; recite a complete Surah after Fatihah in rak‘ah 1 & 2 (no Ameen).',
    },
  },
  {
    stepNumber: 3,
    postureKey: 'bowing',
    title: '3. Ruku‘ (Calm Bowing with Level Back)',
    isCompulsory: true,
    arabicText: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    transliteration: 'Subhana Rabbiyal-‘Azim (3×)',
    englishMeaning: 'Glory be to my Lord, the Supreme — palms resting firmly on knees with back straight and gaze downward.',
    schoolNotes: {
      Hanafi: 'Recite “Subhana Rabbiyal-‘Azim” three times; pause calmly with spine level.',
      Shafii: 'Raise hands to shoulders before bowing; say Tasbih 3×.',
      Maliki: 'No hand-raising before Ruku‘; keep knees slightly braced and back flat.',
      Hanbali: 'Raise hands before bowing; say Tasbih 1× (obligatory) or 3× (Sunnah).',
      Jafari: 'Say Takbir before bowing; say “Subhana Rabbiyal-‘Azimi wa bihamdih” (or SubhanAllah 3×); in 2nd rak‘ah before Ruku‘, raise palms in Qunut Dua.',
    },
  },
  {
    stepNumber: 4,
    postureKey: 'rising',
    title: '4. I‘tidal (Standing Upright in Praise)',
    isCompulsory: true,
    arabicText: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ',
    transliteration: "Sami'Allahu liman hamidah · Rabbana wa lakal-hamd",
    englishMeaning: 'Allah hears whoever praises Him. Our Lord, to You belongs all praise.',
    schoolNotes: {
      Hanafi: 'Arms rest naturally at sides while rising calmly to full upright posture.',
      Shafii: 'Raise hands to shoulders while rising; recite Qunut during 2nd rak‘ah of Fajr.',
      Maliki: 'Stand upright calmly for a clear pause (Tuma’ninah) before descending.',
      Hanbali: 'Raise hands while saying Sami‘Allahu liman hamidah.',
      Jafari: 'Stand completely upright and still before reciting Takbir for Sujud.',
    },
  },
  {
    stepNumber: 5,
    postureKey: 'prostrating',
    title: '5. Sujud (Prostration on Seven Bones)',
    isCompulsory: true,
    arabicText: 'سُبْحَانَ رَبِّيَ الأَعْلَى',
    transliteration: "Subhana Rabbiyal-A'la (3×)",
    englishMeaning: 'Glory be to my Lord, the Most High — forehead & nose, both palms, both knees, and toes grounded in complete humility.',
    schoolNotes: {
      Hanafi: 'Knees touch floor first, then palms, then nose & forehead; forearms lifted off ground.',
      Shafii: 'Knees first, hands beside shoulders; point toes toward Qiblah.',
      Maliki: 'Hands may touch slightly ahead of knees; keep elbows clear of sides.',
      Hanbali: 'Knees first; ensure forehead, nose, palms, knees & toes all stay grounded.',
      Jafari: 'Prostrate forehead directly on natural earth/stone/unbleached Turbah (not edible or synthetic cloth); say “Subhana Rabbiyal-A‘la wa bihamdih”.',
    },
  },
  {
    stepNumber: 6,
    postureKey: 'sitting',
    title: '6. Sitting Between Sujud & Tashahhud',
    isCompulsory: true,
    arabicText: 'رَبِّ اغْفِرْ لِي ۝ التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ',
    transliteration: 'Rabbighfir li · At-tahiyyatu lillahi was-salawatu wat-tayyibat...',
    englishMeaning: 'Ask forgiveness cleanly between prostrations, then recite Tashahhud and Salawat upon Ibrahim & Muhammad ﷺ.',
    schoolNotes: {
      Hanafi: 'Sit on left foot with right foot upright; raise index finger briefly at “La ilaha” and lower at “illAllah”.',
      Shafii: 'Iftirash in mid-sitting, Tawarruk in final sitting; point index finger at “illAllah”.',
      Maliki: 'Move index finger gently right-to-left or hold raised during Tashahhud; hands flat on thighs.',
      Hanbali: 'Point index finger during Allah’s remembrance in Tashahhud; Salawat in final sitting.',
      Jafari: 'Say “Astaghfirullaha Rabbi wa atubu ilayh” between prostrations; sit with Tawarruk (left hip resting on floor) and recite Shahadah + Salawat.',
    },
  },
  {
    stepNumber: 7,
    postureKey: 'salam',
    title: '7. Taslim (Concluding Peace)',
    isCompulsory: true,
    arabicText: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    transliteration: 'As-Salamu ‘Alaykum wa Rahmatullah',
    englishMeaning: 'Peace and Allah’s mercy be upon you — turning gently right then left toward angels and fellow worshipers.',
    schoolNotes: {
      Hanafi: 'Turn head right then left saying “As-Salamu ‘Alaykum wa Rahmatullah”.',
      Shafii: 'First Salam to the right is Fard; second Salam to the left is Sunnah.',
      Maliki: 'Single clear Taslim slightly to the right for individual prayer; reply to Imam if behind one.',
      Hanbali: 'Two complete Salams (right then left) are obligatory.',
      Jafari: 'Recite “As-Salamu ‘alayka ayyuhan-Nabiyyu...” then “As-Salamu ‘alaykum wa rahmatullahi wa barakatuh” facing forward/right (1 final Taslim completes Salah).',
    },
  },
];

export const RAWATIB_DEFINITIONS: RawatibDefinition[] = [
  {
    id: 'fajrPre2',
    title: '2 Rak‘ahs Sunnah Before Fajr',
    rakahs: 2,
    category: 'rawatib_12',
    virtue: '“Better than the entire world and everything within it.” (Sahih Muslim 725)',
  },
  {
    id: 'dhuhrPre4',
    title: '4 Rak‘ahs Sunnah Before Dhuhr',
    rakahs: 4,
    category: 'rawatib_12',
    virtue: 'Guarded faithfully by the Messenger ﷺ as gates of heaven open at noon. (Bukhari 1182)',
  },
  {
    id: 'dhuhrPost2',
    title: '2 Rak‘ahs Sunnah After Dhuhr',
    rakahs: 2,
    category: 'rawatib_12',
    virtue: 'Part of the 12 daily Rawatib promising a home built in Jannah. (Sahih Muslim 728)',
  },
  {
    id: 'maghribPost2',
    title: '2 Rak‘ahs Sunnah After Maghrib',
    rakahs: 2,
    category: 'rawatib_12',
    virtue: 'Prays the completion of sunset transition with Al-Kafirun & Al-Ikhlas.',
  },
  {
    id: 'ishaPost2',
    title: '2 Rak‘ahs Sunnah After Isha',
    rakahs: 2,
    category: 'rawatib_12',
    virtue: 'Completes the 12 Rawatib pillars of the day before closing the night.',
  },
  {
    id: 'duha2',
    title: 'Salat ad-Duha (2+ Morning Charity Rak‘ahs)',
    rakahs: 2,
    category: 'voluntary',
    virtue: 'Fulfills the daily charity of all 360 joints of the human body. (Sahih Muslim 720)',
  },
  {
    id: 'witr',
    title: 'Witr Prayer (Odd-Numbered Night Seal)',
    rakahs: 3,
    category: 'voluntary',
    virtue: '“Make Witr the very last prayer of your night.” (Sahih al-Bukhari 998)',
  },
];

export const HEART_RESCUE_SITUATIONS: HeartRescueSituation[] = [
  {
    id: 'anxiety',
    title: 'Overwhelming Anxiety & Tight Chest',
    subtitle: 'Immediate Prophetic Dua for grief, worry & pressure',
    arabicDua: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ',
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayni wa ghalabatir-rijal.",
    englishMeaning:
      'O Allah, I seek refuge in You from anxiety and sorrow, from helplessness and laziness, from cowardice and stinginess, and from crushing debt and overpowering people.',
    actionSteps: [
      'Sit still, breathe out slowly, and drink cool water in 3 calm sips.',
      'Recite HasbunAllahu wa Ni‘mal-Wakil (Qur’an 3:173) 7 times slowly.',
      'Perform 2 brief silent rak‘ahs if able — Salah was the Prophet’s immediate shelter.',
    ],
    source: 'Sahih al-Bukhari 6369',
    quranRef: { label: "Qur'an 13:28", surahNumber: 13, ayahNumber: 28 },
  },
  {
    id: 'istikharah',
    title: 'Tough Choice — Salat al-Istikharah',
    subtitle: 'Seeking Allah’s clear choice in marriage, career & life paths',
    arabicDua:
      'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ',
    transliteration:
      "Allahumma inni astakhiruka bi-'ilmika, wa astaqdiruka bi-qudratika, wa as'aluka min fadlikal-'azim; fa-innaka taqdiru wa la aqdir, wa ta'lamu wa la a'lam, wa Anta 'Allamul-ghuyub...",
    englishMeaning:
      'O Allah, I seek Your guidance by Your knowledge, ability by Your power, and ask from Your immense bounty. For You have power and I do not; You know and I do not; You are the Knower of all hidden things.',
    actionSteps: [
      'Pray 2 non-obligatory rak‘ahs calmly (often Al-Kafirun in 1st, Al-Ikhlas in 2nd).',
      'After Salam (or before Salam), raise hands and recite Dua al-Istikharah naming your specific matter.',
      'Do not wait passively for a dream — consult wise people and walk forward; Allah opens ease or closes harm smoothly.',
    ],
    source: 'Sahih al-Bukhari 1162',
  },
  {
    id: 'anger',
    title: 'Sudden Anger & Heated Moment',
    subtitle: 'Instant Prophetic cool-down before speaking words you regret',
    arabicDua: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration: "A'udhu billahi minash-Shaytanir-rajim",
    englishMeaning: 'I seek refuge in Allah from the accursed Shaytan.',
    actionSteps: [
      'Pause all speech immediately — silence is victory in anger (Ahmad).',
      'Change posture: if standing, sit down; if sitting, lie down (Abu Dawud 4782).',
      'Perform cool Wudu because anger is a spark from fire cooled immediately by water.',
    ],
    source: 'Sahih al-Bukhari 3282 · Sunan Abi Dawud 4782',
  },
  {
    id: 'ruqyah_sickness',
    title: 'Illness, Pain & Healing Ruqyah',
    subtitle: 'Laying your right hand over the place of pain',
    arabicDua: 'أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    transliteration:
      "Adh-hibil-ba'sa Rabban-nas, ishfi wa Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama.",
    englishMeaning:
      'Remove the harm, O Lord of mankind, and grant complete healing, for You alone are the Healer. There is no healing except Your healing—a cure that leaves no illness behind.',
    actionSteps: [
      'Place your right hand directly on the area of discomfort.',
      'Say “Bismillah” 3 times, then “A‘udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir” 7 times (Sahih Muslim 2202).',
      'Recite Al-Fatihah (Surah 1), Ayat al-Kursi (2:255), and the Three Quls (112, 113, 114).',
    ],
    source: 'Sahih al-Bukhari 5743 · Sahih Muslim 2202',
    quranRef: { label: "Qur'an 1:1", surahNumber: 1, ayahNumber: 1 },
  },
  {
    id: 'distress_yunus',
    title: 'Dead-End Distress & Sudden Crisis',
    subtitle: 'The Rescue Supplication of Prophet Yunus (AS)',
    arabicDua: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin.',
    englishMeaning: 'There is no deity except You; exalted are You! Indeed, I have been among the wrongdoers.',
    actionSteps: [
      '“No Muslim ever calls upon Allah with these words for any matter except that Allah responds to him.” (Tirmidhi 3505)',
      'Acknowledge complete dependence on Allah before asking for the specific exit.',
    ],
    source: 'Jami‘ at-Tirmidhi 3505 · Qur’an 21:87',
    quranRef: { label: "Qur'an 21:87", surahNumber: 21, ayahNumber: 87 },
  },
  {
    id: 'debt_sustenance',
    title: 'Financial Pressure & Lawful Sustenance',
    subtitle: 'Prophetic Dua for freedom from debt & sufficiency',
    arabicDua: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration: "Allahummak-fini bi-halalika 'an haramika, wa aghnini bi-fadlika 'amman siwak.",
    englishMeaning:
      'O Allah, suffice me with what You have made lawful against what You have forbidden, and enrich me by Your grace so I need none besides You.',
    actionSteps: [
      'Recite gently each morning and after Salah with sincere reliance and honest work.',
      'Seek Istighfar (Astaghfirullah) abundantly — Noah’s counsel for provision (Qur’an 71:10–12).',
    ],
    source: 'Jami‘ at-Tirmidhi 3563 (Hasan)',
    quranRef: { label: "Qur'an 65:3", surahNumber: 65, ayahNumber: 3 },
  },
];

export const PROPHETIC_WELLNESS_HABITS: PropheticWellnessItem[] = [
  {
    id: 'well_miswak',
    title: 'Miswak / Oral Freshness Before Wudu & Salah',
    arabicLabel: 'السِّوَاك',
    category: 'Morning',
    benefit: 'Purifies the mouth, refreshes focus, and brings immediate pleasure to Allah.',
    source: 'Sahih al-Bukhari 887',
  },
  {
    id: 'well_honey_dates',
    title: 'Morning Honey Water & Dates (Odd Number)',
    arabicLabel: 'العَسَلُ وَالتَّمْر',
    category: 'Morning',
    benefit: 'Gentle natural morning energy and Prophetic protection for the day.',
    source: 'Sahih al-Bukhari 5445 & 5680',
  },
  {
    id: 'well_water_3sips',
    title: 'Drink Water Seated in 3 Calm Breaths',
    arabicLabel: 'الشُّرْبُ ثَلَاثًا',
    category: 'Nutrition',
    benefit: 'Prevents hurried gulping and restores calm digestion with Bismillah & Alhamdulillah.',
    source: 'Sahih Muslim 2028',
  },
  {
    id: 'well_one_third',
    title: 'Eat Lightly (1/3 Food · 1/3 Water · 1/3 Breath)',
    arabicLabel: 'ثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ',
    category: 'Nutrition',
    benefit: 'Guards vitality, mental clarity, and lightness during Salah.',
    source: 'Jami‘ at-Tirmidhi 2380 (Sahih)',
  },
  {
    id: 'well_olive_blackseed',
    title: 'Pure Olive Oil & Pinch of Black Seed',
    arabicLabel: 'الزَّيْتُونُ وَالحَبَّةُ السَّوْدَاء',
    category: 'Nutrition',
    benefit: 'Nourishment from blessed Prophetic staples known for longevity and immunity.',
    source: 'Tirmidhi 1851 · Bukhari 5688',
  },
  {
    id: 'well_walk_qaylulah',
    title: 'Brisk Walk & Brief Midday Qaylulah Rest',
    arabicLabel: 'المَشْيُ وَالقَيْلُولَة',
    category: 'Body',
    benefit: 'Restores energy cleanly so night worship (Tahajjud) stays vibrant.',
    source: 'Sahih al-Bukhari 6281 · Sunan Ibn Majah',
  },
  {
    id: 'well_smile_salam',
    title: 'Warm Smile & Initiating Salam First',
    arabicLabel: 'التَّبَسُّمُ وَالسَّلَام',
    category: 'Body',
    benefit: 'Melts social tension, lifts moods, and counts as daily charity.',
    source: 'Jami‘ at-Tirmidhi 1956',
  },
  {
    id: 'well_sleep_right',
    title: 'Early Sleep After Isha on Right Side + 3 Quls',
    arabicLabel: 'النَّوْمُ مُبَكِّرًا عَلَى الأَيْمَن',
    category: 'Evening',
    benefit: 'Avoids pointless late chatter so you wake refreshed for Fajr and Tahajjud.',
    source: 'Sahih al-Bukhari 568 & 6314',
  },
];
