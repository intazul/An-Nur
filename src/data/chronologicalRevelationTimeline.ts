import { ALL_SURAHS } from './surahList';
import {
  AYAH_ASBAB_AL_NUZUL,
  AyahRevelationOccasion,
  RevelationPhase,
  SURAH_REVELATION_HISTORY,
} from './quranRevelationHistory';

export interface ChronologicalRevelationNode {
  id: string;
  orderNumber: number; // 1..N chronological sequence index
  surahOrder: number; // Classical Surah revelation order (1..114)
  surahNumber: number;
  surahNameEnglish: string;
  surahNameArabic: string;
  fromAyah: number;
  toAyah: number;
  phase: RevelationPhase;
  eraTag: string; // e.g., "610 CE · Ramadan · Cave Hira"
  location: string;
  title: string;
  whyRevealedConnection: string; // Why these verses came right then
  whatWasHappening: string; // Prophetic & historical scene at that exact moment
  studyInsight: string;
  hadithNarration: string;
  hadithSource: string;
  isLandmarkMoment: boolean;
  occasionsCount?: number;
}

interface LandmarkSeed {
  id: string;
  sortKey: number;
  surahNumber: number;
  fromAyah: number;
  toAyah: number;
  phaseOverride?: RevelationPhase;
  eraTag: string;
  location: string;
  title: string;
  whyRevealedConnection: string;
  whatWasHappening: string;
  studyInsight: string;
  hadithNarration: string;
  hadithSource: string;
}

/**
 * Core milestone special events anchored in authentic Sirah & Hadith,
 * supplemented with every single specific occasion from AYAH_ASBAB_AL_NUZUL
 * in accurate historical chronology (610 CE Cave Hira -> 632 CE / 11 AH Madinah).
 */
