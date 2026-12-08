/**
 * Classical Qur'anic Root Origin (Jidr / جذر) & Deep Word Meaning Lexicon
 * Grounded in classical Qur'anic lexicography (Al-Mufradat fi Gharib al-Qur'an, Lisan al-Arab).
 */

export interface RootDerivative {
  arabic: string;
  transliteration: string;
  meaning: string;
}

export interface QuranRootEntry {
  rootCompact: string; // e.g. 'رحم'
  rootSpaced: string; // e.g. 'ر - ح - م'
  transliteration: string; // e.g. 'r-ḥ-m'
  coreConcept: string;
  deepMeaning: string;
  derivatives: RootDerivative[];
}

export interface CuratedWordEntry {
  bare: string; // Normalized bare consonantal Arabic without harakat
  literalMeaning: string;
  deepMeaning: string;
  rootCompact?: string; // Links to QURAN_ROOT_LEXICON
  grammarRole: string;
  transliteration?: string;
  syllables?: string;
  pronunciationNote?: string;
}

export const QURAN_ROOT_LEXICON: Record<string, QuranRootEntry> = {
  اله: {
    rootCompact: 'اله',
    rootSpaced: 'أ - ل - ه',
    transliteration: 'ʾ-l-h',
    coreConcept: 'Worship, adoration, awe, taking refuge in the One True Deity',
    deepMeaning:
      'Classical scholars note that al-Ilāh derives from aliha — to turn in awe, love, and devotion toward the Ultimate Reality in whom the heart finds complete sanctuary. "Allāh" is the proper personal name of the One Creator possessing all attributes of perfection.',
    derivatives: [
      { arabic: 'ٱللَّه', transliteration: 'Allāh', meaning: 'The One True God (proper name)' },
      { arabic: 'إِلَٰه', transliteration: 'ilāh', meaning: 'Deity, object of worship' },
      { arabic: 'اللَّهُمَّ', transliteration: 'Allāhumma', meaning: 'O Allah (direct invocation)' },
    ],
  },
  رحم: {
    rootCompact: 'رحم',
    rootSpaced: 'ر - ح - م',
    transliteration: 'r-ḥ-m',
    coreConcept: 'Womb, tender compassion, protective mercy, nurturing care',
    deepMeaning:
      'Derived from raḥim (womb), which unconditionally wraps, protects, and nourishes life before birth. In Allah’s names: Ar-Raḥmān expresses vast, overflowing mercy covering all creation now, while Ar-Raḥīm signifies deep, unbroken mercy faithfully extended to believers.',
    derivatives: [
      { arabic: 'ٱلرَّحْمَٰن', transliteration: 'ar-Raḥmān', meaning: 'The Entirely Merciful' },
      { arabic: 'ٱلرَّحِيم', transliteration: 'ar-Raḥīm', meaning: 'The Especially Merciful' },
      { arabic: 'رَحْمَة', transliteration: 'raḥmah', meaning: 'Mercy, grace, tender blessing' },
      { arabic: 'أَرْحَام', transliteration: 'arḥām', meaning: 'Wombs, ties of kinship' },
    ],
  },
  ربب: {
    rootCompact: 'ربب',
    rootSpaced: 'ر - ب - ب',
    transliteration: 'r-b-b',
    coreConcept: 'Lord, Nurturer, Sustainer, One who brings things stage by stage to perfection',
    deepMeaning:
      'Rabb is far richer than a distant "owner." Rooted in tarbiyah, it signifies the Master who creates, feeds, educates, protects, and steadily develops every creature from state to state until it reaches its intended maturity.',
    derivatives: [
      { arabic: 'رَبّ', transliteration: 'Rabb', meaning: 'Lord, Cherisher, Sustainer' },
      { arabic: 'رَبَّانِيِّين', transliteration: 'rabbāniyyīn', meaning: 'Godly scholars devoted to the Lord' },
      { arabic: 'رِبِّيُّون', transliteration: 'ribbiyyūn', meaning: 'Multitudes of devoted followers' },
    ],
  },
  حمد: {
    rootCompact: 'حمد',
    rootSpaced: 'ح - م - د',
    transliteration: 'ḥ-m-d',
    coreConcept: 'Praising with love, admiration, and heartfelt gratitude',
    deepMeaning:
      'Unlike shukr (which is gratitude for a favor received) or madḥ (which can be empty flattery), ḥamd combines joyful recognition of innate excellence with sincere love and thankfulness. Thus Al-ḥamdu lillāh encompasses all praise at all times.',
    derivatives: [
      { arabic: 'ٱلْحَمْد', transliteration: 'al-ḥamd', meaning: 'All loving praise & gratitude' },
      { arabic: 'مُحَمَّد', transliteration: 'Muḥammad', meaning: 'The Constantly Praised One (ﷺ)' },
      { arabic: 'مَحْمُود', transliteration: 'maḥmūd', meaning: 'Praiseworthy, honored station' },
    ],
  },
  عبد: {
    rootCompact: 'عبد',
    rootSpaced: 'ع - ب - د',
    transliteration: 'ʿ-b-d',
    coreConcept: 'Humble submission, loving servitude, devotion, worship',
    deepMeaning:
      'Rooted in smoothing a path until it yields effortlessly. In the Qur’an, ʿibādah is not cold servitude under coercion; it is willing humility fused with supreme love and reverence before Allah alone—freeing the soul from slavery to ego or creation.',
    derivatives: [
      { arabic: 'نَعْبُدُ', transliteration: 'naʿbudu', meaning: 'We worship / devote ourselves' },
      { arabic: 'عَبْد', transliteration: 'ʿabd', meaning: 'Devoted servant of Allah' },
      { arabic: 'عِبَادَة', transliteration: 'ʿibādah', meaning: 'Act of worship and obedience' },
    ],
  },
  عون: {
    rootCompact: 'عون',
    rootSpaced: 'ع - و - ن',
    transliteration: 'ʿ-w-n',
    coreConcept: 'Assistance, rescue, strengthening aid',
    deepMeaning:
      'Form X (nastaʿīn) adds the sense of earnestly seeking help out of recognized dependence. Paired after naʿbudu, it teaches that even sincere worship itself requires Allah’s empowering aid.',
    derivatives: [
      { arabic: 'نَسْتَعِين', transliteration: 'nastaʿīn', meaning: 'We seek help and strength' },
      { arabic: 'تَعَاوَنُوا', transliteration: 'taʿāwanū', meaning: 'Cooperate / help one another' },
    ],
  },
  ملك: {
    rootCompact: 'ملك',
    rootSpaced: 'م - ل - ك',
    transliteration: 'm-l-k',
    coreConcept: 'Sovereignty, rightful ownership, royal dominion, authority',
    deepMeaning:
      'Encompasses both Mālik (Absolute Owner who holds full property right) and Malik (Sovereign King who commands and decrees). On the Day of Judgment, every borrowed human possession fades, leaving Allah’s sole sovereignty.',
    derivatives: [
      { arabic: 'مَٰلِك', transliteration: 'Mālik', meaning: 'Sovereign Owner & Master' },
      { arabic: 'ٱلْمُلْك', transliteration: 'al-mulk', meaning: 'Dominion, kingdom, sovereignty' },
      { arabic: 'مَلَائِكَة', transliteration: 'malāʾikah', meaning: 'Angels (messengers of the King)' },
    ],
  },
  دين: {
    rootCompact: 'دين',
    rootSpaced: 'د - ي - ن',
    transliteration: 'd-y-n',
    coreConcept: 'Recompense, judgment, debt/accountability, lived way of faith',
    deepMeaning:
      'In classical Arabic, dayn is a debt owed and dīn is the full settling of accounts—as well as complete submission to divine law. In Yawm ad-Dīn, it denotes the Day when every deed receives its exact moral recompense.',
    derivatives: [
      { arabic: 'ٱلدِّين', transliteration: 'ad-dīn', meaning: 'Recompense / religion / way of life' },
      { arabic: 'تَدَايَنتُم', transliteration: 'tadāyantum', meaning: 'Contract a debt among yourselves' },
    ],
  },
  يوم: {
    rootCompact: 'يوم',
    rootSpaced: 'ي - و - م',
    transliteration: 'y-w-m',
    coreConcept: 'Day, distinct era, appointed moment or epoch',
    deepMeaning:
      'Used for a solar day as well as a monumental cosmic period or turning point (such as Yawm al-Qiyāmah or Yawm al-Furqān).',
    derivatives: [
      { arabic: 'يَوْم', transliteration: 'yawm', meaning: 'Day / appointed era' },
      { arabic: 'ٱلْيَوْم', transliteration: 'al-yawm', meaning: 'Today / This Day' },
      { arabic: 'أَيَّام', transliteration: 'ayyām', meaning: 'Days / seasons of history' },
    ],
  },
  علم: {
    rootCompact: 'علم',
    rootSpaced: 'ع - ل - م',
    transliteration: 'ʿ-l-m',
    coreConcept: 'Knowledge, signpost, certainty, knowing worlds of creation',
    deepMeaning:
      'From ʿalam (a distinct mark or banner by which something is known). ʿĀlamīn denotes all distinct realms of creation—angels, humanity, jinn, galaxies—each acting as a clear sign pointing back to its Creator.',
    derivatives: [
      { arabic: 'ٱلْعَٰلَمِين', transliteration: 'al-ʿālamīn', meaning: 'All worlds and realms of creation' },
      { arabic: 'عِلْم', transliteration: 'ʿilm', meaning: 'Certain knowledge' },
      { arabic: 'عَلِيم', transliteration: 'ʿAlīm', meaning: 'All-Knowing' },
    ],
  },
  هدي: {
    rootCompact: 'هدي',
    rootSpaced: 'ه - د - ي',
    transliteration: 'h-d-y',
    coreConcept: 'Gentle, loving guidance; leading toward the right goal like a gift',
    deepMeaning:
      'Shares the same root as hadiyyah (a cherished gift). Hidāyah is not harsh pushing; it is illuminating the path gently so the traveler walks cleanly toward safety and fulfillment.',
    derivatives: [
      { arabic: 'ٱهْدِنَا', transliteration: 'ihdinā', meaning: 'Guide us gently & keep us steadfast' },
      { arabic: 'هُدًى', transliteration: 'hudan', meaning: 'Guidance, light' },
      { arabic: 'مُهْتَدُون', transliteration: 'muhtadūn', meaning: 'Those rightly guided' },
    ],
  },
  صرط: {
    rootCompact: 'صرط',
    rootSpaced: 'ص - ر - ط',
    transliteration: 'ṣ-r-ṭ',
    coreConcept: 'A wide, unmistakable, straight royal highway',
    deepMeaning:
      'Unlike sabīl (a footpath) or ṭarīq (a general track), ṣirāṭ signifies a broad, direct highway that carries travelers smoothly without crooked detours.',
    derivatives: [
      { arabic: 'ٱلصِّرَٰط', transliteration: 'aṣ-ṣirāṭ', meaning: 'The clear, straight highway' },
    ],
  },
  قوم: {
    rootCompact: 'قوم',
    rootSpaced: 'ق - و - م',
    transliteration: 'q-w-m',
    coreConcept: 'Standing upright, balance, steadfastness, straightness, community',
    deepMeaning:
      'Signifies rising upright without leaning left or right. Al-Qayyūm is the One who stands entirely by Himself and holds every atom upright. Mustaqīm (Form X) is what stands firmly balanced and straight.',
    derivatives: [
      { arabic: 'ٱلْمُسْتَقِيم', transliteration: 'al-mustaqīm', meaning: 'The upright, balanced, straight path' },
      { arabic: 'ٱلْقَيُّوم', transliteration: 'al-Qayyūm', meaning: 'The Self-Subsisting Sustainer' },
      { arabic: 'يُقِيمُون', transliteration: 'yuqīmūn', meaning: 'They establish steadfastly' },
      { arabic: 'قَوْم', transliteration: 'qawm', meaning: 'A people / community standing together' },
    ],
  },
  نعم: {
    rootCompact: 'نعم',
    rootSpaced: 'ن - ع - م',
    transliteration: 'n-ʿ-m',
    coreConcept: 'Softness, ease, delight, spiritual & worldly favor/blessing',
    deepMeaning:
      'Denotes gentle ease, peace, and flourishing blessing. Anʿamta refers to Allah’s crowning favor upon the prophets and truthful—guiding hearts to serenity and gratitude.',
    derivatives: [
      { arabic: 'أَنْعَمْتَ', transliteration: 'anʿamta', meaning: 'You bestowed gracious favor' },
      { arabic: 'نِعْمَة', transliteration: 'niʿmah', meaning: 'Blessing, grace' },
      { arabic: 'نَعِيم', transliteration: 'naʿīm', meaning: 'Everlasting bliss' },
    ],
  },
  غضب: {
    rootCompact: 'غضب',
    rootSpaced: 'غ - ض - ب',
    transliteration: 'ġ-ḍ-b',
    coreConcept: 'Stern displeasure, righteous wrath against stubborn rebellion',
    deepMeaning:
      'In the Qur’an, Allah’s wrath is never capricious human anger; it is His just rejection of willful arrogance when truth has been clearly recognized yet knowingly defied.',
    derivatives: [
      { arabic: 'ٱلْمَغْضُوب', transliteration: 'al-maġḍūb', meaning: 'Those who incurred divine displeasure' },
      { arabic: 'غَضَب', transliteration: 'ġaḍab', meaning: 'Anger, wrath' },
    ],
  },
  ضلل: {
    rootCompact: 'ضلل',
    rootSpaced: 'ض - ل - ل',
    transliteration: 'ḍ-l-l',
    coreConcept: 'Losing the way, wandering off-course, perplexity',
    deepMeaning:
      'Originally used for a traveler losing footprints in the desert. Spiritually, it describes drifting away from authentic truth into confusion or misdirected devotion.',
    derivatives: [
      { arabic: 'ٱلضَّآلِّين', transliteration: 'aḍ-ḍāllīn', meaning: 'Those who have gone astray' },
      { arabic: 'ضَلَٰل', transliteration: 'ḍalāl', meaning: 'Astray / clear error' },
    ],
  },
  سمو: {
    rootCompact: 'سمو',
    rootSpaced: 'س - م - و',
    transliteration: 's-m-w',
    coreConcept: 'Loftiness, height, prominence, mark/name, sky/heavens',
    deepMeaning:
      'Most classical linguists trace ism ("name") to sumuww (being elevated and made visible/known above others) — the exact same root as samāʾ (heaven/sky)! A name elevates a reality into recognition.',
    derivatives: [
      { arabic: 'بِسْمِ', transliteration: 'bismi', meaning: 'In the name of' },
      { arabic: 'ٱلسَّمَٰوَٰت', transliteration: 'as-samāwāt', meaning: 'The lofty heavens' },
      { arabic: 'ٱسْم', transliteration: 'ism', meaning: 'Name / title' },
    ],
  },
  كتب: {
    rootCompact: 'كتب',
    rootSpaced: 'ك - ت - ب',
    transliteration: 'k-t-b',
    coreConcept: 'Joining together, inscribing, decreeing, scripture',
    deepMeaning:
      'Originally meant stitching leather pieces tightly together, then gathering letters into writing. Kitāb signifies an authoritative, unified Scripture and binding divine decree.',
    derivatives: [
      { arabic: 'ٱلْكِتَٰب', transliteration: 'al-kitāb', meaning: 'The Book / Scripture' },
      { arabic: 'كُتِبَ', transliteration: 'kutiba', meaning: 'It has been prescribed/decreed' },
      { arabic: 'كُتُب', transliteration: 'kutub', meaning: 'Revealed Scriptures' },
    ],
  },
  ريب: {
    rootCompact: 'ريب',
    rootSpaced: 'ر - ي - ب',
    transliteration: 'r-y-b',
    coreConcept: 'Troubling suspicion, anxious doubt, unease of heart',
    deepMeaning:
      'Stronger than mere intellectual question (shakk): rayb carries restless suspicion and inner disturbance. Lā rayba fīh proclaims the Qur’an carries zero defect or grounds for anxiety.',
    derivatives: [
      { arabic: 'رَيْب', transliteration: 'rayb', meaning: 'Restless doubt or suspicion' },
      { arabic: 'مُرِيب', transliteration: 'murīb', meaning: 'Disquieting, casting doubt' },
    ],
  },
  وقي: {
    rootCompact: 'وقي',
    rootSpaced: 'و - ق - ي',
    transliteration: 'w-q-y',
    coreConcept: 'Shielding, protective mindfulness, guarding against harm',
    deepMeaning:
      'Taqwā is placing a shield of conscious awareness between your soul and what harms it spiritually. A muttaqī walks carefully as though avoiding thorns, guarded by reverence for Allah.',
    derivatives: [
      { arabic: 'لِلْمُتَّقِين', transliteration: 'lil-muttaqīn', meaning: 'For the God-conscious' },
      { arabic: 'تَقْوَىٰ', transliteration: 'taqwā', meaning: 'Protective God-consciousness' },
      { arabic: 'قِنَا', transliteration: 'qinā', meaning: 'Shield / protect us' },
    ],
  },
  امن: {
    rootCompact: 'امن',
    rootSpaced: 'أ - م - ن',
    transliteration: 'ʾ-m-n',
    coreConcept: 'Inner safety, trust, serenity, faithful conviction',
    deepMeaning:
      'Īmān is not blind guesswork; it shares its root with amn (safety/peace) and amānah (trustworthiness). Believing in Allah grants the heart sanctuary from fear and anchors it in eternal truth.',
    derivatives: [
      { arabic: 'يُؤْمِنُون', transliteration: 'yuʾminūn', meaning: 'They firmly believe' },
      { arabic: 'إِيمَٰن', transliteration: 'īmān', meaning: 'Faith, conviction, inner peace' },
      { arabic: 'أَمَانَة', transliteration: 'amānah', meaning: 'Sacred trust' },
      { arabic: 'ٱلْمُؤْمِن', transliteration: 'al-Muʾmin', meaning: 'The Granter of Security' },
    ],
  },
  غيب: {
    rootCompact: 'غيب',
    rootSpaced: 'غ - ي - ب',
    transliteration: 'ġ-y-b',
    coreConcept: 'Hidden from sensory sight, the Unseen realm',
    deepMeaning:
      'Denotes reality beyond ordinary human senses—Allah, angels, paradise, the soul, and future destiny—which revelation unveils to faithful reason.',
    derivatives: [
      { arabic: 'ٱلْغَيْب', transliteration: 'al-ġayb', meaning: 'The Unseen' },
      { arabic: 'غَيْبًا', transliteration: 'ġayban', meaning: 'In secret / unseen' },
    ],
  },
  صلو: {
    rootCompact: 'صلو',
    rootSpaced: 'ص - ل - و',
    transliteration: 'ṣ-l-w',
    coreConcept: 'Turning toward, close connection, prayer, blessing',
    deepMeaning:
      'Ṣalāh establishes an intimate daily bridge between the servant and the Creator. From Allah, ṣalāh means enveloping a servant with mercy and praise; from believers, it is devotion and prayer.',
    derivatives: [
      { arabic: 'ٱلصَّلَوٰة', transliteration: 'aṣ-ṣalāh', meaning: 'The ritual prayer / connection' },
      { arabic: 'يُصَلُّون', transliteration: 'yuṣallūn', meaning: 'They pray / send blessings' },
    ],
  },
  زكو: {
    rootCompact: 'زكو',
    rootSpaced: 'ز - ك - و',
    transliteration: 'z-k-w',
    coreConcept: 'Purification, flourishing growth, moral cleanliness',
    deepMeaning:
      'Zakāh simultaneously means cleansing (removing greed and impurity) and flourishing increase. Giving purified wealth causes both society and the giver’s soul to grow.',
    derivatives: [
      { arabic: 'ٱلزَّكَوٰة', transliteration: 'az-zakāh', meaning: 'Purifying charity' },
      { arabic: 'زَكَّىٰهَا', transliteration: 'zakkāhā', meaning: 'Purified and elevated it' },
    ],
  },
  نفق: {
    rootCompact: 'نفق',
    rootSpaced: 'ن - ف - ق',
    transliteration: 'n-f-q',
    coreConcept: 'Channeling out, spending freely (or secretly tunneling/hypocrisy)',
    deepMeaning:
      'Carries the imagery of an exit passage: infāq channels sustenance outward in charity to others, whereas nifāq (hypocrisy) hides behind a double exit tunnel.',
    derivatives: [
      { arabic: 'يُنفِقُون', transliteration: 'yunfiqūn', meaning: 'They spend in charity' },
      { arabic: 'مُنَٰفِقُون', transliteration: 'munāfiqūn', meaning: 'Hypocrites' },
    ],
  },
  رزق: {
    rootCompact: 'رزق',
    rootSpaced: 'ر - ز - ق',
    transliteration: 'r-z-q',
    coreConcept: 'Sustenance, steady daily provision (material & spiritual)',
    deepMeaning:
      'Everything beneficial Allah provides so a creature can live and flourish—wealth, food, health, knowledge, faith, and righteous companionship.',
    derivatives: [
      { arabic: 'رَزَقْنَٰهُم', transliteration: 'razaqnāhum', meaning: 'We provided for them' },
      { arabic: 'ٱلرَّزَّاق', transliteration: 'ar-Razzāq', meaning: 'The Constant Provider' },
      { arabic: 'رِزْق', transliteration: 'rizq', meaning: 'Provision, blessing' },
    ],
  },
  نزل: {
    rootCompact: 'نزل',
    rootSpaced: 'ن - ز - ل',
    transliteration: 'n-z-l',
    coreConcept: 'Descending from a lofty realm, sending revelation stage by stage',
    deepMeaning:
      'Nazzala (Form II) denotes gradual, tailored revelation sent down over 23 years as situations unfolded, while anzala (Form IV) denotes sending down whole or decisively.',
    derivatives: [
      { arabic: 'أُنزِلَ', transliteration: 'unzila', meaning: 'Was revealed / sent down' },
      { arabic: 'تَنزِيل', transliteration: 'tanzīl', meaning: 'Gradual revelation' },
    ],
  },
  يقن: {
    rootCompact: 'يقن',
    rootSpaced: 'ي - ق - ن',
    transliteration: 'y-q-n',
    coreConcept: 'Settled water, serene unshakeable certainty',
    deepMeaning:
      'Used of clear water resting calmly in a basin after agitation settles. Yaqīn is crystal-clear certainty free from inner restlessness.',
    derivatives: [
      { arabic: 'يُوقِنُون', transliteration: 'yūqinūn', meaning: 'They are firmly certain' },
      { arabic: 'يَقِين', transliteration: 'yaqīn', meaning: 'Unshakeable certainty' },
    ],
  },
  فلح: {
    rootCompact: 'فلح',
    rootSpaced: 'ف - ل - ح',
    transliteration: 'f-l-ḥ',
    coreConcept: 'Splitting earth to sow seed, lasting harvest and true success',
    deepMeaning:
      'Originally describes a farmer tilling soil so seeds burst into fruit. Mufliḥūn are those whose lifelong toil bears lasting spiritual triumph in both worlds.',
    derivatives: [
      { arabic: 'ٱلْمُفْلِحُون', transliteration: 'al-mufliḥūn', meaning: 'The truly successful' },
      { arabic: 'فَلَاح', transliteration: 'falāḥ', meaning: 'Lasting prosperity & salvation' },
    ],
  },
  كفر: {
    rootCompact: 'كفر',
    rootSpaced: 'ك - ف - ر',
    transliteration: 'k-f-r',
    coreConcept: 'Covering over, burying (like a seed), ungrateful concealment of truth',
    deepMeaning:
      'Originally meant covering something up; a farmer was called kāfir for burying seeds under soil. Spiritually, kufr is burying the obvious signs of God beneath ingratitude or denial.',
    derivatives: [
      { arabic: 'كَفَرُوا', transliteration: 'kafarū', meaning: 'They disbelieved / covered truth' },
      { arabic: 'كُفْر', transliteration: 'kufr', meaning: 'Disbelief / ingratitude' },
      { arabic: 'كَفَّارَة', transliteration: 'kaffārah', meaning: 'Expiation (covering sin)' },
    ],
  },
  قلب: {
    rootCompact: 'قلب',
    rootSpaced: 'ق - ل - ب',
    transliteration: 'q-l-b',
    coreConcept: 'Turning over, the spiritual heart that turns and feels',
    deepMeaning:
      'Named qalb because it continually turns (yataqallab) between states of joy, fear, heedlessness, and remembrance. It is the seat of spiritual insight.',
    derivatives: [
      { arabic: 'قُلُوبِ', transliteration: 'qulūb', meaning: 'Hearts' },
      { arabic: 'تَقَلُّب', transliteration: 'taqallub', meaning: 'Turning / fluctuation' },
    ],
  },
  سمع: {
    rootCompact: 'سمع',
    rootSpaced: 'س - م - ع',
    transliteration: 's-m-ʿ',
    coreConcept: 'Hearing attentively, listening with understanding and obedience',
    deepMeaning:
      'In the Qur’an, true hearing means letting divine truth enter and move the conscience—not merely sound vibrating in the ear.',
    derivatives: [
      { arabic: 'سَمْعِ', transliteration: 'samʿ', meaning: 'Hearing / faculty of listening' },
      { arabic: 'ٱلسَّمِيع', transliteration: 'as-Samīʿ', meaning: 'The All-Hearing' },
    ],
  },
  بصر: {
    rootCompact: 'بصر',
    rootSpaced: 'ب - ص - ر',
    transliteration: 'b-ṣ-r',
    coreConcept: 'Eyesight, inner clarity, spiritual discernment',
    deepMeaning:
      'Covers both physical sight (baṣar) and penetrating wisdom of the heart (baṣīrah).',
    derivatives: [
      { arabic: 'أَبْصَٰرِ', transliteration: 'abṣār', meaning: 'Eyes / vision' },
      { arabic: 'ٱلْبَصِير', transliteration: 'al-Baṣīr', meaning: 'The All-Seeing' },
    ],
  },
  عذب: {
    rootCompact: 'عذب',
    rootSpaced: 'ع - ذ - ب',
    transliteration: 'ʿ-ḏ-b',
    coreConcept: 'Painful punishment (from withholding comfort) OR pure sweet water',
    deepMeaning:
      'Depending on context: ʿadhāb is severe chastisement that cuts off ease, while ʿadhb furāt describes sweet, refreshing water.',
    derivatives: [
      { arabic: 'عَذَاب', transliteration: 'ʿadhāb', meaning: 'Severe punishment / torment' },
      { arabic: 'عَذْب', transliteration: 'ʿadhb', meaning: 'Sweet, pure water' },
    ],
  },
  صلح: {
    rootCompact: 'صلح',
    rootSpaced: 'ص - ل - ح',
    transliteration: 'ṣ-l-ḥ',
    coreConcept: 'Wholeness, sound goodness, peace-making, putting things right',
    deepMeaning:
      'The opposite of fasād (corruption/decay). Ṣāliḥāt are deeds that mend, heal, nourish, and restore harmony in heart and society.',
    derivatives: [
      { arabic: 'ٱلصَّٰلِحَٰت', transliteration: 'aṣ-ṣāliḥāt', meaning: 'Righteous, constructive deeds' },
      { arabic: 'مُصْلِحُون', transliteration: 'muṣliḥūn', meaning: 'Peacemakers / reformers' },
    ],
  },
  فسد: {
    rootCompact: 'فسد',
    rootSpaced: 'ف - س - د',
    transliteration: 'f-s-d',
    coreConcept: 'Spoilage, corruption, breaking harmony on earth',
    deepMeaning:
      'Describes anything stepping outside balanced order into ruin, injustice, oppression, or moral decay.',
    derivatives: [
      { arabic: 'تُفْسِدُوا', transliteration: 'tufsidū', meaning: 'Spread corruption' },
      { arabic: 'ٱلْمُفْسِدُون', transliteration: 'al-mufsidūn', meaning: 'Corrupters / destroyers of order' },
    ],
  },
  صدق: {
    rootCompact: 'صدق',
    rootSpaced: 'ص - د - ق',
    transliteration: 'ṣ-d-q',
    coreConcept: 'Firm truthfulness where tongue, heart, and action align',
    deepMeaning:
      'Rooted in hardness/firmness (like a straight lance). Ṣidq is unwavering truth; ṣadaqah is charity proving the truthfulness of faith.',
    derivatives: [
      { arabic: 'ٱلصَّٰدِقِين', transliteration: 'aṣ-ṣādiqīn', meaning: 'The truthful' },
      { arabic: 'صَدَقَة', transliteration: 'ṣadaqah', meaning: 'Voluntary charity' },
    ],
  },
  كذب: {
    rootCompact: 'كذب',
    rootSpaced: 'ك - ذ - ب',
    transliteration: 'k-ḏ-b',
    coreConcept: 'Falsehood, lying, denying undeniable truth',
    deepMeaning:
      'Form I (kadhaba) means telling a lie; Form II (kadhdhaba) means actively accusing truth of being false and rejecting revelation.',
    derivatives: [
      { arabic: 'يَكْذِبُون', transliteration: 'yakdhibūn', meaning: 'They tell lies' },
      { arabic: 'كَذَّبُوا', transliteration: 'kadhdhabū', meaning: 'They rejected/denied truth' },
    ],
  },
  خلق: {
    rootCompact: 'خلق',
    rootSpaced: 'خ - ل - ق',
    transliteration: 'ḫ-l-q',
    coreConcept: 'Measuring out, shaping from nothing, creation, inner character',
    deepMeaning:
      'Signifies designing and bringing into existence with exact proportion and wisdom. Khuluq shares the root, representing one’s inner moral constitution.',
    derivatives: [
      { arabic: 'خَلَقَ', transliteration: 'ḫalaqa', meaning: 'He created with design' },
      { arabic: 'ٱلْخَٰلِق', transliteration: 'al-Ḫāliq', meaning: 'The Creator' },
      { arabic: 'خُلُق', transliteration: 'ḫuluq', meaning: 'Moral character' },
    ],
  },
  عظم: {
    rootCompact: 'عظم',
    rootSpaced: 'ع - ظ - م',
    transliteration: 'ʿ-ẓ-m',
    coreConcept: 'Bone/structural strength, immense majesty, grandeur',
    deepMeaning:
      'Related to ʿaẓm (bone—what gives structural might). ʿAẓīm expresses awe-inspiring greatness beyond human measure.',
    derivatives: [
      { arabic: 'عَظِيم', transliteration: 'ʿaẓīm', meaning: 'Immense, magnificent' },
      { arabic: 'ٱلْعَظِيم', transliteration: 'al-ʿAẓīm', meaning: 'The Most Great' },
    ],
  },
  سبح: {
    rootCompact: 'سبح',
    rootSpaced: 'س - ب - ح',
    transliteration: 's-b-ḥ',
    coreConcept: 'Gliding swiftly/swimming, declaring Allah far above every flaw',
    deepMeaning:
      'Originally meant swimming rapidly or floating effortlessly through water/space. Tasbīḥ (SubḥānAllāh) declares Allah infinitely transcendent above weakness, partners, or imperfection.',
    derivatives: [
      { arabic: 'سُبْحَٰنَ', transliteration: 'subḥāna', meaning: 'Exalted above all imperfection' },
      { arabic: 'يُسَبِّح', transliteration: 'yusabbiḥ', meaning: 'Glorifies / orbits' },
    ],
  },
  حكم: {
    rootCompact: 'حكم',
    rootSpaced: 'ح - ك - م',
    transliteration: 'ḥ-k-m',
    coreConcept: 'Restraining bit of a horse, sound wisdom, decisive justice',
    deepMeaning:
      'Originally referred to the bridle keeping a steed steady on course. Ḥikmah is wisdom that places everything in its rightful place and prevents harm.',
    derivatives: [
      { arabic: 'ٱلْحَكِيم', transliteration: 'al-Ḥakīm', meaning: 'The All-Wise' },
      { arabic: 'حِكْمَة', transliteration: 'ḥikmah', meaning: 'Deep wisdom' },
      { arabic: 'يَحْكُم', transliteration: 'yaḥkum', meaning: 'He judges / rules' },
    ],
  },
  صبر: {
    rootCompact: 'صبر',
    rootSpaced: 'ص - ب - ر',
    transliteration: 'ṣ-b-r',
    coreConcept: 'Binding fast, dignified endurance, steady perseverance',
    deepMeaning:
      'Far from passive defeat, ṣabr is holding the heart steady against panic, despair, or haste—both in hardship and in keeping steadfast obedience.',
    derivatives: [
      { arabic: 'ٱلصَّبْر', transliteration: 'aṣ-ṣabr', meaning: 'Steadfast patience' },
      { arabic: 'ٱلصَّٰبِرِين', transliteration: 'aṣ-ṣābirīn', meaning: 'The patient and steadfast' },
    ],
  },
  شكر: {
    rootCompact: 'شكر',
    rootSpaced: 'ش - ك - ر',
    transliteration: 'š-k-r',
    coreConcept: 'Revealing abundance, overflowing gratitude expressed in deeds',
    deepMeaning:
      'Used of a pasture that visibly flourishes after rain. Shukr is making Allah’s blessings visible through thankful praise and good use of His gifts.',
    derivatives: [
      { arabic: 'تَشْكُرُون', transliteration: 'taškurūn', meaning: 'You show gratitude' },
      { arabic: 'ٱلشَّكُور', transliteration: 'aš-Šakūr', meaning: 'The Most Appreciative' },
    ],
  },
  غفر: {
    rootCompact: 'غفر',
    rootSpaced: 'غ - ف - ر',
    transliteration: 'ġ-f-r',
    coreConcept: 'Protective covering (like a helmet), forgiving and shielding from blame',
    deepMeaning:
      'Rooted in mighfar (iron helmet protecting the head). Allah’s maghfirah both conceals a believer’s sin and shields them from its painful consequence.',
    derivatives: [
      { arabic: 'غَفُور', transliteration: 'Ġafūr', meaning: 'Ever-Forgiving' },
      { arabic: 'مَغْفِرَة', transliteration: 'maġfirah', meaning: 'Protective forgiveness' },
      { arabic: 'ٱسْتَغْفِرُوا', transliteration: 'istaġfirū', meaning: 'Seek forgiveness' },
    ],
  },
  توب: {
    rootCompact: 'توب',
    rootSpaced: 'ت - و - ب',
    transliteration: 't-w-b',
    coreConcept: 'Turning back homeward, sincere repentance & Allah turning in mercy',
    deepMeaning:
      'Tawbah is a two-way turning: the servant turns away from sin back to Allah, and Allah (At-Tawwāb) continually turns back to accept and heal the servant.',
    derivatives: [
      { arabic: 'تُوبُوا', transliteration: 'tūbū', meaning: 'Turn in repentance' },
      { arabic: 'ٱلتَّوَّاب', transliteration: 'at-Tawwāb', meaning: 'The Accepter of Repentance' },
    ],
  },
  ذكر: {
    rootCompact: 'ذكر',
    rootSpaced: 'ذ - ك - ر',
    transliteration: 'ḏ-k-r',
    coreConcept: 'Mindful remembrance, keeping alive in consciousness, reminder',
    deepMeaning:
      'More than lip-service memory: dhikr is making divine truth vividly present in heart, tongue, and action. Hence the Qur’an itself is called Adh-Dhikr.',
    derivatives: [
      { arabic: 'ذِكْر', transliteration: 'ḏikr', meaning: 'Remembrance / Reminder' },
      { arabic: 'ٱذْكُرُوا', transliteration: 'uḏkurū', meaning: 'Remember mindfully' },
    ],
  },
  نور: {
    rootCompact: 'نور',
    rootSpaced: 'ن - و - ر',
    transliteration: 'n-w-r',
    coreConcept: 'Radiant, guiding light that reveals without burning',
    deepMeaning:
      'Contrasted with nār (fire, which carries heat and smoke). Nūr is pure illumination—revelation, faith, and guidance allowing the traveler to see clearly.',
    derivatives: [
      { arabic: 'نُور', transliteration: 'nūr', meaning: 'Radiant light' },
      { arabic: 'مُنِير', transliteration: 'munīr', meaning: 'Illuminating' },
    ],
  },
  حقق: {
    rootCompact: 'حقق',
    rootSpaced: 'ح - ق - ق',
    transliteration: 'ḥ-q-q',
    coreConcept: 'Solid reality, undeniable truth, rightful due, certainty',
    deepMeaning:
      'Al-Ḥaqq denotes enduring Reality that never fades or lies—both Allah Himself, revealed truth, and every rightful obligation.',
    derivatives: [
      { arabic: 'ٱلْحَقّ', transliteration: 'al-ḥaqq', meaning: 'The Truth / Absolute Reality' },
      { arabic: 'حَقًّا', transliteration: 'ḥaqqan', meaning: 'Truly, rightfully' },
    ],
  },
  سلم: {
    rootCompact: 'سلم',
    rootSpaced: 'س - ل - م',
    transliteration: 's-l-m',
    coreConcept: 'Wholeness, soundness, safety, peaceful surrender to Allah',
    deepMeaning:
      'Islām, Salām (peace), and Muslim all spring from this single root: a heart free from inner fracture and hostility, whole through peaceful surrender to God.',
    derivatives: [
      { arabic: 'سَلَٰم', transliteration: 'salām', meaning: 'Peace & wholeness' },
      { arabic: 'ٱلْإِسْلَٰم', transliteration: 'al-Islām', meaning: 'Peaceful submission to Allah' },
      { arabic: 'مُسْلِمُون', transliteration: 'muslimūn', meaning: 'Those who surrender in peace' },
    ],
  },
  نفس: {
    rootCompact: 'نفس',
    rootSpaced: 'ن - ف - س',
    transliteration: 'n-f-s',
    coreConcept: 'Breath, living soul, self, inner psyche',
    deepMeaning:
      'Derived from nafas (breath of life). Nafs represents the living human self—capable of base desires, self-reproach, or serene peace (nafs muṭmaʾinnah).',
    derivatives: [
      { arabic: 'نَفْس', transliteration: 'nafs', meaning: 'Soul, self, person' },
      { arabic: 'أَنفُسِهِم', transliteration: 'anfusihim', meaning: 'Themselves' },
    ],
  },
  سمو_سما: {
    rootCompact: 'سمو_سما',
    rootSpaced: 'س - م - و',
    transliteration: 's-m-w',
    coreConcept: 'High canopy, skies, heavens',
    deepMeaning: 'Everything elevated overhead—atmospheric skies, galaxies, and the seven heavens.',
    derivatives: [
      { arabic: 'ٱلسَّمَآء', transliteration: 'as-samāʾ', meaning: 'The sky / heaven' },
      { arabic: 'ٱلسَّمَٰوَٰت', transliteration: 'as-samāwāt', meaning: 'The heavens' },
    ],
  },
  ارض: {
    rootCompact: 'ارض',
    rootSpaced: 'أ - ر - ض',
    transliteration: 'ʾ-r-ḍ',
    coreConcept: 'Earth, low-lying expanse, grounded home for humanity',
    deepMeaning:
      'Always appears in the singular al-arḍ in the Qur’an, paired against the plural as-samāwāt, emphasizing unity of our earthly stewardship.',
    derivatives: [
      { arabic: 'ٱلْأَرْض', transliteration: 'al-arḍ', meaning: 'The earth' },
    ],
  },
  حيي: {
    rootCompact: 'حيي',
    rootSpaced: 'ح - ي - ي',
    transliteration: 'ḥ-y-y',
    coreConcept: 'Vibrant life, vitality, modesty (ḥayāʾ), greeting of life',
    deepMeaning:
      'Al-Ḥayy is Allah’s eternal, unborrowed Life. Strikingly, ḥayāʾ (modesty/bashfulness) shares the root because spiritual sensitivity keeps the heart alive.',
    derivatives: [
      { arabic: 'ٱلْحَيّ', transliteration: 'al-Ḥayy', meaning: 'The Ever-Living' },
      { arabic: 'حَيَوٰة', transliteration: 'ḥayāh', meaning: 'Life' },
      { arabic: 'أَحْيَا', transliteration: 'aḥyā', meaning: 'He gave life' },
    ],
  },
  موت: {
    rootCompact: 'موت',
    rootSpaced: 'م - و - ت',
    transliteration: 'm-w-t',
    coreConcept: 'Stillness, departure of life, death, barrenness',
    deepMeaning:
      'Not total extinction in the Qur’an, but transition from earthly trial to the next stage of existence—and revival of dead soil mirrors human resurrection.',
    derivatives: [
      { arabic: 'ٱلْمَوْت', transliteration: 'al-mawt', meaning: 'Death' },
      { arabic: 'أَمْوَٰت', transliteration: 'amwāt', meaning: 'Lifeless / dead' },
    ],
  },
  قول: {
    rootCompact: 'قول',
    rootSpaced: 'ق - و - ل',
    transliteration: 'q-w-l',
    coreConcept: 'Speech, clear utterance, declaration',
    deepMeaning:
      'Qul ("Say!") appears over 300 times in the Qur’an, signaling direct divine instruction delivered to the Prophet (ﷺ) to proclaim openly.',
    derivatives: [
      { arabic: 'قُلْ', transliteration: 'qul', meaning: 'Say / Proclaim!' },
      { arabic: 'قَالُوا', transliteration: 'qālū', meaning: 'They said' },
      { arabic: 'قَوْل', transliteration: 'qawl', meaning: 'Speech / statement' },
    ],
  },
  كون: {
    rootCompact: 'كون',
    rootSpaced: 'ك - و - ن',
    transliteration: 'k-w-n',
    coreConcept: 'To be, come into existence, continuous state',
    deepMeaning:
      'Kāna for Allah does not imply past limitation ("was"), rather eternal continuity ("ever is"). Kun! ("Be!") expresses effortless divine creative command.',
    derivatives: [
      { arabic: 'كَانَ', transliteration: 'kāna', meaning: 'Ever is / was' },
      { arabic: 'كُن', transliteration: 'kun', meaning: 'Be!' },
      { arabic: 'يَكُون', transliteration: 'yakūn', meaning: 'It becomes / exists' },
    ],
  },
  علم_يعلم: {
    rootCompact: 'علم',
    rootSpaced: 'ع - ل - م',
    transliteration: 'ʿ-l-m',
    coreConcept: 'Knowing with clarity and certainty',
    deepMeaning: 'Comprehensive awareness of both outer appearances and hidden secrets.',
    derivatives: [{ arabic: 'يَعْلَمُ', transliteration: 'yaʿlamu', meaning: 'He knows' }],
  },
  عمل: {
    rootCompact: 'عمل',
    rootSpaced: 'ع - م - ل',
    transliteration: 'ʿ-m-l',
    coreConcept: 'Intentional action, striving deed, work',
    deepMeaning:
      'Unlike fiʿl (even unintended acts), ʿamal always implies purposeful, conscious human action weighed by intention.',
    derivatives: [
      { arabic: 'عَمِلُوا', transliteration: 'ʿamilū', meaning: 'They performed deeds' },
      { arabic: 'عَمَل', transliteration: 'ʿamal', meaning: 'Action, deed' },
    ],
  },
  احد: {
    rootCompact: 'احد',
    rootSpaced: 'أ - ح - د',
    transliteration: 'ʾ-ḥ-d',
    coreConcept: 'Absolute, indivisible uniqueness; One with no second or equal',
    deepMeaning:
      'Stronger than wāḥid ("one" in counting, which can be followed by "two"): Aḥad signifies absolute, incomparable Oneness that admits no parts, likeness, or partner.',
    derivatives: [
      { arabic: 'أَحَد', transliteration: 'Aḥad', meaning: 'Uniquely One' },
      { arabic: 'إِحْدَىٰ', transliteration: 'iḥdā', meaning: 'One of (fem.)' },
    ],
  },
  صمد: {
    rootCompact: 'صمد',
    rootSpaced: 'ص - م - د',
    transliteration: 'ṣ-m-d',
    coreConcept: 'Solid, self-sufficient Master to whom all turn in every need',
    deepMeaning:
      'Al-Ṣamad means both perfectly solid (free from hollowness/need) and the Supreme Sovereign to whom every creature instinctively turns for survival and rescue.',
    derivatives: [
      { arabic: 'ٱلصَّمَد', transliteration: 'aṣ-Ṣamad', meaning: 'The Eternal Refuge' },
    ],
  },
  ولد: {
    rootCompact: 'ولد',
    rootSpaced: 'و - ل - د',
    transliteration: 'w-l-d',
    coreConcept: 'Begetting, giving birth, offspring, parent',
    deepMeaning:
      'Denies biological origin or heirs for Allah, affirming He transcends creation, time, and dependency.',
    derivatives: [
      { arabic: 'يَلِدْ', transliteration: 'yalid', meaning: 'He begets' },
      { arabic: 'وَلَد', transliteration: 'walad', meaning: 'Child / offspring' },
    ],
  },
  كفأ: {
    rootCompact: 'كفأ',
    rootSpaced: 'ك - ف - أ',
    transliteration: 'k-f-ʾ',
    coreConcept: 'Equal peer, counterpart, match',
    deepMeaning:
      'Nothing in creation can stand beside Allah as an equal rival, peer, or match.',
    derivatives: [{ arabic: 'كُفُوًا', transliteration: 'kufuwan', meaning: 'Comparable equivalent' }],
  },
  فلق: {
    rootCompact: 'فلق',
    rootSpaced: 'ف - ل - ق',
    transliteration: 'f-l-q',
    coreConcept: 'Splitting cleanly open (like dawn breaking night or seed sprouting)',
    deepMeaning:
      'Refers vividly to daybreak tearing open night’s darkness—reminding the believer that Allah breaks open every dark hardship with light and relief.',
    derivatives: [
      { arabic: 'ٱلْفَلَق', transliteration: 'al-falaq', meaning: 'Daybreak' },
      { arabic: 'فَالِق', transliteration: 'fāliq', meaning: 'Splitter (of dawn & seed)' },
    ],
  },
  عوذ: {
    rootCompact: 'عوذ',
    rootSpaced: 'ع - و - ذ',
    transliteration: 'ʿ-w-ḏ',
    coreConcept: 'Clinging close to shelter, seeking immediate refuge & protection',
    deepMeaning:
      'Originally described a young gazelle pressing close to its mother for shelter. Aʿūdhu expresses running immediately into Allah’s protective stronghold.',
    derivatives: [{ arabic: 'أَعُوذُ', transliteration: 'aʿūdhu', meaning: 'I seek refuge' }],
  },
  شرر: {
    rootCompact: 'شرر',
    rootSpaced: 'ش - ر - ر',
    transliteration: 'š-r-r',
    coreConcept: 'Sparks of harm, evil, mischief',
    deepMeaning:
      'Harm, malice, or calamity—not created for its own sake, yet guarded against by turning to the Lord of all creatures.',
    derivatives: [{ arabic: 'شَرّ', transliteration: 'šarr', meaning: 'Harm / evil' }],
  },
  غسق: {
    rootCompact: 'غسق',
    rootSpaced: 'غ - س - ق',
    transliteration: 'ġ-s-q',
    coreConcept: 'Deep thickening darkness of nightfall',
    deepMeaning:
      'When night settles thickly, unseen dangers and anxieties stir—making evening dhikr and seeking refuge essential.',
    derivatives: [{ arabic: 'غَاسِق', transliteration: 'ġāsiq', meaning: 'Darkness as it settles' }],
  },
  حسد: {
    rootCompact: 'حسد',
    rootSpaced: 'ح - س - د',
    transliteration: 'ḥ-s-d',
    coreConcept: 'Envy that wishes another’s blessing removed',
    deepMeaning:
      'Unlike ghibṭah (healthy admiration wishing similar good for oneself without wanting the other to lose it), ḥasad desires the removal of another’s blessing.',
    derivatives: [{ arabic: 'حَاسِد', transliteration: 'ḥāsid', meaning: 'An envier' }],
  },
  اناس: {
    rootCompact: 'انس',
    rootSpaced: 'أ - ن - س',
    transliteration: 'ʾ-n-s',
    coreConcept: 'Humanity, companionship, warmth, forgetfulness',
    deepMeaning:
      'Ins and Nās highlight human beings’ social nature—finding comfort in companionship and needing constant reminders against forgetfulness.',
    derivatives: [
      { arabic: 'ٱلنَّاس', transliteration: 'an-nās', meaning: 'Mankind' },
      { arabic: 'ٱلْإِنسَٰن', transliteration: 'al-insān', meaning: 'The human being' },
    ],
  },
  وسوس: {
    rootCompact: 'وسوس',
    rootSpaced: 'و - س - و - س',
    transliteration: 'w-s-w-s',
    coreConcept: 'Faint, repetitive stealthy whispering (onomatopoeia)',
    deepMeaning:
      'A 4-letter reduplicated root (quadriliteral) whose very sound mimics quiet rustling whispers—repetitive doubts and temptations planted subtly in the chest.',
    derivatives: [{ arabic: 'ٱلْوَسْوَاس', transliteration: 'al-waswās', meaning: 'The persistent whisperer' }],
  },
  خنس: {
    rootCompact: 'خنس',
    rootSpaced: 'خ - ن - س',
    transliteration: 'ḫ-n-s',
    coreConcept: 'Shrinking back, retreating into hiding when confronted',
    deepMeaning:
      'Shows the weakness of the whisperer: bold when the heart forgets Allah, yet immediately shrinking away and fleeing the instant Allah is remembered.',
    derivatives: [{ arabic: 'ٱلْخَنَّاس', transliteration: 'al-ḫannās', meaning: 'Who retreats/hides upon remembrance' }],
  },
  صدر: {
    rootCompact: 'صدر',
    rootSpaced: 'ص - د - ر',
    transliteration: 'ṣ-d-r',
    coreConcept: 'Chest/breast, outer court surrounding the heart',
    deepMeaning:
      'In Qur’anic psychology, the ṣadr (chest) is the courtyard where whispers and passing thoughts knock before ever reaching the qalb (inner heart).',
    derivatives: [{ arabic: 'صُدُور', transliteration: 'ṣudūr', meaning: 'Chests / breasts' }],
  },
  جنن: {
    rootCompact: 'جنن',
    rootSpaced: 'ج - ن - ن',
    transliteration: 'ǧ-n-n',
    coreConcept: 'Concealed from view—lush hidden garden (Jannah) or unseen beings (Jinn)',
    deepMeaning:
      'Everything sharing this root shares "covering/concealment": Jannah is shaded so thickly by lush trees the ground is veiled; Jinn are concealed from human eyes.',
    derivatives: [
      { arabic: 'جَنَّة', transliteration: 'ǧannah', meaning: 'Paradise / lush garden' },
      { arabic: 'ٱلْجِنَّة', transliteration: 'al-ǧinnah', meaning: 'Unseen Jinn' },
    ],
  },
  كبر: {
    rootCompact: 'كبر',
    rootSpaced: 'ك - ب - ر',
    transliteration: 'k-b-r',
    coreConcept: 'Greatness, seniority, majesty (or human arrogance when misplaced)',
    deepMeaning:
      'Allāhu Akbar affirms Allah’s supreme greatness above all things; kibr in humans is falsely claiming greatness that belongs to the Creator alone.',
    derivatives: [
      { arabic: 'كَبِير', transliteration: 'kabīr', meaning: 'Great, immense' },
      { arabic: 'أَكْبَر', transliteration: 'akbar', meaning: 'Greater / Supreme' },
    ],
  },
  خير: {
    rootCompact: 'خير',
    rootSpaced: 'خ - ي - ر',
    transliteration: 'ḫ-y-r',
    coreConcept: 'Goodness, moral excellence, what is best and chosen',
    deepMeaning:
      'Encompasses everything truly beneficial in faith, character, wealth, and eternal outcome.',
    derivatives: [
      { arabic: 'خَيْر', transliteration: 'ḫayr', meaning: 'Goodness / better' },
      { arabic: 'ٱلْخَيْرَٰت', transliteration: 'al-ḫayrāt', meaning: 'Good deeds / blessings' },
    ],
  },
  عدل: {
    rootCompact: 'عدل',
    rootSpaced: 'ع - د - ل',
    transliteration: 'ʿ-d-l',
    coreConcept: 'Equity, balanced justice, fairness without bias',
    deepMeaning:
      'Balancing two sides equally so neither oppresses the other—commanded even toward adversaries.',
    derivatives: [
      { arabic: 'عَدْل', transliteration: 'ʿadl', meaning: 'Justice, equity' },
      { arabic: 'ٱعْدِلُوا', transliteration: 'iʿdilū', meaning: 'Be strictly just' },
    ],
  },
  ظلم: {
    rootCompact: 'ظلم',
    rootSpaced: 'ظ - ل - م',
    transliteration: 'ẓ-l-m',
    coreConcept: 'Darkness, placing something where it does not belong (injustice/oppression)',
    deepMeaning:
      'Both ẓulumāt (layers of darkness) and ẓulm (wrongdoing) come from this root—injustice is putting anything out of its rightful place, creating darkness.',
    derivatives: [
      { arabic: 'ظُلُمَٰت', transliteration: 'ẓulumāt', meaning: 'Depths of darkness' },
      { arabic: 'ٱلظَّٰلِمِين', transliteration: 'aẓ-ẓālimīn', meaning: 'Wrongdoers / oppressors' },
    ],
  },
  جعل: {
    rootCompact: 'جعل',
    rootSpaced: 'ج - ع - ل',
    transliteration: 'ǧ-ʿ-l',
    coreConcept: 'Appointing, shaping, assigning purpose or state',
    deepMeaning:
      'Often means transforming an existing thing into a new purposeful state (e.g., making earth a resting place).',
    derivatives: [{ arabic: 'جَعَلَ', transliteration: 'ǧaʿala', meaning: 'He made / appointed' }],
  },
  فكر: {
    rootCompact: 'فكر',
    rootSpaced: 'ف - ك - ر',
    transliteration: 'f-k-r',
    coreConcept: 'Deep reflective thinking, pondering signs to reach truth',
    deepMeaning:
      'Encouraged repeatedly by the Qur’an (yatafakkarūn) as an act of worship leading from creation to awe of the Creator.',
    derivatives: [{ arabic: 'يَتَفَكَّرُون', transliteration: 'yatafakkarūn', meaning: 'They deeply reflect' }],
  },
  عقل: {
    rootCompact: 'عقل',
    rootSpaced: 'ع - ق - ل',
    transliteration: 'ʿ-q-l',
    coreConcept: 'Tying firmly, restraining impulse with sound moral reason',
    deepMeaning:
      'Originally meant the hobble that keeps a camel steady. ʿAql in the Qur’an is active moral intelligence connecting truth to restraint and wise conduct.',
    derivatives: [{ arabic: 'يَعْقِلُون', transliteration: 'yaʿqilūn', meaning: 'They reason / understand' }],
  },
  بين: {
    rootCompact: 'بين',
    rootSpaced: 'ب - ي - ن',
    transliteration: 'b-y-n',
    coreConcept: 'Clarity, separating truth from confusion, clear evidence',
    deepMeaning:
      'Bayān and mubīn express unmistakable clarity—revelation made luminous so no seeker stays confused.',
    derivatives: [
      { arabic: 'مُبِين', transliteration: 'mubīn', meaning: 'Clear, luminous' },
      { arabic: 'بَيِّنَٰت', transliteration: 'bayyināt', meaning: 'Clear proofs & signs' },
    ],
  },
  نصر: {
    rootCompact: 'نصر',
    rootSpaced: 'ن - ص - ر',
    transliteration: 'n-ṣ-r',
    coreConcept: 'Coming to rescue, decisive victory, loyal support',
    deepMeaning: 'Aid given to the oppressed and divine triumph granted to truth.',
    derivatives: [
      { arabic: 'نَصْر', transliteration: 'naṣr', meaning: 'Divine help & victory' },
      { arabic: 'نَصِير', transliteration: 'naṣīr', meaning: 'Helper / protector' },
    ],
  },
  عزز: {
    rootCompact: 'عزز',
    rootSpaced: 'ع - ز - ز',
    transliteration: 'ʿ-z-z',
    coreConcept: 'Rare strength, invincible dignity, honor',
    deepMeaning:
      'Al-ʿAzīz is the Almighty who can never be overcome, yet never exercises might unjustly.',
    derivatives: [
      { arabic: 'ٱلْعَزِيز', transliteration: 'al-ʿAzīz', meaning: 'The Almighty' },
      { arabic: 'عِزَّة', transliteration: 'ʿizzah', meaning: 'Honor & dignity' },
    ],
  },
  قدر: {
    rootCompact: 'قدر',
    rootSpaced: 'ق - د - ر',
    transliteration: 'q-d-r',
    coreConcept: 'Exact measure, decree, capability, supreme power',
    deepMeaning:
      'Everything created carries qadar—measured precision, balance, and purposeful destiny.',
    derivatives: [
      { arabic: 'قَدِير', transliteration: 'Qadīr', meaning: 'All-Capable' },
      { arabic: 'ٱلْقَدْر', transliteration: 'al-Qadr', meaning: 'Decree / Majesty' },
    ],
  },
  رسل: {
    rootCompact: 'رسل',
    rootSpaced: 'ر - س - ل',
    transliteration: 'r-s-l',
    coreConcept: 'Sending a messenger gently in succession with a mission',
    deepMeaning:
      'Rasūl carries a fresh divine scripture and mission directly to humanity.',
    derivatives: [
      { arabic: 'رَسُول', transliteration: 'rasūl', meaning: 'Messenger' },
      { arabic: 'أَرْسَلْنَا', transliteration: 'arsalnā', meaning: 'We sent' },
    ],
  },
  نبا: {
    rootCompact: 'نبا',
    rootSpaced: 'ن - ب - أ',
    transliteration: 'n-b-ʾ',
    coreConcept: 'Momentous, elevated news of great consequence',
    deepMeaning:
      'A Nabī (Prophet) conveys monumental divine news regarding unseen truth, accountability, and guidance.',
    derivatives: [
      { arabic: 'نَبِيّ', transliteration: 'nabī', meaning: 'Prophet' },
      { arabic: 'نَبَأ', transliteration: 'nabaʾ', meaning: 'Momentous news' },
    ],
  },
  قرا: {
    rootCompact: 'قرا',
    rootSpaced: 'ق - ر - أ',
    transliteration: 'q-r-ʾ',
    coreConcept: 'Gathering letters together, reading aloud, reciting repeatedly',
    deepMeaning:
      'The very first word revealed (Iqraʾ!)—meaning to gather, read, and recite revelation so it continually shapes life. Thus Al-Qurʾān means "The Frequently Recited Gathering of Truth."',
    derivatives: [
      { arabic: 'ٱلْقُرْءَان', transliteration: 'al-Qurʾān', meaning: 'The Recited Revelation' },
      { arabic: 'ٱقْرَأْ', transliteration: 'iqraʾ', meaning: 'Read / Recite!' },
    ],
  },
  برك: {
    rootCompact: 'برك',
    rootSpaced: 'ب - ر - ك',
    transliteration: 'b-r-k',
    coreConcept: 'Kneeling firmly (like a camel resting), abundant enduring blessing',
    deepMeaning:
      'Barakah means goodness that settles permanently and multiplies quietly beyond outward numbers.',
    derivatives: [
      { arabic: 'تَبَٰرَكَ', transliteration: 'tabāraka', meaning: 'Blessed & Exalted is He' },
      { arabic: 'مُبَارَك', transliteration: 'mubārak', meaning: 'Filled with lasting blessing' },
    ],
  },
  ولي: {
    rootCompact: 'ولي',
    rootSpaced: 'و - ل - ي',
    transliteration: 'w-l-y',
    coreConcept: 'Being close beside, loyal ally, guardian, turning toward',
    deepMeaning:
      'Al-Walī is the Protective Friend who stands closest to believers in love, defense, and care.',
    derivatives: [
      { arabic: 'وَلِيّ', transliteration: 'walī', meaning: 'Protective Friend / Guardian' },
      { arabic: 'أَوْلِيَآء', transliteration: 'awliyāʾ', meaning: 'Close allies / devoted friends' },
    ],
  },
  وكل: {
    rootCompact: 'وكل',
    rootSpaced: 'و - ك - ل',
    transliteration: 'w-k-l',
    coreConcept: 'Entrusting completely to a capable, trusted guardian',
    deepMeaning:
      'Tawakkul means taking honest earthly means while placing full peace and reliance of outcome solely in Allah.',
    derivatives: [
      { arabic: 'تَوَكَّلْ', transliteration: 'tawakkal', meaning: 'Rely / put trust' },
      { arabic: 'وَكِيل', transliteration: 'wakīl', meaning: 'Disposer of affairs' },
    ],
  },
  حبب: {
    rootCompact: 'حبب',
    rootSpaced: 'ح - ب - ب',
    transliteration: 'ḥ-b-b',
    coreConcept: 'Seed/kernel of the heart, deep steadfast love, grain',
    deepMeaning:
      'Both ḥubb (love) and ḥabbah (seed) come from the same root—true love is a living seed planted in the core of the heart.',
    derivatives: [
      { arabic: 'يُحِبُّ', transliteration: 'yuḥibb', meaning: 'He loves' },
      { arabic: 'حَبَّة', transliteration: 'ḥabbah', meaning: 'A single seed/grain' },
    ],
  },
  خوف: {
    rootCompact: 'خوف',
    rootSpaced: 'خ - و - ف',
    transliteration: 'ḫ-w-f',
    coreConcept: 'Apprehension, reverent fear of loss or harm',
    deepMeaning: 'In faith, healthy khawf protects from arrogance while hope protects from despair.',
    derivatives: [
      { arabic: 'خَوْف', transliteration: 'ḫawf', meaning: 'Fear' },
      { arabic: 'يَخَافُون', transliteration: 'yaḫāfūn', meaning: 'They fear' },
    ],
  },
  رجو: {
    rootCompact: 'رجو',
    rootSpaced: 'ر - ج - و',
    transliteration: 'r-ǧ-w',
    coreConcept: 'Earnest hope, yearning expectation',
    deepMeaning: 'Active hope in Allah’s mercy paired with readiness to meet Him.',
    derivatives: [{ arabic: 'يَرْجُوا', transliteration: 'yarǧū', meaning: 'He hopes for' }],
  },
  دعو: {
    rootCompact: 'دعو',
    rootSpaced: 'د - ع - و',
    transliteration: 'd-ʿ-w',
    coreConcept: 'Calling out sincerely, prayer (duʿāʾ), inviting to truth',
    deepMeaning:
      'Both calling upon Allah in need (duʿāʾ) and inviting humanity with wisdom (daʿwah).',
    derivatives: [
      { arabic: 'دُعَآء', transliteration: 'duʿāʾ', meaning: 'Supplication' },
      { arabic: 'أَدْعُو', transliteration: 'adʿū', meaning: 'I call / supplicate' },
    ],
  },
  رجع: {
    rootCompact: 'رجع',
    rootSpaced: 'ر - ج - ع',
    transliteration: 'r-ǧ-ʿ',
    coreConcept: 'Returning back to origin',
    deepMeaning:
      'Reminds humanity that every journey ends in returning to Allah ("Innā lillāhi wa innā ilayhi rājiʿūn").',
    derivatives: [
      { arabic: 'رَٰجِعُون', transliteration: 'rāǧiʿūn', meaning: 'Returning' },
      { arabic: 'مَرْجِعُكُم', transliteration: 'marǧiʿukum', meaning: 'Your return' },
    ],
  },
  حسن: {
    rootCompact: 'حسن',
    rootSpaced: 'ح - س - ن',
    transliteration: 'ḥ-s-n',
    coreConcept: 'Inner and outer beauty, excellence (iḥsān), kindness',
    deepMeaning:
      'Iḥsān is worshipping Allah with the beauty and presence of seeing Him, and treating creation with generosity and grace.',
    derivatives: [
      { arabic: 'ٱلْمُحْسِنِين', transliteration: 'al-muḥsinīn', meaning: 'Doers of excellence' },
      { arabic: 'حَسَنَة', transliteration: 'ḥasanah', meaning: 'A beautiful good deed' },
    ],
  },
  شيء: {
    rootCompact: 'شيء',
    rootSpaced: 'ش - ي - أ',
    transliteration: 'š-y-ʾ',
    coreConcept: 'Willing, wanting; a created thing',
    deepMeaning:
      'Shayʾ is anything existent brought about by Allah’s Mashīʾah (will).',
    derivatives: [
      { arabic: 'شَىْء', transliteration: 'šayʾ', meaning: 'Thing / anything' },
      { arabic: 'يَشَآءُ', transliteration: 'yašāʾu', meaning: 'He wills' },
    ],
  },
  حفظ: {
    rootCompact: 'حفظ',
    rootSpaced: 'ح - ف - ظ',
    transliteration: 'ḥ-f-ẓ',
    coreConcept: 'Vigilant guarding, memorizing in the heart, preserving intact',
    deepMeaning: 'Al-Ḥafīẓ preserves the cosmos and revelation without losing an atom.',
    derivatives: [
      { arabic: 'حَٰفِظُون', transliteration: 'ḥāfiẓūn', meaning: 'Guardians / preservers' },
    ],
  },
  جهد: {
    rootCompact: 'جهد',
    rootSpaced: 'ج - ه - د',
    transliteration: 'ǧ-h-d',
    coreConcept: 'Earnest struggle, exerting utmost moral and spiritual effort',
    deepMeaning:
      'First and foremost striving against lower desires, laziness, and injustice to uphold truth.',
    derivatives: [{ arabic: 'جَٰهَدُوا', transliteration: 'ǧāhadū', meaning: 'They strove earnestly' }],
  },
  طهر: {
    rootCompact: 'طهر',
    rootSpaced: 'ط - ه - ر',
    transliteration: 'ṭ-h-r',
    coreConcept: 'Spotless purity (physical, moral, and spiritual)',
    deepMeaning: 'Cleansing body, clothes, intention, and heart before standing before Allah.',
    derivatives: [{ arabic: 'مُطَهَّرَة', transliteration: 'muṭahharah', meaning: 'Purified' }],
  },
  فتح: {
    rootCompact: 'فتح',
    rootSpaced: 'ف - ت - ح',
    transliteration: 'f-t-ḥ',
    coreConcept: 'Opening closed doors, clarifying, clear victory',
    deepMeaning:
      'Thus Al-Fātiḥah is "The Opener"—opening the Qur’an, prayer, and the believer’s heart.',
    derivatives: [
      { arabic: 'ٱلْفَاتِحَة', transliteration: 'al-Fātiḥah', meaning: 'The Opening' },
      { arabic: 'فَتْح', transliteration: 'fatḥ', meaning: 'Opening / clear victory' },
    ],
  },
  شرك: {
    rootCompact: 'شرك',
    rootSpaced: 'ش - ر - ك',
    transliteration: 'š-r-k',
    coreConcept: 'Sharing partnership; associating equals with Allah (shirk)',
    deepMeaning: 'Dividing worship, fear, or supreme loyalty owed solely to the One Creator.',
    derivatives: [{ arabic: 'مُشْرِكِين', transliteration: 'mušrikīn', meaning: 'Polytheists / associators' }],
  },
  نذر: {
    rootCompact: 'نذر',
    rootSpaced: 'ن - ذ - ر',
    transliteration: 'n-ḏ-r',
    coreConcept: 'Conscientious warning out of love, solemn vow',
    deepMeaning: 'Warning before danger arrives so listeners can safely turn away.',
    derivatives: [{ arabic: 'نَذِير', transliteration: 'naḏīr', meaning: 'Compassionate warner' }],
  },
  بشر: {
    rootCompact: 'بشر',
    rootSpaced: 'ب - ش - ر',
    transliteration: 'b-š-r',
    coreConcept: 'Glad tidings that brighten the face, skin, human mortal',
    deepMeaning:
      'Bushrā is joyful good news so bright it shows visibly upon the listener’s face (basharah).',
    derivatives: [
      { arabic: 'بَشِير', transliteration: 'bašīr', meaning: 'Bearer of glad tidings' },
      { arabic: 'بَشَر', transliteration: 'bašar', meaning: 'Human being' },
    ],
  },
};

