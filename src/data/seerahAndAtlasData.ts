/**
 * Offline Seerah Chronicles: Companions (Sahabah), Mothers of the Believers, Ahl al-Bayt,
 * Interactive Hijrah & Sacred Geography Atlas, and Noble Names + Shama'il of Prophet Muhammad ﷺ.
 */

export type CompanionGroup = 'all' | 'mothers_ahl_bayt' | 'khulafa' | 'sahabah';

export interface CompanionProfile {
  id: string;
  group: Exclude<CompanionGroup, 'all'>;
  nameEnglish: string;
  nameArabic: string;
  titleEnglish: string;
  eraNote: string;
  summary: string;
  definingMoment: string;
  virtueHadith: string;
  source: string;
  quranRef?: { label: string; surahNumber: number; ayahNumber: number };
}

export interface SacredAtlasLocation {
  id: string;
  nameEnglish: string;
  nameArabic: string;
  regionLabel: string;
  hijrahOrder?: number; // 1..6 for Hijrah trail highlight
  svgX: number; // 0..320 coordinate space
  svgY: number; // 0..420 coordinate space
  distanceFromMakkah: string;
  terrainNote: string;
  historicalEvent: string;
  source: string;
  quranRef?: { label: string; surahNumber: number; ayahNumber: number };
}

export interface PropheticNameOrTrait {
  id: string;
  type: 'name' | 'shamail';
  titleEnglish: string;
  arabicText: string;
  subtitle: string;
  detail: string;
  source: string;
  quranRef?: { label: string; surahNumber: number; ayahNumber: number };
}