const CORE_LANDMARK_EVENTS: LandmarkSeed[] = [
  {
    id: 'rev-1-iqra',
    sortKey: 101,
    surahNumber: 96,
    fromAyah: 1,
    toAyah: 5,
    eraTag: '610 CE · Ramadan (Laylat al-Qadr)',
    location: 'Cave Hira, Jabal al-Nour (Makkah)',
    title: 'The Very First Verses Revealed — “Read in the Name of Your Lord”',
    whyRevealedConnection:
      'Inaugurated the final revelation to humanity—establishing sacred knowledge, creation from a humble clot, and pen/learning as the bedrock of Islam before a single legal command was revealed.',
    whatWasHappening:
      'At age 40, the Prophet (ﷺ) retreated in solitude to Cave Hira worshipping Allah in contemplation. Suddenly Angel Jibril (AS) appeared, embraced him firmly three times commanding “Iqra’!” (“Read!”), and recited 96:1–5 before the Prophet hurried home trembling to Khadijah (RA).',
    studyInsight:
      'Notice the first revelation does not begin with rituals or war—it begins with “Read!” and “Taught by the pen”, anchoring faith in literacy and humility before the Creator.',
    hadithNarration:
      '‘A’ishah (RA) narrated: The angel came to him and said, “Read!” He replied, “I am not one who reads.” The angel embraced him until exhaustion three times, then recited: “Read in the name of your Lord Who created...”',
    hadithSource: 'Sahih al-Bukhari 3 · Sahih Muslim 160',
  },
  {
    id: 'rev-2-qalam',
    sortKey: 201,
    surahNumber: 68,
    fromAyah: 1,
    toAyah: 7,
    eraTag: '610 CE · Early Prophethood',
    location: 'Makkah',
    title: 'Defending the Prophet’s Character & Steadfastness',
    whyRevealedConnection:
      'Revealed as only the second Surah to comfort the Messenger (ﷺ) as whispers spread calling him mad or deluded after he began speaking of revelation.',
    whatWasHappening:
      'Early Makkan skeptics mocked the quiet worshipper of Cave Hira. Allah swore by the pen and declared: “You are not, by the favor of your Lord, mad—and indeed you possess an immense moral character (khuluqin ‘azim).”',
    studyInsight:
      'Establishes that the Prophet’s forty years of spotless honesty (“Al-Amin”) were his living proof before anyone demanded miracles.',
    hadithNarration:
      'Sa‘d ibn Hisham asked ‘A’ishah (RA) about the character of the Messenger of Allah (ﷺ). She replied: “His character was the Qur’an itself.”',
    hadithSource: 'Sahih Muslim 746 · Tafsir Ibn Kathir',
  },
  {
    id: 'rev-3-muzzammil',
    sortKey: 301,
    surahNumber: 73,
    fromAyah: 1,
    toAyah: 20,
    eraTag: '610–611 CE · Night Vigil & Later Relief',
    location: 'Home of the Prophet (ﷺ), Makkah',
    title: 'Training the Heart Through Night Prayer (Tahajjud) & Easing in 73:20',
    whyRevealedConnection:
      'Before sending the Prophet (ﷺ) into public confrontation, Allah prescribed quiet nighttime prayer to forge spiritual steel, then later revealed 73:20 easing the burden for travelers, the sick, and workers.',
    whatWasHappening:
      'Wrapped in his cloak after encountering Jibril, the Messenger (ﷺ) and early companions stood much of the night until their feet swelled for a full year—until Allah revealed the long comforting closing verse 73:20 permitting whatever is easy.',
    studyInsight:
      'Seeing the 1-year gap between 73:1–19 and 73:20 turns the closing verse into a warm mercy for busy, sick, and traveling believers.',
    hadithNarration:
      '‘A’ishah (RA) reported that the Prophet (ﷺ) and his Companions prayed Qiyam al-Layl regularly for a full year after Surah Al-Muzzammil until 73:20 was later revealed easing the obligation.',
    hadithSource: 'Sahih Muslim 746 · Sunan Abi Dawud 1304',
  },
  {
    id: 'rev-4-muddaththir',
    sortKey: 401,
    surahNumber: 74,
    fromAyah: 1,
    toAyah: 10,
    eraTag: '610–611 CE · End of Fatrat al-Wahy',
    location: 'Makkah',
    title: '“O You Wrapped Up — Arise and Warn!”',
    whyRevealedConnection:
      'Ended the agonizing silent break in revelation (Fatrat al-Wahy) and launched the active prophetic mission: purifying heart and garments, abandoning idols, and calling humanity.',
    whatWasHappening:
      'After weeks of longing for revelation following Cave Hira, the Prophet (ﷺ) looked up and saw Angel Jibril seated upon a throne between heaven and earth. Hurrying home saying “Cover me!”, Allah sent 74:1–10.',
    studyInsight:
      'Surah 96 commissioned his prophethood (“Iqra’”), while Surah 74 commissioned his public messenger-ship (“Qum fa-andhir!”).',
    hadithNarration:
      'Jabir ibn ‘Abdillah (RA) heard the Prophet (ﷺ) tell of the pause in revelation: “While I was walking, I raised my head and saw the angel who came to me at Hira seated between heaven and earth... I returned saying ‘Wrap me up!’ Then Allah revealed: O you wrapped in garments, arise and warn!”',
    hadithSource: 'Sahih al-Bukhari 4922 · Sahih Muslim 161',
  },
  {
    id: 'rev-5-fatihah',
    sortKey: 501,
    surahNumber: 1,
    fromAyah: 1,
    toAyah: 7,
    eraTag: '610–611 CE · Dawn of Daily Prayer',
    location: 'Makkah',
    title: 'Al-Fatihah — The First Complete Surah Taught for Salah',
    whyRevealedConnection:
      'Revealed all at once to become the heartbeat of every daily prayer, teaching believers how to praise Allah before asking for guidance on the Straight Path.',
    whatWasHappening:
      'The earliest Muslims—Khadijah, ‘Ali, Zayd, and Abu Bakr (RA)—were praying quietly in Makkah’s valleys and homes. Allah gave them the Seven Oft-Repeated Verses (As-Sab‘ al-Mathani) as a direct conversation between servant and Lord.',
    studyInsight:
      'In Sahih Muslim 395, Allah responds personally to each half-sentence of Al-Fatihah during Salah: “My servant has praised Me... This is between Me and My servant.”',
    hadithNarration:
      'Abu Hurayrah (RA) narrated the Messenger of Allah (ﷺ) said: “Allah the Exalted said: I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asks for...”',
    hadithSource: 'Sahih Muslim 395 · Sahih al-Bukhari 4474',
  },
  {
    id: 'rev-12-sharh',
    sortKey: 1201,
    surahNumber: 94,
    fromAyah: 1,
    toAyah: 8,
    eraTag: '~612–613 CE · Paired With Ad-Duha',
    location: 'Makkah',
    title: '“With Every Single Hardship Comes Double Ease”',
    whyRevealedConnection:
      'Directly follows Ad-Duha to widen the Prophet’s chest under Makkan pressure and give every believer the eternal mathematical promise of ease.',
    whatWasHappening:
      'Facing daily ridicule, poverty, and isolation while a handful of converts endured abuse, the Prophet (ﷺ) was reminded how Allah expanded his heart and lifted his crushing burden of worry.',
    studyInsight:
      'Arabic grammar note: “Al-‘usr” (the hardship) has the definite article (same singular challenge), while “yusran” (ease) appears twice indefinitely—teaching “One hardship will never overcome two eases!”',
    hadithNarration:
      'Al-Hasan and Ibn Mas‘ud narrated from the Prophet (ﷺ): “Hardship will never defeat two eases,” reciting 94:5–6.',
    hadithSource: 'Tafsir Ibn Kathir · Sunan Sa‘id ibn Mansur',
  },
  {
    id: 'rev-23-najm',
    sortKey: 2301,
    surahNumber: 53,
    fromAyah: 1,
    toAyah: 18,
    eraTag: '~615 CE (Year 5 Prophethood) · Ka‘bah Recitation',
    location: 'Al-Masjid al-Haram, Makkah',
    title: 'First Public Recitation With Prostration Before All Makkah',
    whyRevealedConnection:
      'Affirmed the truthfulness of the Prophet’s visionary encounter with Jibril and silenced accusations of invented poetry.',
    whatWasHappening:
      'Standing beside the Ka‘bah, the Prophet (ﷺ) recited Surah An-Najm aloud in majesty. When he reached the closing verse “Prostrate to Allah and worship!” (53:62), the awe was so overwhelming that even stubborn idolaters dropped into prostration beside Muslims!',
    studyInsight:
      'News of this event reached Abyssinia too quickly and inaccurately, inspiring some Muhajirun emigrants to briefly return toward Makkah.',
    hadithNarration:
      '‘Abdullah ibn Mas‘ud (RA) narrated: “The first Surah in which a prostration was revealed was An-Najm. The Prophet (ﷺ) prostrated, and everyone behind him prostrated—believers and idolaters alike!”',
    hadithSource: 'Sahih al-Bukhari 1071 · Sahih al-Bukhari 4862',
  },
  {
    id: 'rev-27-rahman-masud',
    sortKey: 2701,
    surahNumber: 55,
    fromAyah: 1,
    toAyah: 13,
    eraTag: '~614–615 CE · Maqam Ibrahim Courage',
    location: 'Ka‘bah Sanctuary, Makkah',
    title: 'Ibn Mas‘ud Recites Surah Ar-Rahman Publicly at the Ka‘bah',
    whyRevealedConnection:
      'Proclaimed Allah’s mercy and Qur’anic majesty right inside the hostile sanctuary when the companions longed for Quraysh elders to hear Allah’s Book plainly.',
    whatWasHappening:
      'Tiny, frail companion ‘Abdullah ibn Mas‘ud (RA) volunteered to be the first Muslim after the Prophet (ﷺ) to recite Qur’an aloud before Quraysh assemblies at Maqam Ibrahim. Raising his voice with “Ar-Rahman, ‘Allamal-Qur’an...”, elders rushed and beat his face until bruised—yet he promised to return and recite again next morning.',
    studyInsight:
      'Every time you recite the refrain “So which of the favors of your Lord would you deny?” (55:13), remember Ibn Mas‘ud bleeding peacefully beside the Ka‘bah refusing to stay silent.',
    hadithNarration:
      '‘Urwah ibn az-Zubayr narrated from Ibn Mas‘ud (RA): “No one had ever recited Qur’an loudly to Quraysh besides the Messenger of Allah—so I stood at Maqam Ibrahim and recited Ar-Rahman while they struck my face.”',
    hadithSource: 'Musnad Ahmad · Ibn Ishaq · Tafsir Ibn Kathir',
  },
  {
    id: 'rev-44-maryam',
    sortKey: 4401,
    surahNumber: 19,
    fromAyah: 16,
    toAyah: 36,
    eraTag: '~615 CE · First Migration to Abyssinia',
    location: 'Royal Court of Negus (Ethiopia)',
    title: 'Ja‘far ibn Abi Talib Recites Surah Maryam Before the Christian King',
    whyRevealedConnection:
      'Revealed shortly before the Abyssinia migration to equip oppressed Muslims with the exact Qur’anic account of Maryam and ‘Isa (AS) in purity and truth.',
    whatWasHappening:
      'When Quraysh envoys demanded King Negus extradite Muslim refugees, Ja‘far (RA) stood and recited Surah Maryam’s account of Zakariyya, Maryam, and the infant Jesus speaking from the cradle. Tears streamed down the king’s beard wetting his robes as he drew a line in the dust saying: “What you recited and what Jesus brought come from the very same light!”',
    studyInsight:
      'Illustrates how timely divine preparation precedes historical crisis—Muslims already memorized Surah Maryam before crossing the Red Sea.',
    hadithNarration:
      'Umm Salamah (RA) narrated how Ja‘far recited the opening of Kaf-Ha-Ya-‘Ayn-Sad (Surah Maryam) to Negus until the king and his bishops wept.',
    hadithSource: 'Musnad Ahmad 1740 · Ibn Hisham Sirah',
  },
  {
    id: 'rev-45-taha',
    sortKey: 4501,
    surahNumber: 20,
    fromAyah: 1,
    toAyah: 14,
    eraTag: '~616 CE · Year 6 of Prophethood',
    location: 'House of Fatimah bint al-Khattab, Makkah',
    title: 'Opening of Surah Ta-Ha That Opened ‘Umar ibn al-Khattab’s Heart',
    whyRevealedConnection:
      'Reassured the Messenger (ﷺ) that revelation was sent as a reminder of mercy—not misery—for hearts that stand in awe of Allah.',
    whatWasHappening:
      'Sword drawn to strike Muhammad (ﷺ), ‘Umar diverted to his sister Fatimah’s house hearing Khabbab teaching these parchment pages. After washing and reading 20:1–14, ‘Umar’s fierce rage melted into awe, and he marched straight to Dar al-Arqam to take Shahadah—empowering Muslims to pray openly at the Ka‘bah.',
    studyInsight:
      'Reading “We did not send down the Qur’an upon you to make you miserable” knowing it broke open ‘Umar’s heart makes every syllable shine.',
    hadithNarration:
      'Sirah reports of Anas and Ibn ‘Umar record ‘Umar asking for the parchment containing Ta-Ha, purifying himself, reading its opening lines, and declaring “How noble and majestic is this speech!”',
    hadithSource: 'Ibn Hisham · Al-Hakim · Tafsir Ibn Kathir',
  },
  {
    id: 'rev-49-ahqaf-taif',
    sortKey: 4920,
    surahNumber: 46,
    fromAyah: 29,
    toAyah: 32,
    eraTag: '~619–620 CE · Year of Sorrow (Return From Ta’if)',
    location: 'Valley of Nakhla (Between Ta’if & Makkah)',
    title: 'Bleeding From Ta’if as Unseen Jinn Listen to Fajr Recitation at Nakhla',
    whyRevealedConnection:
      'When human tribes in Ta’if stoned the Prophet (ﷺ) until his sandals filled with blood, Allah sent a company of Jinn to listen reverently, believe, and become preachers to their people.',
    whatWasHappening:
      'Barred from Makkah and driven out of Ta’if by stone-throwing crowds, the exhausted Prophet (ﷺ) stopped in the palm valley of Nakhla to pray at dawn. Unknown to him until Jibril informed him, a group of Jinn stood listening intently in hushed silence, then rushed back calling their nation to the Qur’an.',
    studyInsight:
      'Even at his lowest moment of earthly rejection, heaven ensured the Qur’an found receptive hearts across unseen realms.',
    hadithNarration:
      'Ibn ‘Abbas & Ibn Mas‘ud (RA) narrated that when the Prophet stood reciting Qur’an at Nakhla, Jinn crowded near to listen and whispered “Listen quietly!” before returning as warners.',
    hadithSource: 'Sahih al-Bukhari 4921 · Sahih Muslim 449',
  },
  {
    id: 'rev-50-isra',
    sortKey: 5001,
    surahNumber: 17,
    fromAyah: 1,
    toAyah: 1,
    eraTag: '~620–621 CE · After Year of Sorrow & Ta’if',
    location: 'Makkah → Al-Masjid al-Aqsa → Sidrat al-Muntaha',
    title: 'Al-Isra’ wal-Mi‘raj — Night Journey & Gift of Five Daily Prayers',
    whyRevealedConnection:
      'Following the deaths of Khadijah (RA) and Abu Talib and the painful stoning at Ta’if, Allah honored His Messenger with the miraculous Night Journey and established the 5 daily Salah directly above the seven heavens.',
    whatWasHappening:
      'On Al-Buraq, the Prophet (ﷺ) traveled in one night from the Sacred Mosque in Makkah to Jerusalem leading all prophets in prayer, then ascended through the seven heavens receiving the command of 50 prayers reduced out of mercy to 5 with the reward of 50.',
    studyInsight:
      'Every other obligation (fasting, charity, Hajj) came down via Jibril on earth—only Salah was gifted directly during the Prophet’s heavenly ascent!',
    hadithNarration:
      'Anas ibn Malik (RA) narrated the Night Journey and Ascent in detail: fifty prayers were reduced to five, and a caller proclaimed: “My Word is not changed: these five carry the full reward of fifty.”',
    hadithSource: 'Sahih al-Bukhari 349 · Sahih Muslim 162',
  },
  {
    id: 'rev-111-fath-truth',
    sortKey: 11170,
    surahNumber: 17,
    fromAyah: 81,
    toAyah: 81,
    phaseOverride: 'Late Madinan',
    eraTag: '8 AH Ramadan (630 CE) · Conquest of Makkah',
    location: 'Inside & Around the Ka‘bah, Makkah',
    title: '“Truth Has Come and Falsehood Has Vanished” — Cleansing the Ka‘bah',
    whyRevealedConnection:
      'Fulfilled 13 years of Makkan patience on the victorious day the Prophet (ﷺ) entered the Ka‘bah sanctuary peacefully and cleared 360 idols surrounding Abraham’s House.',
    whatWasHappening:
      'Riding peacefully into Makkah with his head bowed low in humility upon his camel, the Prophet (ﷺ) circled the Ka‘bah pointing his staff at each idol while reciting 17:81—and every idol tumbled down onto its face without bloodshed.',
    studyInsight:
      'Notice the Prophet’s posture in 8 AH victory: zero triumphalism, pardoning his former enemies and repeating Allah’s praise.',
    hadithNarration:
      '‘Abdullah ibn Mas‘ud (RA) narrated: “The Prophet entered Makkah while around the House stood 360 idols; he struck them with a stick in his hand saying: ‘Truth has come and falsehood has vanished; indeed falsehood is ever bound to vanish.’”',
    hadithSource: 'Sahih al-Bukhari 2478 · Sahih Muslim 1781',
  },
  {
    id: 'rev-111-hunayn',
    sortKey: 11180,
    surahNumber: 9,
    fromAyah: 25,
    toAyah: 26,
    phaseOverride: 'Late Madinan',
    eraTag: '8 AH Shawwal (630 CE) · Battle of Hunayn',
    location: 'Valley of Hunayn, Near Makkah',
    title: '12,000 Fighters Tested at Hunayn Until Allah Sent Serenity',
    whyRevealedConnection:
      'Taught the victorious Muslim army right after Makkah’s conquest that large numbers never win battles—only steadfast reliance upon Allah brings tranquility and triumph.',
    whatWasHappening:
      'Marching with an unprecedented 12,000 soldiers, some felt confident “We will never be defeated today due to small numbers!” At dawn in the narrow gorge of Hunayn, Hawazin archers ambushed them and almost everyone scattered—except the Prophet (ﷺ) standing firm with a tiny band calling believers back until Allah sent down tranquility (*Sakinah*) and unseen legions.',
    studyInsight:
      'Pair 8:9 (313 humbled at Badr winning) directly beside 9:25 (12,000 proud at Hunayn retreating) to understand the spiritual law of Tawakkul.',
    hadithNarration:
      'Al-Bara’ ibn ‘Azib & Al-‘Abbas (RA) narrated how the Prophet held his white mule steady calling “I am the Prophet, no lie! I am the son of ‘Abdul-Muttalib!” until companions rallied back and won.',
    hadithSource: 'Sahih al-Bukhari 4315 · Sahih Muslim 1775',
  },
  {
    id: 'rev-114-final-verse',
    sortKey: 11402,
    surahNumber: 2,
    fromAyah: 281,
    toAyah: 281,
    phaseOverride: 'Late Madinan',
    eraTag: '11 AH Rabi‘ al-Awwal (~9 Nights Before Passing)',
    location: 'Madinah',
    title: 'Final Verse Revealed — “Fear a Day When You Shall Be Returned to Allah”',
    whyRevealedConnection:
      'Closed 23 years of Qur’anic revelation with a gentle, universal reminder of meeting Allah and absolute divine justice without a single atom wronged.',
    whatWasHappening:
      'Only days before the Prophet (ﷺ) departed this earthly life in Rabi‘ al-Awwal 11 AH, Jibril brought 2:281—closing the Qur’an’s living revelation in total symmetry between First Verse (“Read in the name of your Lord Who created”) and Last Verse (“Return to Allah where every soul receives full justice”).',
    studyInsight:
      'From Cave Hira’s call to begin life in Allah’s name, revelation closes pointing every soul safely homeward to Allah.',
    hadithNarration:
      'Ibn ‘Abbas & Sa‘id ibn Jubayr (RA) narrated: “The very last verse revealed from the Qur’an was: ‘And fear a Day when you will be returned to Allah, then every soul will be compensated in full for what it earned, and they will not be wronged.’ The Prophet (ﷺ) lived only nine nights after it.”',
    hadithSource: 'Tafsir Ibn Kathir · Sunan an-Nasa’i al-Kubra',
  },
];