/**
 * High-frequency exact Qur'anic word entries (keyed by normalized consonantal Arabic)
 * giving learners crystal-clear word-by-word meanings, grammatical roles, and exact root links
 * even 100% offline.
 */
export const CURATED_QURAN_WORDS: Record<string, CuratedWordEntry> = {
  بسم: {
    bare: 'بسم',
    literalMeaning: 'In the name of',
    deepMeaning:
      'Combines the preposition بِـ (bi — invoking aid, accompaniment, and blessing) with اِسْم (ism — name/reputation). Dropping the alif in بسم is a classical Qur’anic orthographic honor showing humility before Allah.',
    rootCompact: 'سمو',
    grammarRole: 'Preposition بِـ + Genitive Noun (إِسْم)',
    transliteration: 'bismi',
    syllables: 'bis · mi',
    pronunciationNote: 'Light crisp "s"; short "i" vowel at the end connecting smoothly into "Allāh".',
  },
  الله: {
    bare: 'الله',
    literalMeaning: 'Allah (The One True God)',
    deepMeaning:
      'The supreme proper name of the Creator—neither masculine nor feminine, having no plural. It gathers all names of perfection, majesty, and beauty.',
    rootCompact: 'اله',
    grammarRole: 'Proper Noun (لَفْظُ الجَلَالَة)',
    transliteration: 'Allāhi / Allāhu',
    pronunciationNote:
      'After kasrah ("i"), the double L is light (tarqīq: bismi-llāh). After fatḥah/ḍammah ("a/u"), the L is thick and deep (tafkhīm: Allāh).',
  },
  لله: {
    bare: 'لله',
    literalMeaning: 'Belongs exclusively to Allah',
    deepMeaning:
      'Preposition لِـ (li — belonging exclusively to) fused with اللَّه, signifying all praise and gratitude belong solely to Him by right.',
    rootCompact: 'اله',
    grammarRole: 'Preposition لِـ + Proper Noun',
    transliteration: 'lillāhi',
    syllables: 'lil · lā · hi',
    pronunciationNote: 'Notice the kasrah before Allah makes the L light (lillāh, not heavy "lullāh").',
  },
  الرحمن: {
    bare: 'الرحمن',
    literalMeaning: 'The Entirely Merciful',
    deepMeaning:
      'Pattern faʿlān expresses immense, overflowing fullness: Allah’s universal mercy embracing every believer, disbeliever, animal, and atom in this world.',
    rootCompact: 'رحم',
    grammarRole: 'Intensive Attribute (صِفَة مُشَبَّهَة / فَعْلَان)',
    transliteration: 'ar-raḥmān',
    syllables: 'ar · raḥ · mān',
    pronunciationNote:
      'Sun-letter assimilation skips the L (ar-r, not al-r). Breathe a crisp whispered "ḥ" from the mid-throat before the hidden dagger-alif "mān".',
  },
  الرحيم: {
    bare: 'الرحيم',
    literalMeaning: 'The Especially Merciful',
    deepMeaning:
      'Pattern faʿīl expresses permanence and constancy: Allah’s unbroken, faithful mercy reserved specially for believers in life and the Hereafter.',
    rootCompact: 'رحم',
    grammarRole: 'Permanent Attribute (فَعِيل)',
    transliteration: 'ar-raḥīm',
    syllables: 'ar · raḥ · īm',
    pronunciationNote: 'Double R ("ar-ra"), clear throat "ḥ", hold "ī" smoothly for 2–4 beats if pausing.',
  },
  الحمد: {
    bare: 'الحمد',
    literalMeaning: 'All Praise and Gratitude',
    deepMeaning:
      'The definite article الـ here denotes all-inclusiveness (al-istighrāq): every form of true praise, admiration, and heartfelt thanks in existence.',
    rootCompact: 'حمد',
    grammarRole: 'Definite Verbal Noun (مَصْدَر)',
    transliteration: 'al-ḥamdu',
    syllables: 'al · ḥam · du',
    pronunciationNote: 'Moon-letter L is pronounced clearly ("al"). Sharp throat "ḥ" distinct from English "h".',
  },
  رب: {
    bare: 'رب',
    literalMeaning: 'Lord, Cherisher & Sustainer',
    deepMeaning:
      'The One who creates, nourishes, protects, guides, and raises all things step by step toward their perfection.',
    rootCompact: 'ربب',
    grammarRole: 'Noun in Construct (مُضَاف)',
    transliteration: 'rabbi',
    syllables: 'rab · bi',
    pronunciationNote: 'Hold the doubled "bb" briefly with slight bounce if pausing.',
  },
  العلمين: {
    bare: 'العلمين',
    literalMeaning: 'Of all the worlds / realms of creation',
    deepMeaning:
      'Every world besides Allah—humanity, angels, jinn, galaxies, oceans, and unseen realms.',
    rootCompact: 'علم',
    grammarRole: 'Definite Plural Noun (جَمْع)',
    transliteration: 'al-ʿālamīn',
    syllables: 'al · ʿā · la · mīn',
    pronunciationNote: 'Deep voiced throat letter ع (ʿayn) + hidden dagger alif ā (2 counts).',
  },
  ملك: {
    bare: 'ملك',
    literalMeaning: 'Sovereign Owner & King',
    deepMeaning:
      'Combines full ownership (Mālik) and absolute royal command (Malik) when earthly pretensions vanish.',
    rootCompact: 'ملك',
    grammarRole: 'Active Participle / Noun (فَاعِل)',
    transliteration: 'māliki',
    syllables: 'mā · li · ki',
  },
  يوم: {
    bare: 'يوم',
    literalMeaning: 'The Day of',
    deepMeaning: 'The appointed Day of Resurrection and absolute accountability.',
    rootCompact: 'يوم',
    grammarRole: 'Noun (Time)',
    transliteration: 'yawmi',
    syllables: 'yaw · mi',
  },
  الدين: {
    bare: 'الدين',
    literalMeaning: 'Recompense / Judgment',
    deepMeaning:
      'Final reckoning where every soul receives full justice and exact reward for every deed.',
    rootCompact: 'دين',
    grammarRole: 'Definite Noun',
    transliteration: 'ad-dīn',
    syllables: 'ad · dīn',
    pronunciationNote: 'Sun-letter D assimilates the L: read "ad-dīn", not "al-dīn".',
  },
  اياك: {
    bare: 'اياك',
    literalMeaning: 'You Alone',
    deepMeaning:
      'Fronted direct-object pronoun creating grammatical exclusivity (ḥaṣr): "Only You—and none besides You—do we worship."',
    grammarRole: 'Detached Accusative Pronoun (ضَمِير نَصْب)',
    transliteration: 'iyyāka',
    syllables: 'iy · yā · ka',
    pronunciationNote: 'Press cleanly on the doubled "yy" before lengthening "yā" for 2 beats.',
  },
  نعبد: {
    bare: 'نعبد',
    literalMeaning: 'We worship and devote ourselves',
    deepMeaning: 'Collective plural "we", teaching humility as one praying ummah before Allah.',
    rootCompact: 'عبد',
    grammarRole: 'Imperfect Verb, 1st Person Plural',
    transliteration: 'naʿbudu',
    syllables: 'naʿ · bu · du',
    pronunciationNote: 'Pause lightly on the mid-throat "ʿ" (ʿayn) with sukun.',
  },
  واياك: {
    bare: 'واياك',
    literalMeaning: 'And You Alone',
    deepMeaning: 'Repeats exclusive devotion for seeking ultimate help.',
    grammarRole: 'Conjunction وَ + Detached Pronoun',
    transliteration: 'wa-iyyāka',
    syllables: 'wa · iy · yā · ka',
  },
  نستعين: {
    bare: 'نستعين',
    literalMeaning: 'We earnestly seek help',
    deepMeaning: 'Form X verb expressing sincere pleading for strength, constancy, and aid.',
    rootCompact: 'عون',
    grammarRole: 'Form X Imperfect Verb (اِسْتَفْعَلَ)',
    transliteration: 'nastaʿīn',
    syllables: 'nas · ta · ʿīn',
  },
  اهدنا: {
    bare: 'اهدنا',
    literalMeaning: 'Guide us',
    deepMeaning:
      'Imperative of humble supplication (duʿāʾ): illuminate the path, show us truth, and keep our feet steady upon it.',
    rootCompact: 'هدي',
    grammarRole: 'Imperative Supplication + Pronoun نَا',
    transliteration: 'ihdinā',
    syllables: 'ih · di · nā',
  },
  الصرط: {
    bare: 'الصرط',
    literalMeaning: 'The Straight Highway',
    deepMeaning: 'The clear, broad road of truth, justice, worship, and peace.',
    rootCompact: 'صرط',
    grammarRole: 'Definite Noun',
    transliteration: 'aṣ-ṣirāṭa',
    syllables: 'aṣ · ṣi · rā · ṭa',
    pronunciationNote: 'Heavy emphatic "ṣ" and heavy "ṭ"—raise the back of the tongue rather than saying thin "s/t".',
  },
  المستقيم: {
    bare: 'المستقيم',
    literalMeaning: 'The Upright, Straight',
    deepMeaning: 'Perfectly balanced—neither drifting into extremism nor falling into negligence.',
    rootCompact: 'قوم',
    grammarRole: 'Form X Active Participle',
    transliteration: 'al-mustaqīma',
    syllables: 'al · mus · ta · qī · ma',
    pronunciationNote: 'Deep uvular "q" from the back palate, contrasted against front "k".',
  },
  صرط: {
    bare: 'صرط',
    literalMeaning: 'The path of',
    deepMeaning: 'Specifies whose path the straight highway is in lived human history.',
    rootCompact: 'صرط',
    grammarRole: 'Noun in Construct',
    transliteration: 'ṣirāṭa',
    syllables: 'ṣi · rā · ṭa',
  },
  الذين: {
    bare: 'الذين',
    literalMeaning: 'Those who (plural)',
    deepMeaning: 'Relative pronoun pointing to a known, honored community.',
    grammarRole: 'Plural Relative Pronoun (اِسْم مَوْصُول)',
    transliteration: 'allaḏīna',
    syllables: 'al · la · ḏī · na',
    pronunciationNote: 'Soft tongue-tip "dh" like English "this" (not "z").',
  },
  انعمت: {
    bare: 'انعمت',
    literalMeaning: 'You bestowed favor',
    deepMeaning: 'Credits Allah directly for guiding prophets, martyrs, truthful, and righteous souls.',
    rootCompact: 'نعم',
    grammarRole: 'Form IV Past Verb, 2nd Sing.',
    transliteration: 'anʿamta',
    syllables: 'an · ʿam · ta',
  },
  عليهم: {
    bare: 'عليهم',
    literalMeaning: 'Upon them',
    deepMeaning: 'Preposition عَلَى ("upon/over") with plural pronoun هُمْ.',
    grammarRole: 'Preposition + Attached Pronoun',
    transliteration: 'ʿalayhim',
    syllables: 'ʿa · lay · him',
  },
  غير: {
    bare: 'غير',
    literalMeaning: 'Not / Other than',
    deepMeaning: 'Excludes the paths of rebellion and blind deviation.',
    grammarRole: 'Exclusion Noun',
    transliteration: 'ġayri',
    syllables: 'ġay · ri',
    pronunciationNote: 'Gargled uvular "gh" (like French "r" or light gargle).',
  },
  المغضوب: {
    bare: 'المغضوب',
    literalMeaning: 'Those who earned anger',
    deepMeaning: 'Passive participle—note the Qur’an delicately avoids attributing anger directly here, focusing on their earned state.',
    rootCompact: 'غضب',
    grammarRole: 'Passive Participle (مَفْعُول)',
    transliteration: 'al-maġḍūbi',
    syllables: 'al · maġ · ḍū · bi',
    pronunciationNote: 'Deep "gh" followed by heavy side-tongue "ḍ".',
  },
  ولا: {
    bare: 'ولا',
    literalMeaning: 'And not',
    deepMeaning: 'Conjunction وَ + emphatic negation لَا.',
    grammarRole: 'Conjunction + Negative Particle',
    transliteration: 'wa-lā',
    syllables: 'wa · lā',
  },
  الضالين: {
    bare: 'الضالين',
    literalMeaning: 'Those who went astray',
    deepMeaning: 'Those who drifted into falsehood without sound knowledge.',
    rootCompact: 'ضلل',
    grammarRole: 'Active Participle Plural',
    transliteration: 'aḍ-ḍāllīn',
    syllables: 'aḍ · ḍāāāll · līn',
    pronunciationNote: 'Major Madd Lazim: stretch heavy "ḍā" for a full 6 counts before pressing cleanly on the doubled "ll"!',
  },
  قل: {
    bare: 'قل',
    literalMeaning: 'Say / Proclaim!',
    deepMeaning: 'Direct divine command instructing the Prophet (ﷺ) and reader to declare truth openly.',
    rootCompact: 'قول',
    grammarRole: 'Imperative Verb (أَمْر)',
    transliteration: 'qul',
    syllables: 'qul',
    pronunciationNote: 'Deep back-throat "q", clear "l" without echoing a vowel.',
  },
  هو: {
    bare: 'هو',
    literalMeaning: 'He is',
    deepMeaning: 'Pronoun of pure divine reality (Ḍamīr ash-Shaʾn).',
    grammarRole: 'Detached 3rd Masc. Pronoun',
    transliteration: 'huwa',
    syllables: 'hu · wa',
  },
  احد: {
    bare: 'احد',
    literalMeaning: 'Uniquely One',
    deepMeaning: 'Indivisibly One—transcending numbers, parts, rivals, or partners.',
    rootCompact: 'احد',
    grammarRole: 'Predicate Noun / Divine Attribute',
    transliteration: 'aḥad',
    syllables: 'a · ḥad',
    pronunciationNote: 'If pausing on "aḥad", bounce the final D slightly (Qalqalah!).',
  },
  الصمد: {
    bare: 'الصمد',
    literalMeaning: 'The Eternal, Self-Sufficient Refuge',
    deepMeaning: 'Free from all need, yet every atom relies upon Him constantly.',
    rootCompact: 'صمد',
    grammarRole: 'Definite Divine Name',
    transliteration: 'aṣ-ṣamad',
    syllables: 'aṣ · ṣa · mad',
    pronunciationNote: 'Sun-letter heavy "ṣ", ending with Qalqalah bounce on final D if stopping.',
  },
  لم: {
    bare: 'لم',
    literalMeaning: 'Did not / Never',
    deepMeaning: 'Categorical past negation turning imperfect verbs into absolute negation.',
    grammarRole: 'Jussive Negative Particle',
    transliteration: 'lam',
    syllables: 'lam',
  },
  يلد: {
    bare: 'يلد',
    literalMeaning: 'He begets',
    deepMeaning: 'Negates having offspring, successors, or biological reproduction.',
    rootCompact: 'ولد',
    grammarRole: 'Jussive Imperfect Verb',
    transliteration: 'yalid',
    syllables: 'ya · lid',
    pronunciationNote: 'Qalqalah bounce on sukun "d"!',
  },
  ولم: {
    bare: 'ولم',
    literalMeaning: 'And never / nor',
    deepMeaning: 'Continues total negation.',
    grammarRole: 'Conjunction + Negative Particle',
    transliteration: 'wa-lam',
    syllables: 'wa · lam',
  },
  يولد: {
    bare: 'يولد',
    literalMeaning: 'Was He begotten / born',
    deepMeaning: 'Negates any parent, origin, or beginning in time.',
    rootCompact: 'ولد',
    grammarRole: 'Passive Jussive Verb',
    transliteration: 'yūlad',
    syllables: 'yū · lad',
    pronunciationNote: 'Stretch "yū" 2 counts, clear Qalqalah bounce on final "d".',
  },
  يكن: {
    bare: 'يكن',
    literalMeaning: 'There is / exists',
    deepMeaning: 'Jussive of kāna—denying even the slightest trace of similarity.',
    rootCompact: 'كون',
    grammarRole: 'Jussive Verb (كَانَ)',
    transliteration: 'yakun',
    syllables: 'ya · kun',
  },
  له: {
    bare: 'له',
    literalMeaning: 'To / For Him',
    deepMeaning: 'Preposition + 3rd person masculine pronoun.',
    grammarRole: 'Preposition + Pronoun',
    transliteration: 'lahū',
    syllables: 'la · hū',
  },
  كفوا: {
    bare: 'كفوا',
    literalMeaning: 'Any comparable equivalent',
    deepMeaning: 'Fronted predicate denying any rival, match, or equal.',
    rootCompact: 'كفأ',
    grammarRole: 'Noun (Predicative)',
    transliteration: 'kufuwan',
    syllables: 'ku · fu · wan',
  },
  اعوذ: {
    bare: 'اعوذ',
    literalMeaning: 'I seek immediate refuge',
    deepMeaning: 'Turning swiftly into Allah’s protective shelter against unseen danger.',
    rootCompact: 'عوذ',
    grammarRole: 'Imperfect Verb, 1st Sing.',
    transliteration: 'aʿūdhu',
    syllables: 'a · ʿū · ḏu',
  },
  برب: {
    bare: 'برب',
    literalMeaning: 'In the Lord of',
    deepMeaning: 'Clinging directly to the Sovereign Sustainer.',
    rootCompact: 'ربب',
    grammarRole: 'Preposition بِـ + Noun',
    transliteration: 'bi-rabbi',
    syllables: 'bi · rab · bi',
  },
  الفلق: {
    bare: 'الفلق',
    literalMeaning: 'The Daybreak',
    deepMeaning: 'Dawn splitting darkness—symbolizing God’s power to shatter dread with light.',
    rootCompact: 'فلق',
    grammarRole: 'Definite Noun',
    transliteration: 'al-falaq',
    syllables: 'al · fa · laq',
    pronunciationNote: 'Moon-letter L + echoing Qalqalah bounce on final "q" when stopping!',
  },
  من: {
    bare: 'من',
    literalMeaning: 'From / Who',
    deepMeaning:
      'With kasrah (min): "from / out of". With fatḥah (man): "who / whoever". Context determines preposition vs pronoun.',
    grammarRole: 'Preposition or Relative Pronoun',
    transliteration: 'min / man',
  },
  شر: {
    bare: 'شر',
    literalMeaning: 'The harm / evil of',
    deepMeaning: 'Any harm, danger, or malice arising in creation.',
    rootCompact: 'شرر',
    grammarRole: 'Noun',
    transliteration: 'šarri',
    syllables: 'šar · ri',
  },
  ما: {
    bare: 'ما',
    literalMeaning: 'Whatever / What / Not',
    deepMeaning: 'Versatile Qur’anic particle meaning "that which", "what?", or "not".',
    grammarRole: 'Relative / Interrogative / Negative Particle',
    transliteration: 'mā',
    syllables: 'mā',
  },
  خلق: {
    bare: 'خلق',
    literalMeaning: 'He created',
    deepMeaning: 'Refers to Allah’s wise, intentional creation of every realm.',
    rootCompact: 'خلق',
    grammarRole: 'Past Verb, 3rd Sing.',
    transliteration: 'ḫalaqa',
    syllables: 'ḫa · la · qa',
  },
  الناس: {
    bare: 'الناس',
    literalMeaning: 'Mankind / Humanity',
    deepMeaning: 'Humanity in its social interdependence and spiritual vulnerability.',
    rootCompact: 'انس',
    grammarRole: 'Definite Collective Noun',
    transliteration: 'an-nās',
    syllables: 'an · nās',
    pronunciationNote: 'Hold Ghunnah (nasal hum on "nn") for 2 beats after assimilating L!',
  },
  ذلك: {
    bare: 'ذلك',
    literalMeaning: 'That (lofty, majestic Book)',
    deepMeaning:
      'Using the distant demonstrative "That" (instead of "This") expresses awe at the Qur’an’s lofty, preserved majesty.',
    grammarRole: 'Distal Demonstrative Pronoun',
    transliteration: 'ḏālika',
    syllables: 'ḏā · li · ka',
  },
  الكتب: {
    bare: 'الكتب',
    literalMeaning: 'The Book / Scripture',
    deepMeaning: 'The complete, preserved Qur’an.',
    rootCompact: 'كتب',
    grammarRole: 'Definite Noun',
    transliteration: 'al-kitābu',
    syllables: 'al · ki · tā · bu',
  },
  لا: {
    bare: 'لا',
    literalMeaning: 'No / Not',
    deepMeaning: 'Absolute negation.',
    grammarRole: 'Negative Particle',
    transliteration: 'lā',
    syllables: 'lā',
  },
  ريب: {
    bare: 'ريب',
    literalMeaning: 'Doubt or suspicion',
    deepMeaning: 'Troubling doubt—totally absent from divine revelation.',
    rootCompact: 'ريب',
    grammarRole: 'Noun',
    transliteration: 'rayba',
    syllables: 'ray · ba',
  },
  فيه: {
    bare: 'فيه',
    literalMeaning: 'Within it',
    deepMeaning: 'Preposition فِي ("in") + pronoun هِ.',
    grammarRole: 'Preposition + Pronoun',
    transliteration: 'fīhi',
    syllables: 'fī · hi',
  },
  هدى: {
    bare: 'هدى',
    literalMeaning: 'Pure guidance',
    deepMeaning: 'Being called "guidance itself" (rather than merely a guide) highlights its total luminosity.',
    rootCompact: 'هدي',
    grammarRole: 'Indefinite Verbal Noun',
    transliteration: 'hudan',
    syllables: 'hu · dan',
  },
  للمتقين: {
    bare: 'للمتقين',
    literalMeaning: 'For the God-conscious',
    deepMeaning: 'Those who shield their hearts with mindful reverence toward Allah.',
    rootCompact: 'وقي',
    grammarRole: 'Preposition لِـ + Form VIII Active Participle',
    transliteration: 'lil-muttaqīn',
    syllables: 'lil · mut · ta · qīn',
  },
  ان: {
    bare: 'ان',
    literalMeaning: 'Indeed / Truly / If / That',
    deepMeaning: 'Particle of emphasis (إِنَّ) or condition (إِنْ) depending on harakat.',
    grammarRole: 'Emphatic or Conditional Particle',
    transliteration: 'inna / in / an',
  },
  على: {
    bare: 'على',
    literalMeaning: 'Upon / Over / Against',
    deepMeaning: 'Preposition denoting elevation, responsibility, or blessing resting upon someone.',
    grammarRole: 'Preposition (حَرْف جَرّ)',
    transliteration: 'ʿalā',
    syllables: 'ʿa · lā',
  },
  في: {
    bare: 'في',
    literalMeaning: 'In / Within / Concerning',
    deepMeaning: 'Preposition denoting spatial, spiritual, or metaphorical containment.',
    grammarRole: 'Preposition (حَرْف جَرّ)',
    transliteration: 'fī',
    syllables: 'fī',
  },
  الى: {
    bare: 'الى',
    literalMeaning: 'To / Toward',
    deepMeaning: 'Preposition marking direction or destination.',
    grammarRole: 'Preposition (حَرْف جَرّ)',
    transliteration: 'ilā',
    syllables: 'i · lā',
  },
  عن: {
    bare: 'عن',
    literalMeaning: 'From / Away from / About',
    deepMeaning: 'Preposition signifying separation, passing over, or topic.',
    grammarRole: 'Preposition (حَرْف جَرّ)',
    transliteration: 'ʿan',
    syllables: 'ʿan',
  },
  و: {
    bare: 'و',
    literalMeaning: 'And / By (in oaths)',
    deepMeaning: 'Either conjunction "and", simultaneous state "while", or solemn oath "By...".',
    grammarRole: 'Conjunction / Oath Particle',
    transliteration: 'wa',
    syllables: 'wa',
  },
  الحي: {
    bare: 'الحي',
    literalMeaning: 'The Ever-Living',
    deepMeaning: 'Possessing eternal, uncreated, self-sustained life.',
    rootCompact: 'حيي',
    grammarRole: 'Divine Name',
    transliteration: 'al-ḥayyu',
    syllables: 'al · ḥay · yu',
  },
  القيوم: {
    bare: 'القيوم',
    literalMeaning: 'The Self-Subsisting Sustainer of all',
    deepMeaning: 'Intensive form (فَيْعُول): stands by Himself and keeps every atom in existence.',
    rootCompact: 'قوم',
    grammarRole: 'Intensive Divine Name',
    transliteration: 'al-qayyūm',
    syllables: 'al · qay · yūm',
  },
  السموت: {
    bare: 'السموت',
    literalMeaning: 'The Heavens',
    deepMeaning: 'All lofty realms and cosmic layers above the earth.',
    rootCompact: 'سمو',
    grammarRole: 'Definite Fem. Plural Noun',
    transliteration: 'as-samāwāt',
    syllables: 'as · sa · mā · wāt',
  },
  الارض: {
    bare: 'الارض',
    literalMeaning: 'The Earth',
    deepMeaning: 'Our earthly home entrusted to humanity.',
    rootCompact: 'ارض',
    grammarRole: 'Definite Noun',
    transliteration: 'al-arḍ',
    syllables: 'al · arḍ',
    pronunciationNote: 'Heavy letter "ḍ" at the end with the side edge of the tongue.',
  },
  يعلم: {
    bare: 'يعلم',
    literalMeaning: 'He knows',
    deepMeaning: 'Continuous, total awareness of past, present, and hidden.',
    rootCompact: 'علم',
    grammarRole: 'Imperfect Verb, 3rd Masc. Sing.',
    transliteration: 'yaʿlamu',
    syllables: 'yaʿ · la · mu',
  },
  عظيم: {
    bare: 'عظيم',
    literalMeaning: 'Immense, Supreme, Magnificent',
    deepMeaning: 'Vast greatness transcending human comprehension.',
    rootCompact: 'عظم',
    grammarRole: 'Intensive Adjective / Divine Attribute',
    transliteration: 'ʿaẓīm',
    syllables: 'ʿa · ẓīm',
  },
  سبحن: {
    bare: 'سبحن',
    literalMeaning: 'Glory & Exalted Perfection be to',
    deepMeaning: 'Declaring Allah infinitely far above any flaw, partner, or weakness.',
    rootCompact: 'سبح',
    grammarRole: 'Exclamatory Verbal Noun',
    transliteration: 'subḥāna',
    syllables: 'sub · ḥā · na',
    pronunciationNote: 'Qalqalah bounce on sukun "b" before crisp throat "ḥ"!',
  },
  يايها: {
    bare: 'يايها',
    literalMeaning: 'O you!',
    deepMeaning: 'Elevated Qur’anic call arresting the listener’s heart for an urgent message.',
    grammarRole: 'Vocative Particle (نِدَاء)',
    transliteration: 'yā-ayyuhā',
    syllables: 'yā · ay · yu · hā',
  },
  امنوا: {
    bare: 'امنوا',
    literalMeaning: 'Who believe (firmly)',
    deepMeaning: 'Those who answered Allah’s call with sincere faith and trust.',
    rootCompact: 'امن',
    grammarRole: 'Form IV Past Verb, Plural',
    transliteration: 'āmanū',
    syllables: 'ā · ma · nū',
  },
};