export const SAHABAH_AND_AHL_AL_BAYT: CompanionProfile[] = [
  {
    id: 'khadijah',
    group: 'mothers_ahl_bayt',
    nameEnglish: 'Khadijah bint Khuwaylid (RA)',
    nameArabic: 'خَدِيجَةُ بِنْتُ خُوَيْلِد',
    titleEnglish: 'Mother of the Believers · First Believer in Islam',
    eraNote: '68 BH – 3 BH (Makkah)',
    summary:
      'Noble Makkan businesswoman who recognized Muhammad’s honesty before Prophethood, married him for 25 serene years, comforted him trembling from Cave Hira, and gave all her wealth to sustain early Muslims.',
    definingMoment:
      'Speaking fearless reassurance after the first Wahy: “Never! By Allah, Allah will never disgrace you. You uphold family ties, bear the burdens of the weak, honor guests, and stand for truth.”',
    virtueHadith:
      'Jibril came and asked the Prophet ﷺ: “Give Khadijah greetings of peace (Salam) from her Lord and from me, and give her glad tidings of a palace of hollowed pearl in Paradise where there is neither noise nor fatigue.”',
    source: 'Sahih al-Bukhari 3818 & 3820 · Sahih Muslim 2432',
    quranRef: { label: "Qur'an 96:1", surahNumber: 96, ayahNumber: 1 },
  },
  {
    id: 'aishah',
    group: 'mothers_ahl_bayt',
    nameEnglish: '‘A’ishah bint Abi Bakr (RA)',
    nameArabic: 'عَائِشَةُ بِنْتُ أَبِي بَكْر',
    titleEnglish: 'As-Siddiqah · Jurist & Preserver of 2,210 Hadiths',
    eraNote: 'Madinah · d. 58 AH',
    summary:
      'Daughter of Abu Bakr (RA), raised inside the Prophetic home with razor-sharp memory and eloquence—preserving the intimate daily prayers, Tahajjud, manners, and home life of the Messenger ﷺ for all humanity.',
    definingMoment:
      'Allah Himself cleared her honor from above seven heavens in Surah An-Nur, establishing eternal laws against slander.',
    virtueHadith:
      '“The superiority of ‘A’ishah over other women is like the superiority of Tharid over all other foods.”',
    source: 'Sahih al-Bukhari 3769 · Sahih Muslim 2447',
    quranRef: { label: "Qur'an 24:11", surahNumber: 24, ayahNumber: 11 },
  },
  {
    id: 'fatimah',
    group: 'mothers_ahl_bayt',
    nameEnglish: 'Fatimah az-Zahra’ (RA)',
    nameArabic: 'فَاطِمَةُ الزَّهْرَاء',
    titleEnglish: 'Leader of the Women of Paradise · Beloved Daughter',
    eraNote: 'Makkah & Madinah · d. 11 AH',
    summary:
      'Youngest daughter of Muhammad ﷺ and Khadijah (RA), wife of ‘Ali (RA), and mother of Hasan & Husayn—resembling her father most closely in walk, speech, serenity, and quiet generosity.',
    definingMoment:
      'Teaching her father’s own hands-on grit: grinding barley flour with a handmill until blistered, receiving Tasbih Fatimi (33 SubhanAllah, 33 Alhamdulillah, 34 Allahu Akbar) as a gift greater than a servant.',
    virtueHadith:
      '“Fatimah is a part of me; whoever brings her joy brings me joy, and whoever hurts her hurts me.”',
    source: 'Sahih al-Bukhari 3714, 3767 · Sahih Muslim 2449',
  },
  {
    id: 'abu_bakr',
    group: 'khulafa',
    nameEnglish: 'Abu Bakr as-Siddiq (RA)',
    nameArabic: 'أَبُو بَكْرٍ الصِّدِّيق',
    titleEnglish: 'Companion of Cave Thawr · First Caliph',
    eraNote: '50 BH – 13 AH',
    summary:
      'Lifelong loyal friend of the Prophet ﷺ who believed instantly without hesitation, freed Bilal and tormented slaves, walked beside him in the perilous Hijrah, and unified the Muslim community after his passing.',
    definingMoment:
      'Shielding the Prophet ﷺ in Cave Thawr while the Quraysh search party stood outside its mouth—receiving Allah’s eternal affirmation: “Do not grieve; indeed Allah is with us.”',
    virtueHadith:
      '“If I were to take a Khalīl (closest earthly confidant) other than my Lord, I would have taken Abu Bakr; rather ours is Islamic brotherhood and affection.”',
    source: 'Sahih al-Bukhari 3654 & 3656 · Qur’an 9:40',
    quranRef: { label: "Qur'an 9:40", surahNumber: 9, ayahNumber: 40 },
  },
  {
    id: 'umar',
    group: 'khulafa',
    nameEnglish: '‘Umar ibn al-Khattab (RA)',
    nameArabic: 'عُمَرُ بْنُ الْخَطَّاب',
    titleEnglish: 'Al-Faruq · Discerner Between Truth & Falsehood',
    eraNote: '40 BH – 23 AH',
    summary:
      'His acceptance of Islam empowered open public prayer at the Ka‘bah for the first time. As second Caliph, he patrolled dark streets carrying flour on his back for widows while holding himself to merciless justice.',
    definingMoment:
      'Revealed Qur’anic verses repeatedly aligned with his sincere spiritual insight—including praying behind Maqam Ibrahim, Hijab modesty, and safeguarding captives.',
    virtueHadith:
      '“Indeed, Allah has placed truth upon the tongue of ‘Umar and within his heart.”',
    source: 'Sahih al-Bukhari 3682 · Jami‘ at-Tirmidhi 3682',
    quranRef: { label: "Qur'an 2:125", surahNumber: 2, ayahNumber: 125 },
  },
  {
    id: 'uthman',
    group: 'khulafa',
    nameEnglish: '‘Uthman ibn ‘Affan (RA)',
    nameArabic: 'عُثْمَانُ بْنُ عَفَّان',
    titleEnglish: 'Dhun-Nurayn (Possessor of Two Lights) · Preserver of the Mushaf',
    eraNote: '47 BH – 35 AH',
    summary:
      'Legendary for quiet modesty—even angels showed shyness before him—who purchased the Well of Rumah to give Madinah free water forever, funded the Tabuk expedition, and standardized the unified Qur’an codex.',
    definingMoment:
      'Reading the entire Qur’an quietly through long night prayers until his martyrdom over open pages of the Mushaf.',
    virtueHadith:
      '“Should I not feel shy before a man before whom even the angels feel shy?”',
    source: 'Sahih Muslim 2401 · Sahih al-Bukhari 3695',
  },
  {
    id: 'ali',
    group: 'khulafa',
    nameEnglish: '‘Ali ibn Abi Talib (RA)',
    nameArabic: 'عَلِيُّ بْنُ أَبِي طَالِب',
    titleEnglish: 'Asadullah · Gate of Wisdom & Fourth Caliph',
    eraNote: '23 BH – 40 AH',
    summary:
      'Cousin and son-in-law of the Prophet ﷺ, raised inside his household from childhood, slept fearlessly in the Prophet’s bed on Hijrah night to return Makkan trusts, and carried the banner at Badr and Khaybar.',
    definingMoment:
      'Honored with the tender nickname “Abu Turab” (Father of Dust) when the Prophet ﷺ gently dusted off his cloak inside Masjid an-Nabawi.',
    virtueHadith:
      '“Are you not pleased to be to me as Harun was to Musa—except that there is no prophet after me?”',
    source: 'Sahih al-Bukhari 3706 & 4416 · Sahih Muslim 2404',
  },
  {
    id: 'hasan_husayn',
    group: 'mothers_ahl_bayt',
    nameEnglish: 'Al-Hasan & Al-Husayn (RA)',
    nameArabic: 'الْحَسَنُ وَالْحُسَيْن',
    titleEnglish: 'Leaders of the Youth of Paradise · Beloved Grandsons',
    eraNote: 'Madinah · 3 AH – 61 AH',
    summary:
      'Beloved grandsons whom the Prophet ﷺ carried upon his shoulders during Khutbahs and prolonged Sujud when they climbed onto his back so he would never startle them.',
    definingMoment:
      'Al-Hasan (RA) sacrificed political rule to reconcile warring Muslim armies—fulfilling his grandfather’s prophecy: “My son is a Sayyid through whom Allah will reconcile two great factions.”',
    virtueHadith:
      '“Al-Hasan and Al-Husayn are the two leaders of the youth of Paradise, and my two fragrant sweet basils (rayhanatan) in this world.”',
    source: 'Sahih al-Bukhari 2704 & 3753 · Jami‘ at-Tirmidhi 3768',
  },
  {
    id: 'umm_salamah',
    group: 'mothers_ahl_bayt',
    nameEnglish: 'Umm Salamah Hind bint Abi Umayyah (RA)',
    nameArabic: 'أُمُّ سَلَمَةَ هِنْد',
    titleEnglish: 'Mother of the Believers · Counselor at Hudaybiyyah',
    eraNote: 'Makkah & Madinah · d. 61 AH',
    summary:
      'Migrated twice for Allah—to Abyssinia and Madinah—and when tested by widowhood, whispered the Prophetic Dua “Allahumma’jurni fi musibati,” earning marriage to the Messenger ﷺ himself.',
    definingMoment:
      'When companions sat stunned after the Treaty of Hudaybiyyah, her wise counsel saved the moment: “Go out, say nothing, offer your sacrifice and shave your head—and they will all follow you immediately.”',
    virtueHadith:
      'Narrated over 378 Hadiths including deep insights into Revelation, family mercy, and Hudaybiyyah wisdom.',
    source: 'Sahih Muslim 918 · Sahih al-Bukhari 2731',
    quranRef: { label: "Qur'an 48:1", surahNumber: 48, ayahNumber: 1 },
  },
  {
    id: 'bilal',
    group: 'sahabah',
    nameEnglish: 'Bilal ibn Rabah (RA)',
    nameArabic: 'بِلَالُ بْنُ رَبَاح',
    titleEnglish: 'First Mu’adhdhin of Islam · Voice of Dawn',
    eraNote: 'Makkah · Madinah · Damascus',
    summary:
      'Abyssinian companion tortured beneath scorching desert boulders crying only “Ahad! Ahad!” (One! One!) before being ransomed by Abu Bakr (RA) and ascending atop the Ka‘bah at the Conquest of Makkah to call the Adhan.',
    definingMoment:
      'After every Wudu, Bilal quietly prayed two rak‘ahs—leading the Prophet ﷺ to hear the rustle of Bilal’s footsteps ahead of him in Paradise.',
    virtueHadith:
      '“O Bilal, tell me of the most hopeful deed you did in Islam, for I heard the sound of your sandals right in front of me in Paradise!”',
    source: 'Sahih al-Bukhari 1149 · Sahih Muslim 2458',
  },
  {
    id: 'salman',
    group: 'sahabah',
    nameEnglish: 'Salman al-Farsi (RA)',
    nameArabic: 'سَلْمَانُ الْفَارِسِي',
    titleEnglish: 'Seeker of Truth · Strategist of the Trench (Khandaq)',
    eraNote: 'Persia · Madinah · Ctesiphon',
    summary:
      'Left wealth in Persia traveling monastery to monastery across Syria and Iraq in relentless search of the Final Messenger—eventually freed in Madinah and honored as “one of the People of our House.”',
    definingMoment:
      'Proposed digging the protective defensive Trench (Khandaq) around northern Madinah in 5 AH, saving the fledgling city from an alliance of 10,000.',
    virtueHadith:
      '“Salman is one of us — from Ahl al-Bayt (the Prophetic household).”',
    source: 'Sahih al-Bukhari 3948 · Mustadrak al-Hakim (Sahih)',
    quranRef: { label: "Qur'an 33:9", surahNumber: 33, ayahNumber: 9 },
  },
  {
    id: 'musab',
    group: 'sahabah',
    nameEnglish: 'Mus‘ab ibn ‘Umayr (RA)',
    nameArabic: 'مُصْعَبُ بْنُ عُمَيْر',
    titleEnglish: 'First Ambassador of Islam · Martyr of Uhud',
    eraNote: 'Makkah · Madinah · 3 AH',
    summary:
      'Once the most delicately dressed noble youth of Makkah, he surrendered all luxury for Islam, taught the Qur’an patiently house-by-house in Madinah before Hijrah, and fell guarding the Prophet ﷺ at Uhud with nothing left to shroud him except one short cloak.',
    definingMoment:
      'Through his gentleness and reciting Surah Az-Zukhruf/Al-Baqarah, major leaders of Madinah embraced Islam without a single sword drawn.',
    virtueHadith:
      '“I saw Mus‘ab in Makkah when no youth enjoyed finer ease; yet at Uhud when we covered his head his feet showed, and when we covered his feet his head showed.”',
    source: 'Sahih al-Bukhari 1276 & 4047',
    quranRef: { label: "Qur'an 33:23", surahNumber: 33, ayahNumber: 23 },
  },
];