/**
 * Exact historical placement for every AYAH_ASBAB_AL_NUZUL special event so ALL
 * 59+ documented Asbab al-Nuzul occasions sit cleanly in chronological sequence.
 * Entries overlapping verbatim with CORE_LANDMARK_EVENTS are merged below.
 */
const ASBAB_CHRONOLOGY_META: Record<
  string,
  { sortKey: number; location: string; phaseOverride?: RevelationPhase; skipIfMerged?: boolean }
> = {
  // Merged cleanly into richer CORE_LANDMARK_EVENTS (identical verse spans):
  'alaq-1-5': { sortKey: 101, location: 'Cave Hira, Makkah', skipIfMerged: true },
  'qalam-1-4': { sortKey: 201, location: 'Makkah', skipIfMerged: true },
  'muzzammil-1-20': { sortKey: 301, location: 'Makkah', skipIfMerged: true },
  'muddaththir-1-7': { sortKey: 401, location: 'Makkah', skipIfMerged: true },
  'fatihah-1-7': { sortKey: 501, location: 'Makkah', skipIfMerged: true },
  'taha-1-8': { sortKey: 4501, location: 'House of Fatimah bint al-Khattab, Makkah', skipIfMerged: true },
  'isra-1': { sortKey: 5001, location: 'Makkah → Al-Masjid al-Aqsa', skipIfMerged: true },

  // Early Makkan Special Events (~611–615 CE)
  'shuara-214': { sortKey: 601, location: 'Mount Safa, Makkah', phaseOverride: 'Early Makkan' },
  'masad-1-5': { sortKey: 605, location: 'Mount Safa, Makkah', phaseOverride: 'Early Makkan' },
  'duha-1-11': { sortKey: 1101, location: 'Makkah', phaseOverride: 'Early Makkan' },
  'kawthar-1-3': { sortKey: 1501, location: 'Makkah', phaseOverride: 'Early Makkan' },
  'takathur-1-8': { sortKey: 1601, location: 'Makkah & Madinah Gardens', phaseOverride: 'Early Makkan' },
  'kafirun-1-6': { sortKey: 1801, location: 'Al-Masjid al-Haram, Makkah', phaseOverride: 'Early Makkan' },
  'fil-1-5': { sortKey: 1901, location: 'Makkah (Recalling 570 CE)', phaseOverride: 'Early Makkan' },
  'falaq-nas-113-114': { sortKey: 2001, location: 'Makkah & Madinah', phaseOverride: 'Early Makkan' },
  'nas-1-6': { sortKey: 2101, location: 'Makkah', phaseOverride: 'Early Makkan' },
  'ikhlas-1-4': { sortKey: 2201, location: 'Makkah', phaseOverride: 'Early Makkan' },
  'abasa-1-10': { sortKey: 2401, location: 'Assembly of Quraysh Leaders, Makkah', phaseOverride: 'Early Makkan' },
  'qadr-1-5': { sortKey: 2501, location: 'Makkah', phaseOverride: 'Early Makkan' },
  'qiyamah-16-19': { sortKey: 3101, location: 'Makkah (During Wahy)', phaseOverride: 'Early Makkan' },
  'alaq-6-19': { sortKey: 3301, location: 'Beside the Ka‘bah, Makkah', phaseOverride: 'Early Makkan' },

  // Middle & Late Makkan Special Events (~614–622 CE)
  'ankabut-8': { sortKey: 4650, location: 'Makkah (Home of Sa‘d ibn Abi Waqqas)', phaseOverride: 'Middle Makkan' },
  'rum-1-6': { sortKey: 4850, location: 'Makkah (~615–616 CE)', phaseOverride: 'Middle Makkan' },
  'isra-85': { sortKey: 5020, location: 'Makkah & Later Madinah', phaseOverride: 'Late Makkan' },
  'kahf-9-26': { sortKey: 5150, location: 'Makkah (Testing Questions)', phaseOverride: 'Middle Makkan' },
  'kahf-28': { sortKey: 5170, location: 'Makkah Gathering of Companions', phaseOverride: 'Middle Makkan' },
  'qasas-56': { sortKey: 5250, location: 'Deathbed of Abu Talib, Makkah', phaseOverride: 'Late Makkan' },
  'yusuf-1-3': { sortKey: 5350, location: 'Makkah (Year of Sorrow)', phaseOverride: 'Late Makkan' },
  'hijr-87': { sortKey: 5450, location: 'Makkah', phaseOverride: 'Late Makkan' },
  'anam-52-54': { sortKey: 5520, location: 'Makkah', phaseOverride: 'Late Makkan' },
  'anam-82': { sortKey: 5540, location: 'Makkah', phaseOverride: 'Late Makkan' },
  'luqman-6': { sortKey: 5750, location: 'Makkah Marketplaces', phaseOverride: 'Late Makkan' },
  'zumar-53': { sortKey: 5950, location: 'Makkah', phaseOverride: 'Late Makkan' },
  'furqan-32': { sortKey: 6650, location: 'Makkah', phaseOverride: 'Middle Makkan' },
  'nahl-106': { sortKey: 7050, location: 'Makkah (Persecution of Banu Makhzum)', phaseOverride: 'Late Makkan' },

  // The Hijrah & Dawn of Madinah (1–2 AH)
  'qasas-85': { sortKey: 8550, location: 'Al-Juhfah (On Hijrah Route)', phaseOverride: 'Late Makkan' },
  'tawbah-40': { sortKey: 8601, location: 'Cave Thawr, South of Makkah (Recalled 9 AH)', phaseOverride: 'Late Madinan' },
  'mutaffifin-1-6': { sortKey: 8650, location: 'Markets of Madinah (1 AH)', phaseOverride: 'Early Madinan' },
  'baqarah-1-5': { sortKey: 8701, location: 'Madinah (1 AH Post-Hijrah)', phaseOverride: 'Early Madinan' },
  'baqarah-207': { sortKey: 8705, location: 'Quba’, Madinah (1 AH)', phaseOverride: 'Early Madinan' },
  'hajj-39-40': { sortKey: 8710, location: 'Madinah (1–2 AH)', phaseOverride: 'Early Madinan' },
  'baqarah-89': { sortKey: 8715, location: 'Madinah (1–2 AH)', phaseOverride: 'Early Madinan' },
  'baqarah-97': { sortKey: 8720, location: 'Madinah (1–2 AH)', phaseOverride: 'Early Madinan' },
  'hud-114': { sortKey: 8725, location: 'Al-Masjid an-Nabawi, Madinah', phaseOverride: 'Early Madinan' },
  'baqarah-115': { sortKey: 8730, location: 'Travel Road & Madinah (2 AH)', phaseOverride: 'Early Madinan' },
  'baqarah-142-145': { sortKey: 8735, location: 'Masjid al-Qiblatayn, Madinah (2 AH Rajab)', phaseOverride: 'Early Madinan' },
  'baqarah-183-187': { sortKey: 8745, location: 'Madinah (2 AH Sha‘ban)', phaseOverride: 'Early Madinan' },
  'baqarah-189': { sortKey: 8755, location: 'Madinah (2 AH)', phaseOverride: 'Early Madinan' },
  'anfal-1-19': { sortKey: 8801, location: 'Wells of Badr (2 AH 17 Ramadan)', phaseOverride: 'Early Madinan' },
  'baqarah-219': { sortKey: 8820, location: 'Madinah (~2–3 AH)', phaseOverride: 'Early Madinan' },
  'baqarah-255': { sortKey: 8835, location: 'Al-Masjid an-Nabawi, Madinah', phaseOverride: 'Early Madinan' },

  // Battle of Uhud & Middle Madinan Era (3–6 AH)
  'imran-121-128': { sortKey: 8901, location: 'Mount Uhud (3 AH Shawwal)', phaseOverride: 'Early Madinan' },
  'imran-139-159': { sortKey: 8910, location: 'Mount Uhud & Madinah (3 AH Shawwal)', phaseOverride: 'Early Madinan' },
  'imran-169-174': { sortKey: 8920, location: 'Uhud & Hamra’ al-Asad (3 AH Shawwal)', phaseOverride: 'Early Madinan' },
  'nahl-126-128': { sortKey: 8930, location: 'Mount Uhud (Over Hamzah RA)', phaseOverride: 'Early Madinan' },
  'nisa-11-12': { sortKey: 9210, location: 'Madinah (After Uhud, 3–4 AH)', phaseOverride: 'Middle Madinan' },
  'baqarah-256': { sortKey: 9220, location: 'Madinah (~4 AH)', phaseOverride: 'Middle Madinan' },
  'nisa-43': { sortKey: 9230, location: 'Madinah (~4 AH)', phaseOverride: 'Middle Madinan' },
  'nisa-95': { sortKey: 9240, location: 'Al-Masjid an-Nabawi, Madinah', phaseOverride: 'Middle Madinan' },
  'maidah-90-91': { sortKey: 9260, location: 'Streets of Madinah (4–5 AH)', phaseOverride: 'Middle Madinan' },
  'ahzab-9-27': { sortKey: 9410, location: 'Trench Perimeter, Madinah (5 AH)', phaseOverride: 'Middle Madinan' },
  'ahzab-35': { sortKey: 9420, location: 'Madinah (~5 AH)', phaseOverride: 'Middle Madinan' },
  'munafiqun-1-8': { sortKey: 9510, location: 'Al-Muraysi‘ March (5–6 AH)', phaseOverride: 'Middle Madinan' },
  'maidah-6': { sortKey: 9520, location: 'Desert at Al-Bayda’ (5–6 AH)', phaseOverride: 'Middle Madinan' },
  'nur-11-20': { sortKey: 9530, location: 'House of ‘A’ishah (RA), Madinah (5–6 AH)', phaseOverride: 'Middle Madinan' },
  'mujadila-1-4': { sortKey: 10510, location: 'Home of the Prophet (ﷺ), Madinah', phaseOverride: 'Middle Madinan' },
  'jumuah-9-11': { sortKey: 10610, location: 'Al-Masjid an-Nabawi, Madinah', phaseOverride: 'Middle Madinan' },
  'hashr-9': { sortKey: 10710, location: 'Home of Abu Talhah al-Ansari (RA), Madinah', phaseOverride: 'Middle Madinan' },

  // Hudaybiyyah, Conquest, Tabuk & Farewell Hajj (6–10 AH)
  'fath-1-29': { sortKey: 11101, location: 'Road From Al-Hudaybiyyah (6 AH Dhul-Qi‘dah)', phaseOverride: 'Late Madinan' },
  'baqarah-158': { sortKey: 11120, location: 'Safa & Marwah, Makkah (6–7 AH)', phaseOverride: 'Late Madinan' },
  'tahrim-1-5': { sortKey: 11150, location: 'Prophetic Apartments, Madinah (~7–9 AH)', phaseOverride: 'Late Madinan' },
  'nisa-58': { sortKey: 11160, location: 'Inside the Ka‘bah, Makkah (8 AH)', phaseOverride: 'Late Madinan' },
  'hujurat-1-6': { sortKey: 11210, location: 'Al-Masjid an-Nabawi, Madinah (9 AH)', phaseOverride: 'Late Madinan' },
  'tawbah-117-118': { sortKey: 11310, location: 'Madinah After Tabuk (9 AH)', phaseOverride: 'Late Madinan' },
  'imran-190-200': { sortKey: 11330, location: 'House of ‘A’ishah (RA), Madinah', phaseOverride: 'Late Madinan' },
  'baqarah-284-286': { sortKey: 11340, location: 'Madinah', phaseOverride: 'Late Madinan' },
  'maidah-3': { sortKey: 11360, location: 'Plain of ‘Arafah (10 AH 9 Dhul-Hijjah)', phaseOverride: 'Late Madinan' },
  'nasr-1-3': { sortKey: 11401, location: 'Mina, Near Makkah (10 AH Farewell Hajj)', phaseOverride: 'Late Madinan' },
};

