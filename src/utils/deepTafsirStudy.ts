import { PreciseTafsir } from './verseTafsir';
import { VerseRevelationContext } from '../data/quranRevelationHistory';
import { RelatedHadith } from '../types/quran';

export type NoteTone =
  | 'core'
  | 'context'
  | 'action'
  | 'linguistic'
  | 'warning'
  | 'connection';

export interface TafsirNoteGroup {
  id: string;
  label: string;
  tone: NoteTone;
  points: string[];
}

export interface ConceptQuestion {
  id: string;
  question: string;
  shortAnswer: string;
  deeperInsight: string;
}

export interface CrossRefAyah {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  theme: string;
  sharedIntention: string;
  shortQuote: string;
}

export interface DeepNoteTafsirResult {
  oneLineAnswer: string;
  keyTakeaways: string[];
  notes: TafsirNoteGroup[];
  questions: ConceptQuestion[];
  crossReferences: CrossRefAyah[];
}

interface CuratedDeepStudy {
  oneLineAnswer: string;
  keyTakeaways: string[];
  notes: TafsirNoteGroup[];
  questions: ConceptQuestion[];
  explicitCrossRefs?: Array<{ surah: number; ayah: number; note: string }>;
}

interface IntentionCluster {
  id: string;
  theme: string;
  keywords: string[];
  defaultConnection: string;
  ayahs: Array<{
    surahNumber: number;
    ayahNumber: number;
    surahName: string;
    shortQuote: string;
  }>;
}