export const SACRED_ATLAS_LOCATIONS: SacredAtlasLocation[] = [
  {
    id: 'makkah_kabah',
    nameEnglish: 'Makkah · Al-Masjid al-Haram',
    nameArabic: 'مَكَّةُ وَالكَعْبَة',
    regionLabel: 'Hijaz Heart',
    hijrahOrder: 1,
    svgX: 165,
    svgY: 345,
    distanceFromMakkah: 'Origin (0 km)',
    terrainNote: 'Enclosed barren rocky valley (Bakkah) beside Zamzam spring.',
    historicalEvent:
      'Built by Ibrahim & Isma‘il (AS); birthplace of Muhammad ﷺ; focal Qiblah of humanity; purified peacefully in 8 AH without vengeance.',
    source: "Qur'an 2:127 · 3:96",
    quranRef: { label: "Qur'an 3:96", surahNumber: 3, ayahNumber: 96 },
  },
  {
    id: 'jabal_noor_hira',
    nameEnglish: 'Cave Hira (Jabal an-Noor)',
    nameArabic: 'غَارُ حِرَاء',
    regionLabel: '4 km NE of Ka‘bah',
    svgX: 196,
    svgY: 325,
    distanceFromMakkah: '4 km NE of Haram',
    terrainNote: 'Steep rocky summit (~634 m) overlooking the Ka‘bah afar.',
    historicalEvent:
      'Site of the Prophet’s solitary nights of contemplation (Tahannuth) and the Night of First Revelation in Ramadan when Jibril commanded: “Iqra’!”',
    source: 'Sahih al-Bukhari 3 · Qur’an 96:1–5',
    quranRef: { label: "Qur'an 96:1", surahNumber: 96, ayahNumber: 1 },
  },
  {
    id: 'cave_thawr',
    nameEnglish: 'Cave Thawr (Start of Hijrah)',
    nameArabic: 'غَارُ ثَوْر',
    regionLabel: 'South of Makkah',
    hijrahOrder: 2,
    svgX: 178,
    svgY: 378,
    distanceFromMakkah: '5 km South of Makkah',
    terrainNote: 'Jagged barren mountain cave deliberately chosen southwards to mislead trackers.',
    historicalEvent:
      'Muhammad ﷺ and Abu Bakr (RA) sheltered here 3 nights (1 AH) as Quraysh trackers stood inches away, immortalized in Qur’an 9:40.',
    source: 'Sahih al-Bukhari 3653 · Qur’an 9:40',
    quranRef: { label: "Qur'an 9:40", surahNumber: 9, ayahNumber: 40 },
  },
  {
    id: 'hudaybiyyah',
    nameEnglish: 'Al-Hudaybiyyah',
    nameArabic: 'الحُدَيْبِيَة',
    regionLabel: 'West Boundary of Makkah',
    svgX: 122,
    svgY: 342,
    distanceFromMakkah: '22 km West of Makkah',
    terrainNote: 'Low desert plain along the ancient road toward Jeddah.',
    historicalEvent:
      'Site of Pledge under the Tree (Bay‘at ar-Ridwan) and the Treaty of Hudaybiyyah (6 AH), hailed in Surah Al-Fath as a “Clear Victory.”',
    source: "Qur'an 48:1 & 48:18 · Sahih Bukhari 2731",
    quranRef: { label: "Qur'an 48:18", surahNumber: 48, ayahNumber: 18 },
  },
  {
    id: 'qudayd',
    nameEnglish: 'Qudayd & Tent of Umm Ma‘bad',
    nameArabic: 'قُدَيْد (خَيْمَةُ أُمِّ مَعْبَد)',
    regionLabel: 'Red Sea Coastal Hijrah Trail',
    hijrahOrder: 3,
    svgX: 102,
    svgY: 282,
    distanceFromMakkah: '~130 km NW along coast',
    terrainNote: 'Windswept coastal corridor avoiding main caravan patrols.',
    historicalEvent:
      'During Hijrah, the Prophet ﷺ passed by an elderly Bedouin woman’s tent; a dry barren ewe yielded brimming milk by his touch, and Umm Ma‘bad spoke the finest physical portrait of him ever recorded.',
    source: 'Al-Mustadrak · Dala’il an-Nubuwwah',
  },
  {
    id: 'badr',
    nameEnglish: 'Wells of Badr',
    nameArabic: 'بَدْر',
    regionLabel: 'Southwest of Madinah',
    hijrahOrder: 4,
    svgX: 112,
    svgY: 222,
    distanceFromMakkah: '~310 km NW · 150 km SW of Madinah',
    terrainNote: 'Sandy basin surrounded by shifting dunes (‘Adwah ad-Dunya & Quswa).',
    historicalEvent:
      '17 Ramadan 2 AH (Yawm al-Furqan): 313 outnumbered Muslims stood steadfast through rain, rest, and angelic aid (Surah Al-Anfal).',
    source: "Qur'an 3:123 · 8:9–11",
    quranRef: { label: "Qur'an 3:123", surahNumber: 3, ayahNumber: 123 },
  },
  {
    id: 'quba',
    nameEnglish: 'Masjid Quba’',
    nameArabic: 'مَسْجِدُ قُبَاء',
    regionLabel: 'Southern Oasis of Madinah',
    hijrahOrder: 5,
    svgX: 158,
    svgY: 185,
    distanceFromMakkah: '~445 km North',
    terrainNote: 'Lush date-palm oasis greeting travelers entering Yathrib.',
    historicalEvent:
      'First mosque built in Islamic history upon arrival of Hijrah (Rabi‘ al-Awwal 1 AH), praised as “founded upon Taqwa from the very first day.”',
    source: "Qur'an 9:108 · Sahih Bukhari 1193",
    quranRef: { label: "Qur'an 9:108", surahNumber: 9, ayahNumber: 108 },
  },
  {
    id: 'madinah_nabawi',
    nameEnglish: 'Madinah · Al-Masjid an-Nabawi',
    nameArabic: 'المَدِينَةُ وَالمَسْجِدُ النَّبَوِي',
    regionLabel: 'Al-Madinah al-Munawwarah',
    hijrahOrder: 6,
    svgX: 170,
    svgY: 162,
    distanceFromMakkah: '~450 km North',
    terrainNote: 'Sanctuary valley framed by volcanic Harrat plains on East & West.',
    historicalEvent:
      'Al-Qaswa’ knelt here upon Divine guidance; the Prophet ﷺ built his mosque, brotherhood (Mu’akhat) between Muhajirun & Ansar, and Charter of Madinah.',
    source: 'Sahih al-Bukhari 1889 & 3906',
    quranRef: { label: "Qur'an 59:9", surahNumber: 59, ayahNumber: 9 },
  },
  {
    id: 'mount_uhud',
    nameEnglish: 'Mount Uhud & Archers’ Hill',
    nameArabic: 'جَبَلُ أُحُد',
    regionLabel: '5 km North of Madinah',
    svgX: 186,
    svgY: 138,
    distanceFromMakkah: '~455 km North',
    terrainNote: '7 km crimson granite massif standing sentinel north of Madinah.',
    historicalEvent:
      'Site of Battle of Uhud (3 AH) honoring steady sacrifices of Hamzah (RA) and Mus‘ab (RA). The Prophet ﷺ said: “Uhud is a mountain that loves us and we love it.”',
    source: 'Sahih al-Bukhari 4422 · Qur’an 3:139–144',
    quranRef: { label: "Qur'an 3:139", surahNumber: 3, ayahNumber: 139 },
  },
  {
    id: 'aqsa',
    nameEnglish: 'Al-Masjid al-Aqsa (Bayt al-Maqdis)',
    nameArabic: 'المَسْجِدُ الأَقْصَى (القُدْس)',
    regionLabel: 'Jerusalem · Levant',
    svgX: 135,
    svgY: 42,
    distanceFromMakkah: '~1,235 km NW',
    terrainNote: 'Ancient sacred hilltop sanctuary of Prophets Dawud, Sulayman & ‘Isa.',
    historicalEvent:
      'First Qiblah of Muslims and destination of the Night Journey (Al-Isra’) where Muhammad ﷺ led all preceding Prophets in prayer before ascending in Mi‘raj.',
    source: "Qur'an 17:1 · Sahih Muslim 172",
    quranRef: { label: "Qur'an 17:1", surahNumber: 17, ayahNumber: 1 },
  },
];