let cachedTimeline: ChronologicalRevelationNode[] | null = null;

/**
 * Returns the complete chronological revelation timeline combining:
 * 1) All 65+ Golden Special Events (every documented Asbab al-Nuzul revelation + Core Sirah Milestones)
 *    with their FULL verse spans (`fromAyah..toAyah`) cleanly ordered from 610 CE -> 11 AH / 632 CE.
 * 2) All remaining Surahs in classical Revelation Order (1 -> 114) so every single Surah & verse
 *    across the entire Qur'an is reachable chronologically.
 */
export function getChronologicalRevelationTimeline(): ChronologicalRevelationNode[] {
  if (cachedTimeline) return cachedTimeline;

  type SortableNode = Omit<ChronologicalRevelationNode, 'orderNumber'> & { sortKey: number };
  const items: SortableNode[] = [];

  // Track exact covered landmark spans (surahNumber:fromAyah-toAyah) and Surahs whose opening/full body is covered
  const coveredFullSurahs = new Set<number>();

  // 1. Add all CORE_LANDMARK_EVENTS
  for (const lm of CORE_LANDMARK_EVENTS) {
    const surahMeta = ALL_SURAHS.find((s) => s.number === lm.surahNumber);
    const history = SURAH_REVELATION_HISTORY[lm.surahNumber];
    if (surahMeta && lm.fromAyah === 1 && lm.toAyah >= surahMeta.numberOfAyahs) {
      coveredFullSurahs.add(lm.surahNumber);
    }

    items.push({
      id: lm.id,
      sortKey: lm.sortKey,
      surahOrder: history?.revelationOrder || lm.surahNumber,
      surahNumber: lm.surahNumber,
      surahNameEnglish: surahMeta?.nameEnglish || `Surah ${lm.surahNumber}`,
      surahNameArabic: surahMeta?.nameArabic || '',
      fromAyah: lm.fromAyah,
      toAyah: lm.toAyah,
      phase: lm.phaseOverride || history?.phase || 'Early Makkan',
      eraTag: lm.eraTag,
      location: lm.location,
      title: lm.title,
      whyRevealedConnection: lm.whyRevealedConnection,
      whatWasHappening: lm.whatWasHappening,
      studyInsight: lm.studyInsight,
      hadithNarration: lm.hadithNarration,
      hadithSource: lm.hadithSource,
      isLandmarkMoment: true,
    });
  }

  // 2. Add EVERY single AYAH_ASBAB_AL_NUZUL special event (not skipping multi-event Surahs like 2, 3, 4, 5, 9, 96!)
  const occasionsBySurah = new Map<number, AyahRevelationOccasion[]>();
  for (const occ of AYAH_ASBAB_AL_NUZUL) {
    const arr = occasionsBySurah.get(occ.surahNumber) || [];
    arr.push(occ);
    occasionsBySurah.set(occ.surahNumber, arr);

    const meta = ASBAB_CHRONOLOGY_META[occ.id];
    if (meta?.skipIfMerged) continue;

    const surahMeta = ALL_SURAHS.find((s) => s.number === occ.surahNumber);
    const history = SURAH_REVELATION_HISTORY[occ.surahNumber];
    if (surahMeta && occ.fromAyah === 1 && occ.toAyah >= surahMeta.numberOfAyahs) {
      coveredFullSurahs.add(occ.surahNumber);
    }

    const fallbackSortKey = (history?.revelationOrder || occ.surahNumber) * 100 + occ.fromAyah;
    const derivedPhase: RevelationPhase =
      meta?.phaseOverride || history?.phase || 'Early Makkan';

    items.push({
      id: `asbab-${occ.id}`,
      sortKey: meta?.sortKey ?? fallbackSortKey,
      surahOrder: history?.revelationOrder || occ.surahNumber,
      surahNumber: occ.surahNumber,
      surahNameEnglish: surahMeta?.nameEnglish || `Surah ${occ.surahNumber}`,
      surahNameArabic: surahMeta?.nameArabic || '',
      fromAyah: occ.fromAyah,
      toAyah: occ.toAyah,
      phase: derivedPhase,
      eraTag: occ.whenRevealed,
      location: meta?.location || (derivedPhase.includes('Madinan') ? 'Madinah' : 'Makkah'),
      title: occ.title,
      whyRevealedConnection: occ.studyInsight,
      whatWasHappening: occ.situation,
      studyInsight: occ.studyInsight,
      hadithNarration: `Authentic account recorded in ${occ.hadithSource}: ${occ.situation}`,
      hadithSource: occ.hadithSource,
      isLandmarkMoment: true,
    });
  }

  // 3. Add all 114 Surahs in classical revelationOrder (skipping only if its entire text 1..N is already a Golden Event)
  for (const surah of ALL_SURAHS) {
    const history = SURAH_REVELATION_HISTORY[surah.number];
    if (!history) continue;
    if (coveredFullSurahs.has(surah.number)) continue;

    const surahOccs = occasionsBySurah.get(surah.number) || [];

    items.push({
      id: `surah-rev-${history.revelationOrder}-${surah.number}`,
      sortKey: history.revelationOrder * 100,
      surahOrder: history.revelationOrder,
      surahNumber: surah.number,
      surahNameEnglish: surah.nameEnglish,
      surahNameArabic: surah.nameArabic,
      fromAyah: 1,
      toAyah: surah.numberOfAyahs,
      phase: history.phase,
      eraTag: history.approximateEra,
      location: history.phase.includes('Madinan') ? 'Madinah & Surroundings' : 'Makkah',
      title: `Surah ${surah.nameEnglish} (${surah.englishTranslation}) — Full Surah Stage`,
      whyRevealedConnection: history.historicalSummary,
      whatWasHappening: history.prophetSituation,
      studyInsight: `Core Revelation Themes: ${history.keyThemes}`,
      hadithNarration: `Chronological Revelation #${history.revelationOrder} of 114 (${history.phase}). ${history.prophetSituation}`,
      hadithSource: history.sourceReference,
      isLandmarkMoment: false,
      occasionsCount: surahOccs.length,
    });
  }

  items.sort((a, b) => a.sortKey - b.sortKey);

  cachedTimeline = items.map((item, index) => {
    const { sortKey: _omit, ...rest } = item;
    return {
      ...rest,
      orderNumber: index + 1,
    };
  });

  return cachedTimeline;
}