const INTENTION_CLUSTERS: IntentionCluster[] = [
  {
    id: 'tawhid',
    theme: 'Pure Oneness (Tawhid)',
    keywords: ['one god', 'oneness', 'no deity', 'only god', 'associate', 'shirk', 'alone', 'sovereignty', 'eternal', 'begotten', 'lord of the worlds'],
    defaultConnection: 'Anchors the heart in worship of Allah alone, rejecting every false partner or dependence.',
    ayahs: [
      { surahNumber: 112, ayahNumber: 1, surahName: 'Al-Ikhlas', shortQuote: 'Say, "He is Allah, [who is] One,"' },
      { surahNumber: 2, ayahNumber: 255, surahName: 'Al-Baqarah', shortQuote: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of [all] existence.' },
      { surahNumber: 2, ayahNumber: 163, surahName: 'Al-Baqarah', shortQuote: 'And your god is one God. There is no deity [worthy of worship] except Him.' },
      { surahNumber: 59, ayahNumber: 22, surahName: 'Al-Hashr', shortQuote: 'Knower of the unseen and the witnessed. He is the Entirely Merciful, the Especially Merciful.' },
      { surahNumber: 57, ayahNumber: 3, surahName: 'Al-Hadid', shortQuote: 'He is the First and the Last, the Ascendant and the Intimate.' },
    ],
  },
  {
    id: 'mercy_forgiveness',
    theme: 'Mercy & Forgiveness',
    keywords: ['mercy', 'merciful', 'forgive', 'forgiveness', 'repent', 'repentance', 'pardon', 'compassion', 'despair', 'sin', 'sins'],
    defaultConnection: 'Reminds the believer that Allah’s mercy exceeds every sin and opens the door of repentance.',
    ayahs: [
      { surahNumber: 39, ayahNumber: 53, surahName: 'Az-Zumar', shortQuote: 'Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.' },
      { surahNumber: 7, ayahNumber: 156, surahName: 'Al-A‘raf', shortQuote: 'My mercy encompasses all things.' },
      { surahNumber: 6, ayahNumber: 54, surahName: 'Al-An‘am', shortQuote: 'Your Lord has decreed upon Himself mercy.' },
      { surahNumber: 110, ayahNumber: 3, surahName: 'An-Nasr', shortQuote: 'Ask forgiveness of Him. Indeed, He is ever Accepting of repentance.' },
      { surahNumber: 25, ayahNumber: 70, surahName: 'Al-Furqan', shortQuote: 'Allah will replace their evil deeds with good.' },
    ],
  },
  {
    id: 'salah_worship',
    theme: 'Salah & Humble Worship',
    keywords: ['prayer', 'salah', 'namaz', 'worship', 'prostrate', 'prostration', 'bow', 'ruku', 'sujud', 'devotion', 'establish prayer'],
    defaultConnection: 'Establishes Salah as the living bond between servant and Lord that protects the heart from evil.',
    ayahs: [
      { surahNumber: 29, ayahNumber: 45, surahName: 'Al-‘Ankabut', shortQuote: 'Indeed, prayer prohibits immorality and wrongdoing.' },
      { surahNumber: 20, ayahNumber: 14, surahName: 'Ta-Ha', shortQuote: 'So worship Me and establish prayer for My remembrance.' },
      { surahNumber: 2, ayahNumber: 45, surahName: 'Al-Baqarah', shortQuote: 'And seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive [to Allah].' },
      { surahNumber: 23, ayahNumber: 2, surahName: 'Al-Mu’minun', shortQuote: 'They who are during their prayer humbly submissive.' },
      { surahNumber: 96, ayahNumber: 19, surahName: 'Al-‘Alaq', shortQuote: 'Prostrate and draw near [to Allah].' },
    ],
  },
  {
    id: 'patience_ease',
    theme: 'Patience & Ease After Hardship',
    keywords: ['patience', 'patient', 'hardship', 'ease', 'difficulty', 'burden', 'trial', 'trials', 'test', 'steadfast', 'grief', 'sorrow', 'sabr'],
    defaultConnection: 'Assures the tested soul that hardship never stands alone — ease and divine closeness walk with it.',
    ayahs: [
      { surahNumber: 94, ayahNumber: 5, surahName: 'Ash-Sharh', shortQuote: 'For indeed, with hardship [will be] ease.' },
      { surahNumber: 2, ayahNumber: 153, surahName: 'Al-Baqarah', shortQuote: 'Indeed, Allah is with the patient.' },
      { surahNumber: 2, ayahNumber: 286, surahName: 'Al-Baqarah', shortQuote: 'Allah does not charge a soul except [with that within] its capacity.' },
      { surahNumber: 39, ayahNumber: 10, surahName: 'Az-Zumar', shortQuote: 'The patient will be given their reward without account.' },
      { surahNumber: 65, ayahNumber: 7, surahName: 'At-Talaq', shortQuote: 'Allah will bring about, after hardship, ease.' },
    ],
  },
  {
    id: 'guidance_light',
    theme: 'Guidance, Light & Straight Path',
    keywords: ['guide', 'guidance', 'straight path', 'path', 'light', 'darkness', 'astray', 'nur', 'hidayat', 'blind', 'illuminate'],
    defaultConnection: 'Reveals how Allah lifts hearts out of confusion into the clear light of divine guidance.',
    ayahs: [
      { surahNumber: 1, ayahNumber: 6, surahName: 'Al-Fatihah', shortQuote: 'Guide us to the straight path.' },
      { surahNumber: 24, ayahNumber: 35, surahName: 'An-Nur', shortQuote: 'Allah is the Light of the heavens and the earth.' },
      { surahNumber: 2, ayahNumber: 257, surahName: 'Al-Baqarah', shortQuote: 'Allah is the ally of those who believe. He brings them out from darknesses into the light.' },
      { surahNumber: 6, ayahNumber: 153, surahName: 'Al-An‘am', shortQuote: 'This is My path, which is straight, so follow it.' },
      { surahNumber: 5, ayahNumber: 16, surahName: 'Al-Ma’idah', shortQuote: 'By which Allah guides those who pursue His pleasure to the ways of peace.' },
    ],
  },
  {
    id: 'dhikr_tranquility',
    theme: 'Remembrance & Tranquility of Heart',
    keywords: ['remember', 'remembrance', 'dhikr', 'heart', 'hearts', 'peace', 'tranquility', 'tranquillity', 'calm', 'comfort', 'anxiety'],
    defaultConnection: 'Shows that lasting calm is never found in fleeting comfort, but in conscious remembrance of Allah.',
    ayahs: [
      { surahNumber: 13, ayahNumber: 28, surahName: 'Ar-Ra‘d', shortQuote: 'Unquestionably, by the remembrance of Allah hearts are assured.' },
      { surahNumber: 2, ayahNumber: 152, surahName: 'Al-Baqarah', shortQuote: 'So remember Me; I will remember you.' },
      { surahNumber: 33, ayahNumber: 41, surahName: 'Al-Ahzab', shortQuote: 'Remember Allah with much remembrance.' },
      { surahNumber: 48, ayahNumber: 4, surahName: 'Al-Fath', shortQuote: 'He sent down tranquillity into the hearts of the believers.' },
      { surahNumber: 89, ayahNumber: 28, surahName: 'Al-Fajr', shortQuote: 'Return to your Lord, well-pleased and pleasing [to Him].' },
    ],
  },
  {
    id: 'gratitude_favors',
    theme: 'Gratitude & Counting Blessings',
    keywords: ['grateful', 'gratitude', 'thankful', 'thank', 'blessing', 'blessings', 'favor', 'favors', 'bounty', 'deny', 'praise', 'shukr'],
    defaultConnection: 'Calls the believer to recognize visible and unseen blessings and respond with thankful obedience.',
    ayahs: [
      { surahNumber: 14, ayahNumber: 7, surahName: 'Ibrahim', shortQuote: 'If you are grateful, I will surely increase you [in favor].' },
      { surahNumber: 55, ayahNumber: 13, surahName: 'Ar-Rahman', shortQuote: 'So which of the favors of your Lord would you deny?' },
      { surahNumber: 16, ayahNumber: 18, surahName: 'An-Nahl', shortQuote: 'And if you should count the favors of Allah, you could not enumerate them.' },
      { surahNumber: 93, ayahNumber: 11, surahName: 'Ad-Duha', shortQuote: 'But as for the favor of your Lord, report [it].' },
      { surahNumber: 31, ayahNumber: 12, surahName: 'Luqman', shortQuote: 'Whoever is grateful is grateful for [the benefit of] himself.' },
    ],
  },
  {
    id: 'charity_spending',
    theme: 'Charity, Generosity & Social Care',
    keywords: ['spend', 'charity', 'zakah', 'zakat', 'poor', 'needy', 'orphan', 'wealth', 'generous', 'give', 'feed', 'sadaqah'],
    defaultConnection: 'Transforms wealth from hoarding into mercy for the poor, orphan, and struggling neighbor.',
    ayahs: [
      { surahNumber: 2, ayahNumber: 261, surahName: 'Al-Baqarah', shortQuote: 'Like a seed [of grain] which grows seven spikes; in each spike is a hundred grains.' },
      { surahNumber: 3, ayahNumber: 92, surahName: 'Ali ‘Imran', shortQuote: 'Never will you attain the good [reward] until you spend [in the way of Allah] from that which you love.' },
      { surahNumber: 107, ayahNumber: 3, surahName: 'Al-Ma‘un', shortQuote: 'And does not encourage the feeding of the poor.' },
      { surahNumber: 76, ayahNumber: 8, surahName: 'Al-Insan', shortQuote: 'And they give food in spite of love for it to the needy, the orphan, and the captive.' },
      { surahNumber: 92, ayahNumber: 18, surahName: 'Al-Layl', shortQuote: '[He] who gives [from] his wealth to purify himself.' },
    ],
  },
  {
    id: 'accountability_hereafter',
    theme: 'Hereafter, Justice & Accountability',
    keywords: ['judgment', 'resurrection', 'hereafter', 'recompense', 'account', 'justice', 'weigh', 'deed', 'deeds', 'fire', 'hell', 'paradise', 'jannah', 'garden', 'loss'],
    defaultConnection: 'Places every worldly choice under eternal justice so no good goes unnoticed and no harm unaddressed.',
    ayahs: [
      { surahNumber: 99, ayahNumber: 7, surahName: 'Az-Zalzalah', shortQuote: 'So whoever does an atom’s weight of good will see it.' },
      { surahNumber: 103, ayahNumber: 3, surahName: 'Al-‘Asr', shortQuote: 'Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.' },
      { surahNumber: 21, ayahNumber: 47, surahName: 'Al-Anbiya', shortQuote: 'And We place the scales of justice for the Day of Resurrection.' },
      { surahNumber: 67, ayahNumber: 2, surahName: 'Al-Mulk', shortQuote: '[He] who created death and life to test you [as to] which of you is best in deed.' },
      { surahNumber: 1, ayahNumber: 4, surahName: 'Al-Fatihah', shortQuote: 'Sovereign of the Day of Recompense.' },
    ],
  },
  {
    id: 'tawakkul_dua',
    theme: 'Reliance (Tawakkul) & Answering Dua',
    keywords: ['trust', 'rely', 'relies', 'call upon', 'dua', 'respond', 'answer', 'near', 'help', 'seek help', 'sufficient', 'protect'],
    defaultConnection: 'Teaches that turning sincerely to Allah in need brings His nearness, protection, and sufficiency.',
    ayahs: [
      { surahNumber: 2, ayahNumber: 186, surahName: 'Al-Baqarah', shortQuote: 'And when My servants ask you concerning Me — indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.' },
      { surahNumber: 65, ayahNumber: 3, surahName: 'At-Talaq', shortQuote: 'And whoever relies upon Allah — then He is sufficient for him.' },
      { surahNumber: 40, ayahNumber: 60, surahName: 'Ghafir', shortQuote: 'Call upon Me; I will respond to you.' },
      { surahNumber: 3, ayahNumber: 159, surahName: 'Ali ‘Imran', shortQuote: 'And when you have decided, then rely upon Allah.' },
      { surahNumber: 1, ayahNumber: 5, surahName: 'Al-Fatihah', shortQuote: 'It is You we worship and You we ask for help.' },
    ],
  },
  {
    id: 'parents_family',
    theme: 'Parents, Family & Mercy at Home',
    keywords: ['parent', 'parents', 'mother', 'father', 'wife', 'wives', 'husband', 'spouse', 'child', 'children', 'family', 'kin', 'relatives'],
    defaultConnection: 'Positions family honor, gentle speech to parents, and marital mercy as core acts of faith.',
    ayahs: [
      { surahNumber: 17, ayahNumber: 23, surahName: 'Al-Isra', shortQuote: 'And your Lord has decreed that you not worship except Him, and to parents, good treatment.' },
      { surahNumber: 30, ayahNumber: 21, surahName: 'Ar-Rum', shortQuote: 'And He placed between you affection and mercy.' },
      { surahNumber: 31, ayahNumber: 14, surahName: 'Luqman', shortQuote: 'Be grateful to Me and to your parents.' },
      { surahNumber: 46, ayahNumber: 15, surahName: 'Al-Ahqaf', shortQuote: 'His mother carried him with hardship and gave birth to him with hardship.' },
      { surahNumber: 25, ayahNumber: 74, surahName: 'Al-Furqan', shortQuote: 'Our Lord, grant us from among our wives and offspring comfort to our eyes.' },
    ],
  },
  {
    id: 'protection_refuge',
    theme: 'Divine Protection & Seeking Refuge',
    keywords: ['refuge', 'evil', 'envy', 'whisper', 'whisperer', 'shaytan', 'satan', 'devil', 'harm', 'darkness', 'protect', 'guard', 'enemy'],
    defaultConnection: 'Equips the believer to seek refuge in the Creator’s power against unseen whispers and visible harm.',
    ayahs: [
      { surahNumber: 113, ayahNumber: 1, surahName: 'Al-Falaq', shortQuote: 'Say, "I seek refuge in the Lord of daybreak."' },
      { surahNumber: 114, ayahNumber: 1, surahName: 'An-Nas', shortQuote: 'Say, "I seek refuge in the Lord of mankind."' },
      { surahNumber: 16, ayahNumber: 98, surahName: 'An-Nahl', shortQuote: 'So when you recite the Qur’an, [first] seek refuge in Allah from Satan.' },
      { surahNumber: 23, ayahNumber: 97, surahName: 'Al-Mu’minun', shortQuote: 'My Lord, I seek refuge in You from the incitements of the devils.' },
      { surahNumber: 3, ayahNumber: 173, surahName: 'Ali ‘Imran', shortQuote: 'Sufficient for us is Allah, and [He is] the best Disposer of affairs.' },
    ],
  },
  {
    id: 'creation_signs',
    theme: 'Cosmic Signs & Deep Reflection',
    keywords: ['heaven', 'heavens', 'earth', 'sky', 'sun', 'moon', 'star', 'stars', 'rain', 'sea', 'mountain', 'mountains', 'night', 'day', 'create', 'creation', 'reflect', 'reason', 'understand'],
    defaultConnection: 'Invites the intellect to read nature as a living book pointing straight back to its Wise Designer.',
    ayahs: [
      { surahNumber: 3, ayahNumber: 190, surahName: 'Ali ‘Imran', shortQuote: 'Indeed, in the creation of the heavens and the earth and the alternation of the night and the day are signs for those of understanding.' },
      { surahNumber: 41, ayahNumber: 53, surahName: 'Fussilat', shortQuote: 'We will show them Our signs in the horizons and within themselves.' },
      { surahNumber: 21, ayahNumber: 30, surahName: 'Al-Anbiya', shortQuote: 'And We made from water every living thing.' },
      { surahNumber: 88, ayahNumber: 17, surahName: 'Al-Ghashiyah', shortQuote: 'Then do they not look at the camels — how they are created?' },
      { surahNumber: 50, ayahNumber: 6, surahName: 'Qaf', shortQuote: 'Have they not looked at the heaven above them — how We structured it?' },
    ],
  },
  {
    id: 'quran_knowledge',
    theme: 'Revelation, Knowledge & Reading',
    keywords: ['quran', 'qur’an', 'book', 'read', 'recite', 'knowledge', 'wisdom', 'pen', 'teach', 'taught', 'reveal', 'scripture', 'truth', 'doubt'],
    defaultConnection: 'Affirms that revealed knowledge paired with humility is the true map for human wisdom.',
    ayahs: [
      { surahNumber: 96, ayahNumber: 1, surahName: 'Al-‘Alaq', shortQuote: 'Recite in the name of your Lord who created.' },
      { surahNumber: 2, ayahNumber: 2, surahName: 'Al-Baqarah', shortQuote: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.' },
      { surahNumber: 20, ayahNumber: 114, surahName: 'Ta-Ha', shortQuote: 'And say, "My Lord, increase me in knowledge."' },
      { surahNumber: 17, ayahNumber: 82, surahName: 'Al-Isra', shortQuote: 'And We send down of the Qur’an that which is healing and mercy for the believers.' },
      { surahNumber: 38, ayahNumber: 29, surahName: 'Sad', shortQuote: '[This is] a blessed Book which We have revealed to you, that they might reflect upon its verses.' },
    ],
  },
  {
    id: 'fasting_taqwa',
    theme: 'Fasting, Restraint & Taqwa',
    keywords: ['fast', 'fasting', 'ramadan', 'taqwa', 'god-conscious', 'self-control', 'righteous', 'piety', 'desire', 'fear of allah'],
    defaultConnection: 'Links physical discipline and restraint directly to cultivating inner God-consciousness (Taqwa).',
    ayahs: [
      { surahNumber: 2, ayahNumber: 183, surahName: 'Al-Baqarah', shortQuote: 'Decreed upon you is fasting as it was decreed upon those before you that you may become righteous.' },
      { surahNumber: 49, ayahNumber: 13, surahName: 'Al-Hujurat', shortQuote: 'Indeed, the most noble of you in the sight of Allah is the most righteous of you.' },
      { surahNumber: 2, ayahNumber: 197, surahName: 'Al-Baqarah', shortQuote: 'And take provisions, but indeed, the best provision is fear of Allah.' },
      { surahNumber: 65, ayahNumber: 2, surahName: 'At-Talaq', shortQuote: 'And whoever fears Allah — He will make for him a way out.' },
    ],
  },
  {
    id: 'purpose_sincerity',
    theme: 'Purpose of Life & Sincerity',
    keywords: ['purpose', 'meaning', 'life', 'death', 'sincere', 'sincerity', 'best in deed', 'intention', 'truthful'],
    defaultConnection: 'Strips away distraction and answers the ultimate question: why am I here, and what truly lasts?',
    ayahs: [
      { surahNumber: 51, ayahNumber: 56, surahName: 'Adh-Dhariyat', shortQuote: 'And I did not create the jinn and mankind except to worship Me.' },
      { surahNumber: 67, ayahNumber: 2, surahName: 'Al-Mulk', shortQuote: '[He] who created death and life to test you [as to] which of you is best in deed.' },
      { surahNumber: 98, ayahNumber: 5, surahName: 'Al-Bayyinah', shortQuote: 'And they were not commanded except to worship Allah, [being] sincere to Him in religion.' },
      { surahNumber: 6, ayahNumber: 162, surahName: 'Al-An‘am', shortQuote: 'Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah.' },
    ],
  },
];

// Build lookup of quotes by "surah:ayah"
const QUOTE_LOOKUP = new Map<string, { surahName: string; theme: string; shortQuote: string }>();
for (const cluster of INTENTION_CLUSTERS) {
  for (const a of cluster.ayahs) {
    const key = `${a.surahNumber}:${a.ayahNumber}`;
    if (!QUOTE_LOOKUP.has(key)) {
      QUOTE_LOOKUP.set(key, {
        surahName: a.surahName,
        theme: cluster.theme,
        shortQuote: a.shortQuote,
      });
    }
  }
}

const CURATED_DEEP_STUDIES: Record<string, CuratedDeepStudy> = {
  '1:1': {
    oneLineAnswer:
      'Begin every action under Allah’s name, anchoring your intention in mercy (Ar-Rahman) and active compassion (Ar-Rahim).',
    keyTakeaways: [
      'Everything starts with Allah, never with ego or habit.',
      'Two names of Mercy appear together: vast mercy for all creation, and special tender mercy for believers.',
      'Reciting Bismillah turns ordinary daily work into conscious Worship.',
    ],
    notes: [
      {
        id: 'meanings',
        label: 'Key Meaning Notes',
        tone: 'core',
        points: [
          '“Bi” (With/In) implies seeking Allah’s help and blessing before the action begins.',
          'Ar-Rahman describes Allah’s overwhelming, universal Mercy encompassing every creature.',
          'Ar-Rahim describes His continuous, personal Mercy directed toward the faithful.',
        ],
      },
      {
        id: 'linguistic',
        label: 'Root & Word Nuance',
        tone: 'linguistic',
        points: [
          'Both Ar-Rahman and Ar-Rahim come from the root R-H-M (mercy & womb), signifying nurturing, protective love.',
          'The verse is deliberately open-ended: it sets your mind right before reading the entire Qur’an.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Pause for one breath and say Bismillah consciously before eating, studying, driving, or starting hard work.',
          'Reflect Allah’s Mercy by speaking gently to the next person you meet.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why does Allah mention two names of Mercy instead of one?',
        shortAnswer: 'Because one shows His vast Mercy right now for everyone, and the other guarantees lasting Mercy for believers.',
        deeperInsight: 'Ar-Rahman highlights intensity (like an ocean of mercy reaching even those who forget Him), while Ar-Rahim highlights permanence and special care for those who turn back to Him.',
      },
      {
        id: 'q2',
        question: 'What is the hidden lesson of starting the Qur’an with “In the name of Allah”?',
        shortAnswer: 'You cannot understand Divine Guidance through pride — you must enter with humility and reliance.',
        deeperInsight: 'Even reading sacred words needs Allah’s help so the Heart opens to Truth instead of arguing or rushing.',
      },
    ],
    explicitCrossRefs: [
      { surah: 96, ayah: 1, note: 'First revelation ever sent: begin reading “in the name of your Lord”.' },
      { surah: 7, ayah: 156, note: 'Expands on how Allah’s Mercy encompasses all things.' },
    ],
  },
  '1:5': {
    oneLineAnswer:
      'The center of the entire Qur’an: pure devotion belongs only to Allah (Worship), and total dependence belongs only to Him (Help).',
    keyTakeaways: [
      'Grammar puts “You alone” FIRST to smash pride, superstition, and hidden Shirk.',
      'Worship comes BEFORE asking for help — relationship before request.',
      'Uses “We” instead of “I” to unite your Dua with the entire Ummah.',
    ],
    notes: [
      {
        id: 'core',
        label: 'Core Study Notes',
        tone: 'core',
        points: [
          '“Iyyaka na‘budu” (You alone we worship) corrects arrogance — it reminds the Soul who the true Master is.',
          '“Iyyaka nasta‘in” (You alone we ask for help) corrects helplessness — you are never abandoned or alone.',
          'Scholars call this the half-way hinge of Surah Al-Fatihah: verses 1–4 praise Allah, verses 6–7 ask for guidance.',
        ],
      },
      {
        id: 'warning',
        label: 'Common Trap to Avoid',
        tone: 'warning',
        points: [
          'Avoid relying purely on your own plans, status, or others while treating Prayer as a backup plan.',
          'Avoid hollow rituals — true Worship means aligning the Heart’s intention with the body’s posture.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Every time you say this Ayah in Salah, consciously place your biggest current worry in Allah’s hands.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why does the verse say “We worship” even when praying completely alone?',
        shortAnswer: 'So no believer ever feels isolated and so pride shrinks inside a humble global community.',
        deeperInsight: 'It also teaches that your personal Dua carries the collective sincerity of all righteous servants praying at that exact moment.',
      },
      {
        id: 'q2',
        question: 'Why is “Worship” placed before “Help”?',
        shortAnswer: 'True Worship unlocks real help; you align your loyalty first, then entrust the outcome to Allah.',
        deeperInsight: 'If help came first, the ego might think Allah serves our wishes. Placing worship first keeps the heart grounded in gratitude.',
      },
    ],
    explicitCrossRefs: [
      { surah: 51, ayah: 56, note: 'States clearly why humanity was created: to Worship Allah sincerely.' },
      { surah: 65, ayah: 3, note: 'Promises that whoever relies on Allah will find Him completely sufficient.' },
      { surah: 2, ayah: 186, note: 'Affirms Allah’s immediate nearness whenever His servant calls for Help.' },
    ],
  },
  '1:6': {
    oneLineAnswer:
      'Every human being needs daily Guidance — knowing the Truth is not enough without staying steady on the Straight Path.',
    keyTakeaways: [
      'Repeated at least 17 times a day in obligatory Salah — showing we never outgrow Guidance.',
      'The Straight Path means clarity of belief, sound character, and balanced action.',
      'This Ayah is the real reason Surah Al-Fatihah is called the “Mother of the Book”.',
    ],
    notes: [
      {
        id: 'meanings',
        label: 'Deep Note Breakdown',
        tone: 'core',
        points: [
          '“Ihdina” covers three layers: showing the path (Knowledge), walking the path (Action), and staying firm until Death (Steadfastness).',
          'Even the Prophets and Companions recited this Dua daily because the Heart constantly shifts under Trials.',
        ],
      },
      {
        id: 'connection',
        label: 'How the Rest of the Qur’an Answers This',
        tone: 'connection',
        points: [
          'Surah Al-Fatihah ends with the question: “Guide us to the Straight Path.”',
          'Surah Al-Baqarah (2:2) opens immediately with the answer: “This is the Book... a Guidance for the God-conscious.”',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'If I am already a Muslim, why do I still ask for Guidance in every Rak‘ah?',
        shortAnswer: 'Because arriving on the path is only step one — surviving temptations and keeping clarity requires fresh Guidance every hour.',
        deeperInsight: 'Life brings new dilemmas daily. Asking for Guidance protects you from arrogance and keeps your compass calibrated.',
      },
    ],
    explicitCrossRefs: [
      { surah: 2, ayah: 2, note: 'Direct answer to this prayer: the Qur’an itself is that Guidance.' },
      { surah: 6, ayah: 153, note: 'Commands holding firmly to the one Straight Path without splitting away.' },
    ],
  },
  '2:153': {
    oneLineAnswer:
      'When life feels heavy, two spiritual anchors carry you through: quiet steadfastness (Patience) and live conversation with Allah (Prayer).',
    keyTakeaways: [
      'Allah does NOT only promise to reward the patient — He promises to BE WITH them.',
      'Patience (Sabr) is active resilience, never passive hopelessness.',
      'Salah resets the nervous system and hands emotional weight back to the Creator.',
    ],
    notes: [
      {
        id: 'core',
        label: 'Key Meaning Notes',
        tone: 'core',
        points: [
          'Addressed specifically to Believers facing real Trials, grief, or pressure.',
          'Special companionship (“Ma‘iyyah”) means Allah’s active Protection, Guidance, and Victory are close to the patient person.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Before reacting to anger or panic, perform Wudu and pray two calm Rak‘ahs.',
          'Pair outward Patience (controlled tongue & choices) with inward Trust.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Is Patience just silently suffering without doing anything?',
        shortAnswer: 'No — Islamic Patience (Sabr) means staying disciplined, principled, and calm while taking smart lawful steps.',
        deeperInsight: 'Scholars note three kinds of Sabr: patience in obeying Allah, patience in avoiding Sin, and patience during painful Trials.',
      },
    ],
    explicitCrossRefs: [
      { surah: 94, ayah: 5, note: 'Confirms every Hardship carries Ease built right beside it.' },
      { surah: 39, ayah: 10, note: 'Promises unlimited Reward to those who remain Patient.' },
    ],
  },
  '2:183': {
    oneLineAnswer:
      'The true goal of Fasting is NOT hunger — it is training the Soul in self-control and living awareness of Allah (Taqwa).',
    keyTakeaways: [
      'Fasting connects our Ummah to every righteous nation before us.',
      'If you can leave Halal food and water for Allah, you gain power to leave Haram things too.',
      'Taqwa is the invisible shield protecting Character when nobody is watching.',
    ],
    notes: [
      {
        id: 'core',
        label: 'Key Meaning Notes',
        tone: 'core',
        points: [
          '“Kutiba” (prescribed/written) signals an obligatory Mercy meant to heal the Soul, not punish the body.',
          '“La‘allakum tattaqun” (so you may attain Taqwa) states the exact outcome Allah wants from your Fast.',
        ],
      },
      {
        id: 'warning',
        label: 'Misconception to Avoid',
        tone: 'warning',
        points: [
          'Skipping meals while keeping Lies, Anger, or Backbiting misses the real purpose of Ramadan.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'How does refusing food and water teach me Taqwa?',
        shortAnswer: 'Because you practice obeying Allah even in total privacy — strengthening willpower over every desire.',
        deeperInsight: 'Once the Heart realizes Allah sees every hidden swallow, it naturally becomes mindful of hidden words and thoughts too.',
      },
    ],
    explicitCrossRefs: [
      { surah: 2, ayah: 197, note: 'Calls Taqwa the very best provision for life’s journey.' },
      { surah: 49, ayah: 13, note: 'Defines true nobility in Allah’s eyes solely by Taqwa.' },
    ],
  },
  '2:255': {
    oneLineAnswer:
      'Ayat al-Kursi is the supreme portrait of Allah: alive without fatigue, knowing everything, ruling all creation effortlessly, and guarding every believer who remembers Him.',
    keyTakeaways: [
      'Contains 10 majestic truths proving Allah never sleeps, forgets, tires, or shares sovereignty.',
      'Nothing happens anywhere without His permission — freeing the Heart from fear of people.',
      'The Prophet (ﷺ) taught that reciting it after Salah and before sleep brings direct Protection.',
    ],
    notes: [
      {
        id: 'core',
        label: '10 Truths Inside One Verse',
        tone: 'core',
        points: [
          '1. Pure Tawhid: Allah — there is no deity worthy of worship except Him.',
          '2. Al-Hayy (Ever-Living): His life has no beginning and never fades.',
          '3. Al-Qayyum (Self-Sustaining Sustainer): every atom depends on Him every instant.',
          '4. Zero drowsiness, zero sleep: He never drops His guard for even a blink.',
          '5. Absolute ownership: everything in the heavens and earth belongs solely to Him.',
          '6. Sovereign authority: no one can intercede except by His permission.',
          '7. Total Knowledge: He knows what lies ahead of us and what is behind us.',
          '8. Bounded human insight: creation grasps nothing of His Knowledge except what He wills.',
          '9. His Kursi extends across all heavens and earth without limit.',
          '10. Preserving creation never tires Him — He is the Most High, the Most Great.',
        ],
      },
      {
        id: 'action',
        label: 'Daily Sunnah Routine',
        tone: 'action',
        points: [
          'Recite Ayat al-Kursi after every obligatory (Fard) Namaz and before going to sleep.',
          'When anxiety strikes, read it slowly and rest in the truth that the Sustainer never tires.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why is Ayat al-Kursi called the greatest Ayah in the entire Qur’an?',
        shortAnswer: 'Because it gathers Allah’s supreme attributes — Life, Authority, Knowledge, Mercy, and Protection — in one flawless ring.',
        deeperInsight: 'Notice the symmetrical design: it starts and ends with Allah’s total greatness while placing human dependence safely at the center.',
      },
      {
        id: 'q2',
        question: 'What does “No slumber overtakes Him nor sleep” mean emotionally for me?',
        shortAnswer: 'You are never unguarded — even at 3 AM when everyone else sleeps, Allah watches over your prayers and safety.',
        deeperInsight: 'This destroys loneliness and panic; human caretakers grow exhausted, but the Sustainer never loses focus.',
      },
    ],
    explicitCrossRefs: [
      { surah: 112, ayah: 1, note: 'Pairs with Ayat al-Kursi to summarize pure Monotheism.' },
      { surah: 59, ayah: 22, note: 'Continues naming Allah’s supreme Knowledge, Mercy, and Sovereignty.' },
      { surah: 57, ayah: 3, note: 'Describes Allah as the First, the Last, and Knower of all things.' },
    ],
  },
  '2:286': {
    oneLineAnswer:
      'Allah never gives you a weight your Soul cannot carry — you earn every good you choose, and He taught us a gentle Dua for human mistakes.',
    keyTakeaways: [
      'A personal promise from the Creator: this Trial is NOT bigger than your real capacity.',
      'Your Accountability belongs strictly to your own Choices — never someone else’s Sin.',
      'Ends Surah Al-Baqarah with mercy: pardon, forgiveness, and victory over doubt.',
    ],
    notes: [
      {
        id: 'core',
        label: 'Key Meaning Notes',
        tone: 'core',
        points: [
          '“La yukallifu Allahu nafsan illa wus‘aha”: Divine Fairness guarantees you already possess the spiritual strength needed.',
          'Notice the contrast: Good Deeds are simply earned (“kasabat”), while Sins require stubborn effort (“iktasabat”).',
          'Includes the golden Dua asking Allah not to punish forgetfulness or honest error.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Recite the last two Ayahs of Surah Al-Baqarah (2:285–286) each night — the Prophet (ﷺ) said they suffice for the believer.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'If Allah never burdens me beyond capacity, why do I still feel overwhelmed?',
        shortAnswer: 'Because you are often trying to carry tomorrow’s worries today without leaning on Allah’s help and Prayer.',
        deeperInsight: 'Capacity does not mean “easy” or “painless” — it means you WILL survive and grow stronger when you walk through it with Faith and Dua.',
      },
    ],
    explicitCrossRefs: [
      { surah: 94, ayah: 5, note: 'Reinforces that divine Help matches every Hardship with Ease.' },
      { surah: 65, ayah: 7, note: 'Declares Allah brings Ease right after every difficult stretch.' },
    ],
  },
  '3:190': {
    oneLineAnswer:
      'Looking closely at the universe — skies, earth, sunrise, and night — wakes up the Heart to recognize its Wise Creator.',
    keyTakeaways: [
      'True Intellect (“Ulu al-Albab”) connects science/nature directly to awe and Remembrance.',
      'The universe is full of daily Signs that only distracted minds miss.',
      'Reflection is itself a deep form of Worship.',
    ],
    notes: [
      {
        id: 'linguistic',
        label: 'Word & Sign Breakdown',
        tone: 'linguistic',
        points: [
          '“Ayah” means BOTH a Qur’anic verse AND a natural sign — Allah speaks through scripture and through creation.',
          '“Ulu al-Albab” literally means people who peel past the surface shell to reach the core Truth.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Reflection Exercise',
        tone: 'action',
        points: [
          'Step outside once today, look up at the sky or moving clouds, and say SubhanAllah with genuine awe.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why did the Prophet (ﷺ) weep when reciting this Ayah?',
        shortAnswer: 'Because he realized how tragic it is to look at cosmic miracles every single day yet live heedlessly.',
        deeperInsight: 'Reported in Sahih Ibn Hibban (620), Bilal (RA) heard him say: “Woe to the one who recites it and does not reflect upon it.”',
      },
    ],
    explicitCrossRefs: [
      { surah: 41, ayah: 53, note: 'Promises Allah shows His Signs across the horizons and inside ourselves.' },
      { surah: 88, ayah: 17, note: 'Invites reflection on the camel (opening 88:17–20’s sequence on sky, mountains, and earth).' },
    ],
  },
  '24:35': {
    oneLineAnswer:
      'Allah is the Source of all physical and spiritual Light — illuminating the Heart with Faith like pure olive oil ready to glow before fire even touches it.',
    keyTakeaways: [
      'One of the Qur’an’s most vivid metaphors: niche, glass, lamp, pure blessed oil, “Light upon Light”.',
      'Faith inside a receptive Heart naturally responds to Revelation.',
      'Guidance belongs solely to Allah — ask humbly for it.',
    ],
    notes: [
      {
        id: 'core',
        label: 'Understanding the Metaphor',
        tone: 'core',
        points: [
          'The glass shining like a star represents the pure Heart of a sincere Believer.',
          'The blessed olive oil represents natural human fitrah (innate goodness) ready to catch Truth.',
          '“Light upon Light” happens when natural inner sincerity meets the Light of the Qur’an.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Protect the “glass” of your Heart by reducing clutter, gossip, and harsh speech so Truth shines clearly.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'What does “Light upon Light” actually mean in simple words?',
        shortAnswer: 'It is the bright clarity formed when a clean, searching Heart connects with Allah’s revealed Qur’an.',
        deeperInsight: 'Neither works alone: Revelation without an open heart bounces off, and a good heart without Revelation can still lose direction.',
      },
    ],
    explicitCrossRefs: [
      { surah: 2, ayah: 257, note: 'Allah gently lifts believers out of layered darknesses into Light.' },
      { surah: 5, ayah: 16, note: 'Shows the Qur’an guides seekers of Allah’s pleasure to paths of Peace.' },
    ],
  },
  '67:2': {
    oneLineAnswer:
      'Life is NOT a race for the MOST deeds or wealth — it is a purposeful test of WHO achieves the BEST quality of deed and sincerity.',
    keyTakeaways: [
      'Says “BEST in deed” (Ahsan), NOT “most in deed” (Akthar).',
      'Death is “created” — it is a designed doorway, not an accidental end.',
      'Allah balances Supreme Power (Al-Aziz) with Overflowing Forgiveness (Al-Ghafur).',
    ],
    notes: [
      {
        id: 'core',
        label: 'Deep Note Breakdown',
        tone: 'core',
        points: [
          'Imam al-Fudayl ibn ‘Iyad explained “best in deed” means two things: 100% Sincere (for Allah alone) AND Correct (matching the Sunnah).',
          'Remembering Death sharpens focus — it strips away petty grudges and lazy procrastination.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Choose ONE act of Worship or Kindness today and perform it with complete focus and zero desire for praise.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why does the verse mention Death BEFORE Life?',
        shortAnswer: 'Because facing the reality of Death wakes you up to actually live with meaning right now.',
        deeperInsight: 'When we forget Death, life becomes reckless. When we remember it calmly, every hour gains precious value.',
      },
    ],
    explicitCrossRefs: [
      { surah: 51, ayah: 56, note: 'Explains the overarching purpose of creation: conscious Worship.' },
      { surah: 98, ayah: 5, note: 'Defines Sincerity as the heart of every accepted good deed.' },
    ],
  },
  '94:5': {
    oneLineAnswer:
      'Ease does NOT merely come “after” Hardship — Allah promises it walks WITH Hardship, and His relief is double the struggle.',
    keyTakeaways: [
      'Arabic grammar repeats “THE hardship” (definite, singular) with “ease” (indefinite, two distinct eases).',
      'Early scholars said: “One hardship can never overpower two eases.”',
      'Comfort is closer than your worry allows you to imagine.',
    ],
    notes: [
      {
        id: 'linguistic',
        label: 'Stunning Arabic Secret',
        tone: 'linguistic',
        points: [
          '“Al-‘usr” (the hardship) carries “Al” — referring to ONE specific difficulty.',
          '“Yusran” (ease) has NO “Al” — meaning vast, unexpected, multiple waves of Relief.',
          '“Ma‘a” literally means WITH, not just after — Allah plants silver linings right inside the test.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'When facing a hard problem, write down two hidden Eases already present right inside it.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why did Allah repeat the exact same promise twice in 94:5 and 94:6?',
        shortAnswer: 'Because a stressed human Heart forgets easily — Allah comforts you twice to silence despair completely.',
        deeperInsight: 'The Prophet (ﷺ) himself was under intense Makkah opposition when this revealed, proving emotional comfort is a direct part of Revelation.',
      },
    ],
    explicitCrossRefs: [
      { surah: 2, ayah: 286, note: 'Guarantees no trial ever exceeds your Allah-given capacity.' },
      { surah: 65, ayah: 7, note: 'Promises Ease swiftly arrives right behind Hardship.' },
    ],
  },
  '103:1': {
    oneLineAnswer:
      'Human life is silently melting away like ice — only FOUR habits save you from total loss: Faith, Good Deeds, Truth, and Patience.',
    keyTakeaways: [
      'Imam ash-Shafi‘i said: if humanity reflected deeply on Surah Al-‘Asr alone, it would suffice as guidance.',
      'Time is our real capital — every passing second spends it permanently.',
      'Salvation requires BOTH personal devotion AND caring about community Truth & Patience.',
    ],
    notes: [
      {
        id: 'core',
        label: 'The 4-Part Rescue Plan (103:1–3)',
        tone: 'core',
        points: [
          '1. Faith (Iman): Know and trust your Creator clearly.',
          '2. Righteous Deeds: Turn belief into real daily Action.',
          '3. Advising in Truth: Uplift others gently with honesty.',
          '4. Advising in Patience: Stand beside each other when doing right feels hard.',
        ],
      },
      {
        id: 'warning',
        label: 'Wake-Up Call',
        tone: 'warning',
        points: [
          'Scrolling, delaying Prayer, and chasing empty approval quietly burn irreplaceable Time.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Can a good person succeed while staying totally isolated from community?',
        shortAnswer: 'No — the final two conditions require mutual encouragement toward Truth and Patience.',
        deeperInsight: 'No heart stays strong alone forever; healthy friendships protect Iman when personal energy drops.',
      },
    ],
    explicitCrossRefs: [
      { surah: 67, ayah: 2, note: 'Reminds us life’s test is measuring the quality of our Deeds.' },
      { surah: 2, ayah: 153, note: 'Shows Patience paired with Prayer carries believers to victory.' },
    ],
  },
  '112:1': {
    oneLineAnswer:
      'Pure, unfiltered Monotheism in four short lines — Allah is uniquely One, totally needed by all, beyond birth or dependence, and utterly matchless.',
    keyTakeaways: [
      'The Prophet (ﷺ) taught Surah Al-Ikhlas equals ONE-THIRD of the entire Qur’an in core meaning.',
      'Answers every confusion about God’s nature cleanly and permanently.',
      'Frees the Soul from depending on weak creatures for approval or safety.',
    ],
    notes: [
      {
        id: 'core',
        label: 'Full Surah Summary (112:1–4)',
        tone: 'core',
        points: [
          '112:1 — Ahad: Allah is uniquely One with no rival, copy, or division.',
          '112:2 — As-Samad: the Eternal Refuge whom all creation needs, while He needs nothing.',
          '112:3–4 — Never born, never gives birth, and utterly matchless in all existence.',
        ],
      },
      {
        id: 'action',
        label: 'Practical Action Today',
        tone: 'action',
        points: [
          'Recite it with Al-Falaq and An-Nas three times after Fajr & Maghrib and before sleep for Protection.',
        ],
      },
    ],
    questions: [
      {
        id: 'q1',
        question: 'Why does reciting Surah Al-Ikhlas equal one-third of the Qur’an?',
        shortAnswer: 'Because the Qur’an centers on three pillars — Tawhid, Stories/History, and Law/Ethics — and this Surah captures Tawhid purely.',
        deeperInsight: 'It does not replace reading the whole Qur’an, but it multiplies the Reward and clarity of pure belief.',
      },
    ],
    explicitCrossRefs: [
      { surah: 2, ayah: 255, note: 'Expands this same portrait of absolute Oneness and Sovereignty.' },
      { surah: 2, ayah: 163, note: 'Affirms your God is One God, the Most Merciful.' },
    ],
  },
};

function splitIntoCleanSentences(raw: string): string[] {
  if (!raw) return [];
  const cleaned = raw
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const matches = cleaned.match(/[^.!?]+[.!?]+/g) || [cleaned];
  return matches
    .map((s) => s.trim())
    .filter((s) => s.length >= 28 && s.length <= 280);
}

function summarizeSentenceToNote(sentence: string): string {
  const s = sentence.replace(/\s+/g, ' ').trim();
  if (s.length <= 165) return s;
  const cut = s.slice(0, 162);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 90 ? lastSpace : 160).trim()}…`;
}

export function getCrossReferencedAyahs(params: {
  surahNumber: number;
  ayahNumber: number;
  verseEnglish: string;
  tafsirSummary?: string;
  explicitRefs?: Array<{ surah: number; ayah: number; note: string }>;
}): CrossRefAyah[] {
  const { surahNumber, ayahNumber, verseEnglish, tafsirSummary = '', explicitRefs = [] } = params;
  const selfKey = `${surahNumber}:${ayahNumber}`;
  const combined = `${verseEnglish} ${tafsirSummary}`.toLowerCase();
  const usedKeys = new Set<string>([selfKey]);
  const results: CrossRefAyah[] = [];

  // 1. Add explicit curated references first
  for (const ref of explicitRefs) {
    const key = `${ref.surah}:${ref.ayah}`;
    if (usedKeys.has(key)) continue;
    const meta = QUOTE_LOOKUP.get(key);
    results.push({
      surahNumber: ref.surah,
      ayahNumber: ref.ayah,
      surahName: meta?.surahName || `Surah ${ref.surah}`,
      theme: meta?.theme || 'Shared Qur’anic Intention',
      sharedIntention: ref.note,
      shortQuote: meta?.shortQuote || 'A companion verse sharing this exact spiritual intention.',
    });
    usedKeys.add(key);
  }

  // 2. Score thematic intention clusters using whole-word boundary matching
  // (prevents false matches like "said" -> "aid", "single" -> "sin", "steadfast" -> "fast")
  const scoredClusters = INTENTION_CLUSTERS.map((cluster) => {
    let score = 0;
    for (const kw of cluster.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\b${escaped}\\b`, 'i');
      if (re.test(combined)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    return { cluster, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const usedFallback = scoredClusters.length === 0;
  // Pick best cross-surah Ayahs from top matching clusters (avoid duplicating same Surah when possible)
  const topClusters = !usedFallback
    ? scoredClusters.slice(0, 3).map((s) => s.cluster)
    : [INTENTION_CLUSTERS[0], INTENTION_CLUSTERS[4], INTENTION_CLUSTERS[13]];

  for (const cluster of topClusters) {
    for (const ayah of cluster.ayahs) {
      if (results.length >= 4) break;
      const key = `${ayah.surahNumber}:${ayah.ayahNumber}`;
      if (usedKeys.has(key)) continue;
      // Strongly prefer Ayahs from a different Surah to show Qur'an-wide unity
      if (ayah.surahNumber === surahNumber && results.length < 3) continue;
      results.push({
        surahNumber: ayah.surahNumber,
        ayahNumber: ayah.ayahNumber,
        surahName: ayah.surahName,
        theme: usedFallback ? `Core Theme · ${cluster.theme}` : cluster.theme,
        sharedIntention: usedFallback
          ? `Foundational Qur’anic anchor linking back to ${cluster.theme}.`
          : cluster.defaultConnection,
        shortQuote: ayah.shortQuote,
      });
      usedKeys.add(key);
    }
    if (results.length >= 4) break;
  }

  return results.slice(0, 4);
}

export function buildDeepNoteTafsir(params: {
  surahNumber: number;
  ayahNumber: number;
  surahNameEnglish: string;
  verseEnglish: string;
  tafsir: PreciseTafsir;
  ibnKathirEn?: string | null;
  revelationContext?: VerseRevelationContext | null;
  hadith?: RelatedHadith | null;
}): DeepNoteTafsirResult {
  const {
    surahNumber,
    ayahNumber,
    surahNameEnglish,
    verseEnglish,
    tafsir,
    ibnKathirEn,
    revelationContext,
    hadith,
  } = params;

  const curatedKey = `${surahNumber}:${ayahNumber}`;
  const curated = CURATED_DEEP_STUDIES[curatedKey];

  // Always compute live cross-references (combining curated explicit links + thematic links)
  const crossReferences = getCrossReferencedAyahs({
    surahNumber,
    ayahNumber,
    verseEnglish,
    tafsirSummary: tafsir.summary,
    explicitRefs: curated?.explicitCrossRefs,
  });

  if (curated) {
    // Filter out Practical Action/Reflection/Takeaway note cards and append a concise classical note card
    const notes = curated.notes.filter(
      (n) => !/practical\s+(action|reflection|application)|takeaway/i.test(n.label)
    );
    if (ibnKathirEn && ibnKathirEn.length > 100) {
      const classicalSentences = splitIntoCleanSentences(ibnKathirEn).slice(0, 3);
      if (classicalSentences.length > 0) {
        notes.push({
          id: 'ibn-kathir-digest',
          label: 'Classical Ibn Kathir Digest',
          tone: 'linguistic',
          points: classicalSentences.map(summarizeSentenceToNote),
        });
      }
    }
    return {
      oneLineAnswer: curated.oneLineAnswer,
      keyTakeaways: curated.keyTakeaways,
      notes,
      questions: curated.questions,
      crossReferences,
    };
  }

  // Dynamic deep note-style synthesis for EVERY other Ayah across all 114 Surahs
  const primaryText = ibnKathirEn || tafsir.explanation || '';
  const allSentences = splitIntoCleanSentences(primaryText);
  const meaningPoints = allSentences
    .filter((s) => !/warning|punish|forbid|hell|disbeliev/i.test(s))
    .slice(0, 3)
    .map(summarizeSentenceToNote);

  const warningPoints = allSentences
    .filter((s) => /warn|punish|forbid|avoid|sin|hell|disbeliev|hypocrit|oppress|heedless|wrong/i.test(s))
    .slice(0, 2)
    .map(summarizeSentenceToNote);

  const notes: TafsirNoteGroup[] = [
    {
      id: 'core',
      label: 'To-the-Point Meaning Notes',
      tone: 'core',
      points:
        meaningPoints.length > 0
          ? meaningPoints
          : [
              summarizeSentenceToNote(tafsir.summary || verseEnglish),
              `Frames ${surahNameEnglish} (${surahNumber}:${ayahNumber}) as direct Guidance connecting belief to daily conduct.`,
            ],
    },
  ];

  if (revelationContext?.verseOccasion || revelationContext?.surahHistory?.prophetSituation) {
    const contextPts: string[] = [];
    if (revelationContext.verseOccasion) {
      contextPts.push(summarizeSentenceToNote(revelationContext.verseOccasion.situation));
      if (revelationContext.verseOccasion.studyInsight) {
        contextPts.push(summarizeSentenceToNote(revelationContext.verseOccasion.studyInsight));
      }
    }
    if (revelationContext.surahHistory?.prophetSituation) {
      contextPts.push(summarizeSentenceToNote(revelationContext.surahHistory.prophetSituation));
    }
    notes.push({
      id: 'context',
      label: 'Historical Context (Why Revealed)',
      tone: 'context',
      points: contextPts.slice(0, 2),
    });
  }

  if (warningPoints.length > 0) {
    notes.push({
      id: 'warning',
      label: 'Caution & What to Guard Against',
      tone: 'warning',
      points: warningPoints,
    });
  }

  if (hadith) {
    notes.push({
      id: 'hadith-note',
      label: `Prophetic Link (${hadith.source})`,
      tone: 'connection',
      points: [summarizeSentenceToNote(hadith.relevance)],
    });
  }

  // Synthesize crisp concept-understanding Q&A for every Ayah
  const primaryTheme = crossReferences[0]?.theme || 'Divine Guidance';
  const cleanVerse = (verseEnglish || '').replace(/\[|\]/g, '').trim();
  const shortCore = tafsir.summary && !tafsir.summary.startsWith('Key message of Ayah ') && !tafsir.summary.startsWith('This verse of Surah ')
    ? summarizeSentenceToNote(tafsir.summary)
    : summarizeSentenceToNote(cleanVerse || tafsir.summary);

  const questions: ConceptQuestion[] = [
    {
      id: `dyn-q1-${curatedKey}`,
      question: `What is the main point Allah wants me to understand from ${surahNumber}:${ayahNumber}?`,
      shortAnswer: shortCore,
      deeperInsight:
        allSentences[0]
          ? summarizeSentenceToNote(allSentences[0])
          : summarizeSentenceToNote(tafsir.keyLesson),
    },
    {
      id: `dyn-q2-${curatedKey}`,
      question: `How does this Ayah connect to the broader theme of ${primaryTheme}?`,
      shortAnswer:
        crossReferences[0]?.sharedIntention ||
        `It reminds the Heart to live consciously under Allah’s Guidance and Mercy.`,
      deeperInsight:
        crossReferences[0]
          ? `Compare directly with ${crossReferences[0].surahName} (${crossReferences[0].surahNumber}:${crossReferences[0].ayahNumber}): “${crossReferences[0].shortQuote}”`
          : tafsir.keyLesson,
    },
    {
      id: `dyn-q3-${curatedKey}`,
      question: `What practical action should I take after reading this verse?`,
      shortAnswer: summarizeSentenceToNote(tafsir.keyLesson),
      deeperInsight: revelationContext?.verseOccasion
        ? `Keeping in mind its context: ${summarizeSentenceToNote(revelationContext.verseOccasion.situation)}`
        : `Carry this lesson into your next Salah and one conversation today.`,
    },
  ];

  const keyTakeaways: string[] = [
    shortCore,
    `Theme link: ${primaryTheme}.`,
    summarizeSentenceToNote(tafsir.keyLesson),
  ];

  return {
    oneLineAnswer: shortCore,
    keyTakeaways,
    notes,
    questions,
    crossReferences,
  };
}