export const MUHAMMAD_SHAMAIL_AND_NAMES: PropheticNameOrTrait[] = [
  // Documented Noble Names
  {
    id: 'pname_muhammad',
    type: 'name',
    titleEnglish: 'Muhammad (The Continually Praised One)',
    arabicText: 'مُحَمَّدٌ ﷺ',
    subtitle: 'Most frequent name across heavens & earth',
    detail:
      'Revealed four times explicitly in the Qur’an (3:144, 33:40, 47:2, 48:29) — named by his grandfather ‘Abd al-Muttalib hoping all dwellers of earth and sky would praise him.',
    source: "Qur'an 33:40 · Sahih al-Bukhari 3532",
    quranRef: { label: "Qur'an 33:40", surahNumber: 33, ayahNumber: 40 },
  },
  {
    id: 'pname_ahmad',
    type: 'name',
    titleEnglish: 'Ahmad (The Most Praising & Most Praiseworthy)',
    arabicText: 'أَحْمَد',
    subtitle: 'Foreseen explicitly by Prophet ‘Isa (AS)',
    detail:
      'Mentioned by ‘Isa ibn Maryam (AS) announcing the Final Messenger to come after him (Qur’an 61:6).',
    source: "Qur'an 61:6 · Sahih al-Bukhari 3532",
    quranRef: { label: "Qur'an 61:6", surahNumber: 61, ayahNumber: 6 },
  },
  {
    id: 'pname_rauf_rahim',
    type: 'name',
    titleEnglish: 'Ra’uf & Rahim (Tenderly Compassionate & Merciful)',
    arabicText: 'رَءُوفٌ رَّحِيم',
    subtitle: 'The only Messenger crowned with two of Allah’s own Names',
    detail:
      'In Surah At-Tawbah 9:128, Allah describes His Messenger’s heart as grieved whenever believers suffer, deeply anxious for their good, and overflowing with Ra’fah and Rahmah.',
    source: "Qur'an 9:128 · 21:107",
    quranRef: { label: "Qur'an 9:128", surahNumber: 9, ayahNumber: 128 },
  },
  {
    id: 'pname_mahi_hashir_aqib',
    type: 'name',
    titleEnglish: 'Al-Mahi, Al-Hashir & Al-‘Aqib',
    arabicText: 'المَاحِي · الحَاشِر · العَاقِب',
    subtitle: 'Effacer of Darkness · Gatherer · Final Seal After Whom None Comes',
    detail:
      '“I have five names: I am Muhammad, and Ahmad, and Al-Mahi through whom Allah erases disbelief, and Al-Hashir at whose feet mankind is gathered, and Al-‘Aqib after whom there is no prophet.”',
    source: 'Sahih al-Bukhari 3532 · Sahih Muslim 2354',
  },
  {
    id: 'pname_siraj',
    type: 'name',
    titleEnglish: 'Sirajan Munira & Al-Amin',
    arabicText: 'سِرَاجًا مُّنِيرًا · الأَمِين',
    subtitle: 'Luminous Lamp & The Utterly Trustworthy',
    detail:
      'Known throughout pre-Islamic Makkah simply as As-Sadiq Al-Amin (The Truthful, The Trustworthy), and described in Qur’an 33:46 as a radiant guiding lamp.',
    source: "Qur'an 33:45–46",
    quranRef: { label: "Qur'an 33:46", surahNumber: 33, ayahNumber: 46 },
  },

  // Shama'il Portraits
  {
    id: 'shamail_face',
    type: 'shamail',
    titleEnglish: 'Countenance Luminous Like the Full Moon',
    arabicText: 'وَجْهُهُ كَالْقَمَرِ لَيْلَةَ البَدْر',
    subtitle: 'Jabir ibn Samurah (RA) & Al-Bara’ ibn ‘Azib (RA)',
    detail:
      'Wearing a red-striped Yemeni cloak on a clear full-moon night, Jabir (RA) looked back and forth between the radiant full moon in the sky and the Prophet’s face—concluding: “He was far more luminous and handsome than the full moon itself.”',
    source: 'Jami‘ at-Tirmidhi 2811 · Shama’il al-Muhammadiyyah 10',
  },
  {
    id: 'shamail_speech',
    type: 'shamail',
    titleEnglish: 'Clear, Unhurried Speech Anyone Could Count',
    arabicText: 'كَانَ يُحَدِّثُ حَدِيثًا لَوْ عَدَّهُ الْعَادُّ لَأَحْصَاهُ',
    subtitle: 'Narrated by ‘A’ishah (RA)',
    detail:
      'He never rushed words together carelessly. His speech flowed distinctly and evenly, pausing so every listener understood deeply—and sometimes repeating a vital point three times.',
    source: 'Sahih al-Bukhari 3567 · Shama’il at-Tirmidhi 222',
  },
  {
    id: 'shamail_walk',
    type: 'shamail',
    titleEnglish: 'Dignified Stride Like Descending a Gentle Slope',
    arabicText: 'كَأَنَّمَا يَنْحَطُّ مِنْ صَبَبٍ',
    subtitle: 'Abu Hurairah (RA) & ‘Ali ibn Abi Talib (RA)',
    detail:
      'He walked with purposeful composure, lifting his feet firmly rather than dragging them lazily—never slouching, looking gently forward, and stepping aside to greet elders, widows, and children.',
    source: 'Jami‘ at-Tirmidhi 3638 · Shama’il 118',
  },
  {
    id: 'shamail_seal',
    type: 'shamail',
    titleEnglish: 'The Seal of Prophethood Between His Shoulder Blades',
    arabicText: 'خَاتَمُ النُّبُوَّةِ',
    subtitle: 'Like a delicate pigeon’s egg or rosebud mark',
    detail:
      'Positioned near the upper left shoulder blade, observed by Jabir (RA) and Salman al-Farsi (RA) as the unmistakable physical sign of the Final Messenger foretold in ancient scriptures.',
    source: 'Sahih Muslim 2344 · Shama’il at-Tirmidhi 16',
  },
  {
    id: 'shamail_hands',
    type: 'shamail',
    titleEnglish: 'Palms Softer Than Silk & Fragrant Without Perfume',
    arabicText: 'مَا مَسِسْتُ دِيبَاجًا وَلَا حَرِيرًا أَلْيَنَ مِنْ كَفِّهِ ﷺ',
    subtitle: 'Anas ibn Malik (RA) — 10 Years of Daily Service',
    detail:
      'Anas (RA) testified: “I never touched brocade or pure silk softer than the palm of the Messenger of Allah ﷺ, nor smelled musk or ambergris more fragrant than his natural scent. For ten years I served him, and he never once said ‘Uff!’ or scolded why I did or didn’t do something.”',
    source: 'Sahih al-Bukhari 3561 & 6038 · Sahih Muslim 2330',
  },
];
