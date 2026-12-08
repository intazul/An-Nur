/**
 * Comprehensive Offline Encyclopedia of Favorite Things of Prophet Muhammad ﷺ
 * and 15 Noble Prophets (AS) — capturing major & small documented details from
 * Sahih Bukhari, Sahih Muslim, Sunan collections, Shama'il al-Muhammadiyyah, and the Qur'an.
 */

export type MuhammadFavoriteCategory =
  | 'all'
  | 'foods'
  | 'drinks'
  | 'grooming'
  | 'clothing'
  | 'home'
  | 'nature'
  | 'worship'
  | 'habits';

export interface MuhammadFavoriteItem {
  id: string;
  category: Exclude<MuhammadFavoriteCategory, 'all'>;
  title: string;
  arabicTitle: string;
  subtitle: string;
  isTinyDetail?: boolean;
  description: string;
  whyBeloved: string;
  source: string;
  dailyPracticeTip: string;
  quranRef?: {
    label: string;
    surahNumber: number;
    ayahNumber: number;
  };
}

export interface OtherProphetFavoriteDetail {
  id: string;
  title: string;
  arabicTitle?: string;
  categoryLabel: string;
  detail: string;
  source: string;
  quranRef?: {
    label: string;
    surahNumber: number;
    ayahNumber: number;
  };
}

export interface OtherProphetFavoritesProfile {
  id: string;
  nameEnglish: string;
  nameArabic: string;
  titleEnglish: string;
  eraLabel: string;
  summary: string;
  signatureDuaOrHabit: string;
  favorites: OtherProphetFavoriteDetail[];
}

export const MUHAMMAD_FAVORITE_CATEGORIES: {
  id: MuhammadFavoriteCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All Favorites' },
  { id: 'foods', label: 'Foods & Dishes' },
  { id: 'drinks', label: 'Fruits & Drinks' },
  { id: 'grooming', label: 'Scent & Grooming' },
  { id: 'clothing', label: 'Clothes & Colors' },
  { id: 'home', label: 'Possessions & Home' },
  { id: 'nature', label: 'Creatures & Places' },
  { id: 'worship', label: 'Surahs & Worship' },
  { id: 'habits', label: 'Tiny Daily Habits' },
];

export const MUHAMMAD_FAVORITES: MuhammadFavoriteItem[] = [
  // FOODS & DISHES
  {
    id: 'fav_tharid',
    category: 'foods',
    title: 'Tharid (Warm Broth-Soaked Bread)',
    arabicTitle: 'الثَّرِيد',
    subtitle: 'Tender crumbled bread steeped in savory meat broth',
    description:
      'His most famously praised savory dish: crisp pieces of flatbread soaked in warm slow-simmered broth so it was both nourishing and gentle on the stomach.',
    whyBeloved:
      'He ﷺ praised its unmatched wholesomeness by saying: “The superiority of ‘A’ishah over other women is like the superiority of Tharid over all other foods.”',
    source: 'Sahih al-Bukhari 3769 · Sahih Muslim 2431',
    dailyPracticeTip: 'Share a simple, warm communal meal rather than extravagant separate courses.',
  },
  {
    id: 'fav_gourd',
    category: 'foods',
    title: 'Dubba’ (Bottle Gourd / Pumpkin)',
    arabicTitle: 'الدُّبَّاء / اليَقْطِين',
    subtitle: 'Quietly picking out tender gourd pieces from the stew',
    isTinyDetail: true,
    description:
      'While dining with Anas ibn Malik (RA) at a tailor’s humble house in Madinah, Anas watched the Prophet ﷺ gently seeking out the pieces of bottle gourd (dubba’) from around the bowl.',
    whyBeloved:
      'Anas (RA) moved the gourd pieces toward the Prophet’s side of the dish and declared: “From that day onward, I have never stopped loving bottle gourd.”',
    source: 'Sahih al-Bukhari 5436 · Sahih Muslim 2041',
    dailyPracticeTip: 'Eat modestly from the nearest edge of your plate and appreciate simple cooling vegetables.',
  },
  {
    id: 'fav_dhira',
    category: 'foods',
    title: 'Lamb Shoulder & Foreleg (Dhirā‘)',
    arabicTitle: 'الذِّرَاع',
    subtitle: 'His preferred cut of meat when meat was served',
    isTinyDetail: true,
    description:
      'Although weeks passed in Madinah without a cooking fire in his home, whenever lamb or mutton was prepared, his favorite cut was the tender foreleg / shoulder (dhirā‘).',
    whyBeloved:
      'It cooks swiftly, is naturally tender and easy to digest, and he ﷺ never used a knife to carve it unnecessarily—preferring to bite cleanly with gratitude.',
    source: 'Sahih al-Bukhari 3340 · Sahih Muslim 194',
    dailyPracticeTip: 'Remember that meat in the Prophetic home was an occasional blessing, never gluttony.',
  },
  {
    id: 'fav_vinegar',
    category: 'foods',
    title: 'Vinegar (Khall) with Bread',
    arabicTitle: 'الخَلّ',
    subtitle: 'Turning the humblest household staple into gratitude',
    isTinyDetail: true,
    description:
      'Once he asked his family if there was any condiment to eat with bread; they replied apologetically, “We have nothing except vinegar.” He called for it immediately.',
    whyBeloved:
      'He ﷺ ate bread dipped in vinegar with joy and said twice: “What a wonderful condiment vinegar is! What a wonderful condiment vinegar is!”',
    source: 'Sahih Muslim 2052',
    dailyPracticeTip: 'Never complain about what is placed on the table; honor simple meals with praise.',
  },
  {
    id: 'fav_olive_oil',
    category: 'foods',
    title: 'Pure Olive Oil (Zayt al-Zaytun)',
    arabicTitle: 'زَيْتُ الزَّيْتُون',
    subtitle: 'For both nourishment and anointing the skin',
    description:
      'Oil pressed from the blessed olive tree described in Surah An-Nur and At-Tin was deeply cherished in the Prophetic household.',
    whyBeloved:
      'He ﷺ advised: “Eat olive oil and anoint your bodies and hair with it, for truly it comes from a blessed tree.”',
    source: 'Jami‘ at-Tirmidhi 1851 (Sahih)',
    dailyPracticeTip: 'Keep natural cold-pressed olive oil for meals and gentle skincare.',
    quranRef: { label: "Qur'an 24:35", surahNumber: 24, ayahNumber: 35 },
  },
  {
    id: 'fav_talbinah',
    category: 'foods',
    title: 'Talbinah (Warm Barley, Milk & Honey Broth)',
    arabicTitle: 'التَّلْبِينَة',
    subtitle: 'Comfort food prescribed for grief and convalescence',
    description:
      'A velvety broth simmered from whole barley flour, milk, and sweetened with natural honey—prepared whenever a family member felt ill or sorrowful.',
    whyBeloved:
      'He ﷺ taught: “Talbinah soothes the heart of the sick person and takes away some of his grief.”',
    source: 'Sahih al-Bukhari 5417 · Sahih Muslim 2216',
    dailyPracticeTip: 'Bring a warm bowl of nourishing soup or Talbinah to someone grieving or unwell.',
  },
  {
    id: 'fav_hais',
    category: 'foods',
    title: 'Hais (Dates, Ghee & Dried Curd Sweet)',
    arabicTitle: 'الحَيْس',
    subtitle: 'The simple Prophetic celebratory confection',
    isTinyDetail: true,
    description:
      'A wholesome, no-bake mix of soft pitted dates kneaded with clarified butter (ghee) and dried yogurt/barley flour—served at weddings and gatherings.',
    whyBeloved:
      'It exemplifies simplicity without extravagance: deeply energizing natural ingredients prepared in minutes and shared on a leather mat.',
    source: 'Sahih al-Bukhari 5159 · Sahih Muslim 1365',
    dailyPracticeTip: 'Celebrate joyous occasions with pure, unpretentious hospitality.',
  },
  {
    id: 'fav_cucumber_dates',
    category: 'foods',
    title: 'Fresh Dates Paired with Cucumber or Melon',
    arabicTitle: 'الرُّطَبُ بِالقِثَّاءِ وَالبِطِّيخ',
    subtitle: 'Intuitively balancing the heat and coolness of foods',
    isTinyDetail: true,
    description:
      '‘A’ishah (RA) and ‘Abdullah ibn Ja‘far (RA) observed him ﷺ eating fresh soft dates together with crisp cucumber or ripe watermelon.',
    whyBeloved:
      'He explained the delicate balance: “We break the heat of this (dates) with the coolness of this (cucumber/melon), and the coolness of this with the heat of this.”',
    source: 'Sahih al-Bukhari 5440 · Sunan Abi Dawud 3836',
    dailyPracticeTip: 'Pair naturally warming and cooling whole foods mindfully.',
  },

  // FRUITS & DRINKS
  {
    id: 'fav_cool_water',
    category: 'drinks',
    title: 'Cool, Sweet Drinking Water',
    arabicTitle: 'المَاءُ البَارِدُ العَذْب',
    subtitle: 'Fetched fresh from the sweet well of al-Suqya',
    isTinyDetail: true,
    description:
      '‘A’ishah (RA) reported that sweet cool water was brought to him ﷺ from the springs of al-Suqya outside Madinah, and he drank it in three calm, unhurried sips.',
    whyBeloved:
      'He never gulped down in a single breath like a camel, nor breathed inside the cup—always pausing to say Bismillah before and Alhamdulillah after.',
    source: 'Sunan Abi Dawud 3735 · Sahih al-Bukhari 5631',
    dailyPracticeTip: 'Sit when possible and drink water in three unhurried breaths with gratitude.',
  },
  {
    id: 'fav_honey_water',
    category: 'drinks',
    title: 'Pure Honey Dissolved in Cool Water',
    arabicTitle: 'العَسَلُ بِالمَاء',
    subtitle: 'His cherished morning elixir & natural remedy',
    description:
      'He ﷺ loved honey and sweet natural drinks, often stirring pure honey into cool water—remembering Allah’s words that in honey is healing for mankind.',
    whyBeloved:
      '“Healing is in three things: a gulp of honey, cupping, and avoiding cauterization.”',
    source: 'Sahih al-Bukhari 5680 · Shama’il at-Tirmidhi 202',
    dailyPracticeTip: 'Start the morning with a spoon of pure raw honey in water.',
    quranRef: { label: "Qur'an 16:69", surahNumber: 16, ayahNumber: 69 },
  },
  {
    id: 'fav_milk',
    category: 'drinks',
    title: 'Fresh Milk (Laban) with Its Special Dua',
    arabicTitle: 'اللَّبَن',
    subtitle: 'The one drink he asked Allah to increase, never merely replace',
    description:
      'Milk was so complete in his eyes that whenever he drank it, he asked Allah to bless it AND grant more of it—unlike every other food where he prayed for something even better.',
    whyBeloved:
      'He ﷺ said: “There is nothing that suffices in place of both food and drink except milk.”',
    source: 'Sunan Abi Dawud 3730 · Jami‘ at-Tirmidhi 3455',
    dailyPracticeTip: 'Recite “Allahumma barik lana fihi wa zidna minhu” when drinking milk.',
  },
  {
    id: 'fav_ajwah',
    category: 'drinks',
    title: '‘Ajwah & Fresh Rutab Dates of Madinah',
    arabicTitle: 'تَمْرُ العَجْوَةِ وَالرُّطَب',
    subtitle: 'Seven ‘Ajwah at dawn and breaking fast upon Rutab',
    description:
      'Dates formed the daily anchor of his home. He praised ‘Ajwah dates from al-‘Aliyah in Madinah and broke his fast with fresh moist dates (rutab) before Maghrib Salah.',
    whyBeloved:
      '“Whoever eats seven ‘Ajwah dates in the morning will not be harmed by poison or sorcery that day.” And “A house without dates leaves its family hungry.”',
    source: 'Sahih al-Bukhari 5445 · Sahih Muslim 2046 · Sunan Abi Dawud 2356',
    dailyPracticeTip: 'Break fast with dates and keep a small bowl of dates in the house for blessings.',
  },
  {
    id: 'fav_nabidh',
    category: 'drinks',
    title: 'Overnight Date or Raisin Infusion (Nabidh)',
    arabicTitle: 'النَّبِيذُ الحَلَال',
    subtitle: 'Naturally sweet mineral infusion soaked overnight',
    isTinyDetail: true,
    description:
      'Dates or raisins were steeped in fresh water in a clean skin or vessel overnight and drunk the following day or two—strictly while sweet and fresh, before any fermentation.',
    whyBeloved:
      'It restored gentle minerals and hydration in the desert heat without wasted sugar or artificial additives.',
    source: 'Sahih Muslim 2004',
    dailyPracticeTip: 'Steep two or three pitted dates in cold water overnight for natural morning hydration.',
  },
  {
    id: 'fav_grapes_figs_pomegranate',
    category: 'drinks',
    title: 'Figs, Grapes & Pomegranates',
    arabicTitle: 'التِّينُ وَالعِنَبُ وَالرُّمَّان',
    subtitle: 'Blessed fruits mentioned in revelation and shared generously',
    description:
      'He loved sweet grapes (often eating small clusters politely), figs, and pomegranates—treating fruit harvests as visible signs of Divine provision.',
    whyBeloved:
      'Allah Himself swears by the Fig and the Olive in Surah At-Tin, and mentions pomegranates and dates among Paradise’s gifts.',
    source: 'Shama’il at-Tirmidhi · Sahih Bukhari 5440',
    dailyPracticeTip: 'Look upon seasonal fruit as an ayah of Allah’s artistry before tasting it.',
    quranRef: { label: "Qur'an 95:1", surahNumber: 95, ayahNumber: 1 },
  },

  // FRAGRANCES & GROOMING
  {
    id: 'fav_musk',
    category: 'grooming',
    title: 'Pure Musk (Al-Misk)',
    arabicTitle: 'المِسْك',
    subtitle: 'His dearest fragrance—even his natural perspiration smelled sweeter',
    description:
      'Of all earthly joys, fragrance and Salah were dearest to his heart. Among perfumes, pure musk held the very highest place.',
    whyBeloved:
      'He ﷺ declared: “The finest of all fragrances is musk” (Sahih Muslim 2252), and he never once turned down a gift of perfume (Sahih Bukhari 2582).',
    source: 'Sahih Muslim 2252 · Sahih al-Bukhari 2582',
    dailyPracticeTip: 'Wear clean, alcohol-free attar/musk before Jumu‘ah and daily gatherings.',
  },
  {
    id: 'fav_oud_camphor',
    category: 'grooming',
    title: 'Oud (Aloeswood) & Camphor Incense',
    arabicTitle: 'العُودُ وَالكَافُور',
    subtitle: 'Scenting garments and living spaces in pure stillness',
    isTinyDetail: true,
    description:
      'Ibn ‘Umar (RA) narrated that the Prophet ﷺ used pure Indian aloeswood (oud) and blended camphor incense to keep his modest home crisp and serene.',
    whyBeloved:
      'Cleanliness and pleasant aroma honor the angels who gather in homes where Allah is remembered.',
    source: 'Sahih Muslim 2254',
    dailyPracticeTip: 'Air out your home, keep prayer spaces spotless, and burn mild pure oud or incense.',
  },
  {
    id: 'fav_rayhan',
    category: 'grooming',
    title: 'Sweet Basil (Rayhan) & Fresh Flowers',
    arabicTitle: 'الرَّيْحَان',
    subtitle: 'Never refusing a sprig of fragrant basil',
    isTinyDetail: true,
    description:
      'Whenever someone brought him a small sprig of sweet basil or fragrant blossoms, he ﷺ received it with warmth and smelled it gratefully.',
    whyBeloved:
      '“Whoever is offered sweet basil should not refuse it, for it is light to carry and pleasant in scent.”',
    source: 'Sahih Muslim 2253 · Sahih al-Bukhari 2582',
    dailyPracticeTip: 'Honor small, thoughtful gifts from loved ones with immediate appreciation.',
  },
  {
    id: 'fav_miswak',
    category: 'grooming',
    title: 'Miswak / Siwak (Fresh Arak Twig)',
    arabicTitle: 'السِّوَاك',
    subtitle: 'Upon entering home, before Wudu, before Salah, and his final breath',
    isTinyDetail: true,
    description:
      'The very first thing he ﷺ did upon entering his home was use the Miswak; he used it whenever waking at night, before every prayer, and even on his final morning in ‘A’ishah’s lap.',
    whyBeloved:
      '“The Miswak is a purification for the mouth and a source of deep pleasure to the Lord.”',
    source: 'Sahih Muslim 253 · Sahih al-Bukhari 887 & 4449 · Sunan an-Nasa’i 5',
    dailyPracticeTip: 'Keep a natural Miswak beside your prayer mat or toothbrush for Wudu & Tahajjud.',
  },
  {
    id: 'fav_ithmid_kohl',
    category: 'grooming',
    title: 'Ithmid Kohl (Natural Antimony Eyeliner)',
    arabicTitle: 'الإِثْمِد',
    subtitle: 'Three gentle strokes in each eye before sleeping',
    isTinyDetail: true,
    description:
      'He ﷺ kept a small kohl container near his bed and applied pure Ithmid three times in his right eye and three times (or twice/alternating) in his left eye at night.',
    whyBeloved:
      '“Apply Ithmid kohl before sleep, for it clears the vision and strengthens the eyelashes.”',
    source: 'Jami‘ at-Tirmidhi 1757 (Sahih) · Sunan Ibn Majah 3497',
    dailyPracticeTip: 'Care attentively for your eyesight and evening hygiene before resting.',
  },
  {
    id: 'fav_comb_oil',
    category: 'grooming',
    title: 'Comb, Mirror, Oil & Neatness Even on Travel',
    arabicTitle: 'المُشْطُ وَالدُّهْنُ وَالمِرْآة',
    subtitle: 'Never neglecting cleanliness on journeys or at home',
    isTinyDetail: true,
    description:
      'Even during arduous expeditions, he carried a small travel pouch holding five tiny items: his mirror, wooden comb, oil bottle, kohl, and Miswak—and kept his hair oiled and parted neatly.',
    whyBeloved:
      'He ﷺ loved beauty and order, saying: “Whoever has hair should honor it (keep it clean and neat).”',
    source: 'Sunan Abi Dawud 4163 · Shama’il at-Tirmidhi',
    dailyPracticeTip: 'Maintain crisp personal grooming whether at home, travelling, or worshiping alone.',
  },
  {
    id: 'fav_black_seed',
    category: 'grooming',
    title: 'Black Seed (Al-Habbah as-Sawda’)',
    arabicTitle: 'الحَبَّةُ السَّوْدَاء',
    subtitle: 'Tiny black Nigella seeds prized in daily wellness',
    isTinyDetail: true,
    description:
      'He ﷺ drew attention to the healing virtues hidden inside tiny black cumin seeds.',
    whyBeloved:
      '“Hold fast to this Black Seed, for indeed in it is healing for every disease except death.”',
    source: 'Sahih al-Bukhari 5688 · Sahih Muslim 2215',
    dailyPracticeTip: 'Take a pinch of Nigella seed with raw honey as part of gentle Prophetic wellness.',
  },

  // CLOTHING & COLORS
  {
    id: 'fav_white_clothes',
    category: 'clothing',
    title: 'Clean White Garments',
    arabicTitle: 'الثِّيَابُ البِيض',
    subtitle: 'His dearest color of clothing for life and returning to Allah',
    description:
      'Pure white cloth represented clarity, simplicity, and immediate honesty—where even the smallest speck of dirt is noticed and washed away.',
    whyBeloved:
      '“Wear your white garments, for they are the purest and best of your clothes, and shroud your deceased in them.”',
    source: 'Sunan Abi Dawud 4061 · Jami‘ at-Tirmidhi 994 (Sahih)',
    dailyPracticeTip: 'Keep a spotless white outfit reserved especially for Jumu‘ah and Eid prayers.',
  },
  {
    id: 'fav_hibarah_green',
    category: 'clothing',
    title: 'Green-Striped Yemeni Hibarah Cloak',
    arabicTitle: 'البُرْدَةُ الحِبَرَةُ الخَضْرَاء',
    subtitle: 'Anas (RA): “His single most beloved garment was the Hibarah”',
    description:
      'A woven cotton Yemeni mantle adorned with subtle dark green stripes—treasured for its cool softness and dignified appearance.',
    whyBeloved:
      'Anas ibn Malik (RA) testified: “The most beloved garment to the Messenger of Allah ﷺ to wear was the Yemeni Hibarah.”',
    source: 'Sahih al-Bukhari 5812 · Sahih Muslim 2079',
    dailyPracticeTip: 'Wear green and natural woven cotton with quiet dignity and gratitude.',
  },
  {
    id: 'fav_qamis',
    category: 'clothing',
    title: 'Qamis (Simple Modest Long Tunic)',
    arabicTitle: 'القَمِيص',
    subtitle: 'Practical, airy, dignified daily wear',
    description:
      'Umm Salamah (RA) noted that among garments (cloak, waist-wrapper, tunic), he ﷺ most preferred wearing the Qamis because it covered the body modestly without needing constant readjustment.',
    whyBeloved:
      '“The most beloved garment to the Messenger of Allah ﷺ was the Qamis.”',
    source: 'Sunan Abi Dawud 4025 · Jami‘ at-Tirmidhi 1762 (Sahih)',
    dailyPracticeTip: 'Choose comfortable, modest clothing that allows effortless Wudu and Salah.',
  },
  {
    id: 'fav_right_side',
    category: 'clothing',
    title: 'Beginning Everything on the Right Side',
    arabicTitle: 'التَّيَمُّن',
    subtitle: 'Right sleeve, right sandal, right hair parting first',
    isTinyDetail: true,
    description:
      '‘A’ishah (RA) observed that he ﷺ loved starting from the right in everything noble—putting on his sandals, combing his beard and hair, purifying himself in Wudu, and slipping on sleeves.',
    whyBeloved:
      'It infuses even tiny mechanical motions like tying shoes with conscious mindfulness of Allah.',
    source: 'Sahih al-Bukhari 168 · Sahih Muslim 268',
    dailyPracticeTip: 'Consciously slip on your right shoe and right sleeve first while reciting Bismillah.',
  },

  // POSSESSIONS & HOME
  {
    id: 'fav_silver_ring',
    category: 'home',
    title: 'Silver Signet Ring Inscribed Bottom-to-Top',
    arabicTitle: 'خَاتَمُ الفِضَّة (مُحَمَّدٌ رَسُولُ اللَّه)',
    subtitle: 'Worn on the pinky finger of his hand, removed before impurities',
    isTinyDetail: true,
    description:
      'A plain silver ring with an Abyssinian/silver bezel engraved on three stacked lines reading upwards so “Allah” sat on the very top line, “Rasul” in the middle, and “Muhammad” beneath.',
    whyBeloved:
      'Even on a tiny signet ring, out of sheer awe and etiquette, he refused to have his own name engraved higher than the Name of Allah.',
    source: 'Sahih al-Bukhari 5878 · Sahih Muslim 2092',
    dailyPracticeTip: 'Place reverence for Allah above every personal title or earthly status.',
  },
  {
    id: 'fav_palm_mat',
    category: 'home',
    title: 'Woven Palm-Fiber Mat (Hasir) & Leather Cushion',
    arabicTitle: 'الحَصِيرُ وَالوِسَادَةُ مِنَ الأَدَم',
    subtitle: 'Leaving gentle imprints on his side in serene detachment',
    description:
      'When ‘Umar (RA) entered his room and wept upon seeing the simple woven reed mat leave red marks on the Prophet’s side, he comforted ‘Umar with eternal perspective.',
    whyBeloved:
      '“Are you not pleased that they have this world, while for us is the Hereafter?” His leather pillow was stuffed only with rough palm fibers.',
    source: 'Sahih al-Bukhari 4913 · Sahih Muslim 1479 & 2082',
    dailyPracticeTip: 'Keep your bedroom tranquil and uncluttered so sleep refreshes the soul, not greed.',
  },
  {
    id: 'fav_wooden_bowl',
    category: 'home',
    title: 'His Humble Wooden Bowl & Silver-Mended Cup',
    arabicTitle: 'قَصْعَةُ الغَرَّاء وَالقَدَح',
    subtitle: 'Never discarding a worn cup—mending it gently instead',
    isTinyDetail: true,
    description:
      'Anas (RA) preserved the Messenger’s personal wooden drinking bowl even after it cracked; rather than throwing it away, he bound its crack neatly with a fine thread of silver wire.',
    whyBeloved:
      'It embodied Prophetic stewardship: zero wastefulness, affection for familiar simple tools, and gratitude for small blessings.',
    source: 'Sahih al-Bukhari 5638',
    dailyPracticeTip: 'Repair and cherish what you own rather than impulsively discarding.',
  },
  {
    id: 'fav_mending_chores',
    category: 'home',
    title: 'Mending His Own Sandals & Serving His Household',
    arabicTitle: 'خِدْمَةُ الأَهْلِ وَخَصْفُ النَّعْل',
    subtitle: 'Doing ordinary chores cheerfully at home',
    isTinyDetail: true,
    description:
      'When ‘A’ishah (RA) was asked what the Prophet ﷺ did inside his house, she answered: “He was a human being like any of you: he patched his garment, milked his goat, mended his sandals, and served his family until the call to prayer sounded.”',
    whyBeloved:
      'True spiritual leadership shines brightest inside one’s own home through humble service.',
    source: 'Sahih al-Bukhari 676 · Musnad Ahmad 26194 (Sahih)',
    dailyPracticeTip: 'Clean, sew, cook, or repair something quietly for your household today.',
  },

  // CREATURES & PLACES
  {
    id: 'fav_al_qaswa',
    category: 'nature',
    title: 'Al-Qaswa’ (His Beloved She-Camel) & Duldul',
    arabicTitle: 'القَصْوَاءُ وَدُلْدُل',
    subtitle: 'Treating riding animals like loyal companions with names',
    description:
      'His gentle she-camel Al-Qaswa’ carried him on the Hijrah, chose the site of Masjid an-Nabawi by Divine command, and accompanied him at Hudaybiyyah and the Farewell Pilgrimage.',
    whyBeloved:
      'Whenever Al-Qaswa’ grew weary, he never struck her—telling companions: “Al-Qaswa’ is not stubborn; rather He who restrained the elephant has restrained her.”',
    source: 'Sahih al-Bukhari 2731 & 2872',
    dailyPracticeTip: 'Show mercy and gentle speech to all animals and creatures under your care.',
  },
  {
    id: 'fav_cats',
    category: 'nature',
    title: 'Tenderness Toward Cats (Al-Hirrah)',
    arabicTitle: 'الرِّفْقُ بِالهِرَّة',
    subtitle: 'Tilting his Wudu bowl so a thirsty cat could drink',
    isTinyDetail: true,
    description:
      'He ﷺ lovingly allowed household cats near him, titled the bowl so a thirsty cat could lap water safely before he performed Wudu, and nicknamed his companion ‘Abd ar-Rahman “Abu Hurairah” (Father of the Little Kitten).',
    whyBeloved:
      '“Cats are not impure; indeed they are among those who go around among you.”',
    source: 'Sunan Abi Dawud 75 · Jami‘ at-Tirmidhi 92 (Sahih)',
    dailyPracticeTip: 'Leave a clean dish of water outdoors for passing cats and thirsty birds.',
  },
  {
    id: 'fav_nughayr',
    category: 'nature',
    title: 'Comforting a Child Over a Little Sparrow (Al-Nughayr)',
    arabicTitle: 'النُّغَيْر',
    subtitle: 'Asking little Abu ‘Umayr about his tiny pet bird',
    isTinyDetail: true,
    description:
      'Whenever he passed Anas’s younger toddler brother who owned a small sparrow named Nughayr, the Prophet ﷺ knelt to his eye level and playfully rhymed: “Ya Aba ‘Umayr, ma fa‘ala an-Nughayr?” — and comforted the boy gently when the little bird passed away.',
    whyBeloved:
      'Greatness of heart means valuing a tiny child’s sorrow over a small sparrow with the same care as state affairs.',
    source: 'Sahih al-Bukhari 6129 · Sahih Muslim 2150',
    dailyPracticeTip: 'Listen attentively to the small joys and sorrows of children.',
  },
  {
    id: 'fav_uhud_madinah',
    category: 'nature',
    title: 'Mount Uhud & Beloved Madinah al-Munawwarah',
    arabicTitle: 'أُحُدٌ وَالمَدِينَةُ المُنَوَّرَة',
    subtitle: '“Uhud is a mountain that loves us and we love it”',
    description:
      'Returning from journeys, the moment the walls of Madinah and Mount Uhud came into view, his face lit up and he spurred his mount slightly faster out of sheer longing for home.',
    whyBeloved:
      '“O Allah, make Madinah as beloved to us as You made Makkah beloved to us, or even more.”',
    source: 'Sahih al-Bukhari 1889 & 4422',
    dailyPracticeTip: 'Cultivate deep love for mosques, sacred valleys, and places where faith is nurtured.',
  },
  {
    id: 'fav_quba',
    category: 'nature',
    title: 'Visiting Masjid Quba’ Every Saturday',
    arabicTitle: 'مَسْجِدُ قُبَاءٍ كُلَّ سَبْت',
    subtitle: 'The first mosque in Islam—visited weekly on foot or riding',
    isTinyDetail: true,
    description:
      'Ibn ‘Umar (RA) reported that the Messenger of Allah ﷺ never missed visiting Masjid Quba’ every single Saturday morning—walking or riding—to pray two quiet rak‘ahs inside.',
    whyBeloved:
      '“Whoever purifies himself in his home and comes to Masjid Quba’ and prays therein receives the reward of an ‘Umrah.”',
    source: 'Sahih al-Bukhari 1193 · Sunan Ibn Majah 1412',
    dailyPracticeTip: 'Make visiting your local neighborhood mosque a joyful weekly rhythm.',
    quranRef: { label: "Qur'an 9:108", surahNumber: 9, ayahNumber: 108 },
  },

  // WORSHIP, SURAHS & DUAS
  {
    id: 'fav_salah_coolness',
    category: 'worship',
    title: 'Salah — “The Coolness of My Eyes”',
    arabicTitle: 'قُرَّةُ عَيْنِي فِي الصَّلَاة',
    subtitle: 'Finding deepest rest inside prayer, not away from it',
    description:
      'Whenever life weighed heavy on his heart, he ﷺ turned straight to prayer—calling gently to Bilal (RA): “O Bilal, call the Iqamah and give us comfort through Salah!”',
    whyBeloved:
      '“Beloved to me from your world are upright companionship and fragrance, and the true coolness of my eyes has been placed inside Salah.”',
    source: 'Sunan an-Nasa’i 3940 · Sunan Abi Dawud 4985 (Sahih)',
    dailyPracticeTip: 'Enter your next prayer slowly—viewing it as quiet sanctuary rather than a chore.',
  },
  {
    id: 'fav_tahajjud_gratitude',
    category: 'worship',
    title: 'Standing in Night Tahajjud Out of Pure Gratitude',
    arabicTitle: 'التَّهَجُّدُ شُكْرًا لِلَّه',
    subtitle: 'Long peaceful recitation until his blessed feet swelled',
    description:
      'He stood during the final quiet third of the night reciting long Surahs slowly, pausing at verses of mercy to ask and verses of warning to seek refuge.',
    whyBeloved:
      'When asked why he stood so long despite total forgiveness, he whispered: “Should I not then be a deeply grateful servant?”',
    source: 'Sahih al-Bukhari 4837 · Sahih Muslim 2820',
    dailyPracticeTip: 'Wake ten minutes before Fajr for two unhurried rak‘ahs of Tahajjud in silence.',
    quranRef: { label: "Qur'an 73:20", surahNumber: 73, ayahNumber: 20 },
  },
  {
    id: 'fav_beloved_surahs',
    category: 'worship',
    title: 'Al-Fatihah, Ayat al-Kursi, Al-Kahf, Al-Mulk & Al-Ikhlas',
    arabicTitle: 'السُّوَرُ الحَبِيبَة',
    subtitle: 'Chapters he recited daily, weekly, and before sleep',
    description:
      'He treasured Surah Al-Fatihah as “the greatest Surah in the Qur’an,” Ayat al-Kursi (2:255) for nightly protection, Al-Kahf on Fridays, Al-Mulk before sleeping, and Al-Ikhlas alongside Al-Mu‘awwidhat.',
    whyBeloved:
      'Of Surah Al-Ikhlas (112), he said: “By Him in whose hand is my soul, it truly equals one-third of the Qur’an.”',
    source: 'Sahih al-Bukhari 4474, 5013 · Jami‘ at-Tirmidhi 2892',
    dailyPracticeTip: 'Recite Ayat al-Kursi, Al-Mulk, and the Three Quls into your palms before sleep.',
    quranRef: { label: "Qur'an 112:1", surahNumber: 112, ayahNumber: 1 },
  },
  {
    id: 'fav_dua_2_201',
    category: 'worship',
    title: '“Rabbana Atina fid-Dunya Hasanah...” (Qur’an 2:201)',
    arabicTitle: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً',
    subtitle: 'Anas (RA): His single most frequent Dua for every good',
    description:
      'Anas ibn Malik (RA) narrated that whenever the Prophet ﷺ made a comprehensive supplication—and during Tawaf—this balanced Qur’anic verse was most often on his lips.',
    whyBeloved:
      'It asks for beauty, health, and purpose in this life AND paradise and protection in the eternal Hereafter.',
    source: 'Sahih al-Bukhari 6389 · Sahih Muslim 2690',
    dailyPracticeTip: 'Whisper “Rabbana atina fid-dunya hasanah...” at the end of every Salah.',
    quranRef: { label: "Qur'an 2:201", surahNumber: 2, ayahNumber: 201 },
  },
  {
    id: 'fav_kalimatayn',
    category: 'worship',
    title: '“SubhanAllahi wa Bihamdihi, SubhanAllahil-Azim”',
    arabicTitle: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
    subtitle: 'Two short phrases dearest to the Most Merciful',
    description:
      'He ﷺ revealed a precious secret of effortless remembrance that anyone can carry through an ordinary busy day.',
    whyBeloved:
      '“Two phrases are light upon the tongue, heavy on the Scale of deeds, and deeply beloved to Ar-Rahman: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.”',
    source: 'Sahih al-Bukhari 6406 · Sahih Muslim 2694',
    dailyPracticeTip: 'Recite these two light words while walking, commuting, or pausing between tasks.',
  },
  {
    id: 'fav_muqallib',
    category: 'worship',
    title: '“Ya Muqallib al-Qulub, Thabbit Qalbi ‘ala Dinik”',
    arabicTitle: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    subtitle: 'His most frequent supplication for steadfastness of heart',
    isTinyDetail: true,
    description:
      'Umm Salamah (RA) and Anas (RA) reported that the Dua he ﷺ repeated most often in Madinah asked Allah—Controller of every beat—to anchor the heart gently upon faith.',
    whyBeloved:
      '“There is no human heart except that it lies between two Fingers of the Most Merciful; whoever He wills He keeps steadfast.”',
    source: 'Jami‘ at-Tirmidhi 2140 (Sahih)',
    dailyPracticeTip: 'Recite this short Dua whenever feeling spiritually distracted or anxious.',
  },

  // TINY DAILY HABITS
  {
    id: 'fav_smile',
    category: 'habits',
    title: 'Warm, Ready Smile (Tabassum)',
    arabicTitle: 'التَّبَسُّمُ فِي وَجْهِ أَخِيك',
    subtitle: 'Never laughing boisterously—nearly always smiling with eyes & heart',
    isTinyDetail: true,
    description:
      '‘Abdullah ibn al-Harith (RA) testified: “I never saw anyone smile more frequently than the Messenger of Allah ﷺ.” Jarir ibn ‘Abdullah added: “He never met me without smiling at me.”',
    whyBeloved:
      'He transformed human warmth into worship: “Your smile in the face of your brother is charity.”',
    source: 'Jami‘ at-Tirmidhi 3641 & 1956 (Sahih)',
    dailyPracticeTip: 'Greet the very next person you see with a sincere, unhurried smile.',
  },
  {
    id: 'fav_salam_children',
    category: 'habits',
    title: 'Greeting Children & Saying Salam First',
    arabicTitle: 'السَّلَامُ عَلَى الصِّبْيَان',
    subtitle: 'Teaching dignity to children playing in Madinah alleys',
    isTinyDetail: true,
    description:
      'Anas (RA) walked with the Prophet ﷺ past children playing; the Prophet ﷺ smiled and warmly offered “As-Salamu ‘Alaykum” to them—and always initiated Salam before others.',
    whyBeloved:
      '“The person closest to Allah is the one who initiates the greeting of peace (Salam) first.”',
    source: 'Sahih al-Bukhari 6247 · Sunan Abi Dawud 5197',
    dailyPracticeTip: 'Greet family, neighbors, and children warmly with Salam first.',
  },
  {
    id: 'fav_right_cheek_sleep',
    category: 'habits',
    title: 'Resting on the Right Side with Right Hand Under Cheek',
    arabicTitle: 'النَّوْمُ عَلَى الشِّقِّ الأَيْمَن',
    subtitle: 'Quiet posture after Fajr Sunnah & before night slumber',
    isTinyDetail: true,
    description:
      'Before sleeping, after dusting his bed three times and reciting his Duas, he lay gently on his right side, tucking his right palm beneath his right cheek.',
    whyBeloved:
      'In this calm posture, he whispered: “Bismika Allahumma amutu wa ahya” (In Your Name I die and I live).',
    source: 'Sahih al-Bukhari 6314 · Sahih Muslim 2711',
    dailyPracticeTip: 'Dust your sheet, lie on your right side, and whisper Bismika Allahumma before sleep.',
  },
  {
    id: 'fav_consistent_small',
    category: 'habits',
    title: 'Small, Consistent Daily Deeds',
    arabicTitle: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلّ',
    subtitle: 'Treasuring steady sincerity over fleeting bursts',
    description:
      '‘A’ishah (RA) said that whatever voluntary act of worship the Prophet ﷺ loved and began, he kept doing it steadily for life—even when traveling or fatigued.',
    whyBeloved:
      '“The most beloved deeds to Allah are those done consistently, even if they are small.”',
    source: 'Sahih al-Bukhari 6464 · Sahih Muslim 783',
    dailyPracticeTip: 'Pick one tiny deed—5 Ayahs or 33 Tasbih—and guard it faithfully every day.',
  },
  {
    id: 'fav_mon_thu_fast',
    category: 'habits',
    title: 'Fasting Mondays & Thursdays + Loving Good Omens',
    arabicTitle: 'صَوْمُ الاِثْنَيْنِ وَالخَمِيسِ وَالتَّفَاؤُل',
    subtitle: 'Optimistic speech & presenting deeds to Allah while fasting',
    isTinyDetail: true,
    description:
      'He ﷺ loved hopeful, gentle names (changing harsh names of places/people into luminous ones like “Taybah”) and guarded Monday & Thursday fasts eagerly.',
    whyBeloved:
      '“Deeds are presented before Allah on Monday and Thursday, so I love for my deeds to be presented while I am fasting.”',
    source: 'Jami‘ at-Tirmidhi 747 · Sahih al-Bukhari 5776 · Sahih Muslim 1382',
    dailyPracticeTip: 'Speak hopeful words (fa’l hasan) and try fasting Monday or Thursday this week.',
  },
];

export const OTHER_PROPHETS_FAVORITES: OtherProphetFavoritesProfile[] = [
  {
    id: 'adam',
    nameEnglish: 'Prophet Adam (AS)',
    nameArabic: 'آدَمُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Father of Humanity · Safiyyullah',
    eraLabel: 'Creation & Dawn of Earth',
    summary:
      'Created directly by Allah’s Hand, taught the names of all things, and gifted both the greeting of Salam and the sacred Dua of sincere return.',
    signatureDuaOrHabit: '“Rabbana zalamna anfusana...” (Qur’an 7:23)',
    favorites: [
      {
        id: 'adam_salam',
        title: 'The Sacred Greeting of Peace (As-Salamu ‘Alaykum)',
        arabicTitle: 'السَّلَامُ عَلَيْكُم',
        categoryLabel: 'Manners & Greeting',
        detail:
          'Allah taught Adam (AS) to walk to a group of angels and greet them “As-Salamu ‘Alaykum”; they replied “Wa ‘Alaykumus-Salam wa Rahmatullah”—making peace his eternal family greeting.',
        source: 'Sahih al-Bukhari 6227',
      },
      {
        id: 'adam_dua',
        title: 'Words of Sincere Repentance (Kalimat)',
        arabicTitle: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا',
        categoryLabel: 'Beloved Dua',
        detail:
          'Rather than shifting blame, Adam (AS) loved immediate humility before Allah, reciting the tender words Allah Himself inspired into his heart.',
        source: "Qur'an 2:37 · 7:23",
        quranRef: { label: "Qur'an 7:23", surahNumber: 7, ayahNumber: 23 },
      },
      {
        id: 'adam_friday',
        title: 'Honoring Yawm al-Jumu‘ah (Friday)',
        arabicTitle: 'يَوْمُ الجُمُعَة',
        categoryLabel: 'Sacred Day',
        detail:
          'Created on Friday, placed in Paradise on Friday, and descended to Earth on Friday—marking Friday forever as humanity’s blessed day of mercy and return.',
        source: 'Sahih Muslim 854',
      },
      {
        id: 'adam_earth_steward',
        title: 'Cultivating Grains & Naming Creation',
        arabicTitle: 'تَعَلُّمُ الأَسْمَاءِ وَالزِّرَاعَة',
        categoryLabel: 'Stewardship',
        detail:
          'Taught the names and nature of plants, seeds, birds, and valleys; he loved planting wheat and tending the first earthly harvests for his children.',
        source: "Qur'an 2:31 · Tafsir Ibn Kathir",
        quranRef: { label: "Qur'an 2:31", surahNumber: 2, ayahNumber: 31 },
      },
    ],
  },
  {
    id: 'idris',
    nameEnglish: 'Prophet Idris (AS)',
    nameArabic: 'إِدْرِيسُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Man of Truth · Raised to a High Station',
    eraLabel: 'Early Generations After Adam',
    summary:
      'Known in authentic Islamic history for tireless learning, patient handcraft, and continuous Dhikr with every single stitch of his needle.',
    signatureDuaOrHabit: 'Saying SubhanAllah with every pull of the sewing thread',
    favorites: [
      {
        id: 'idris_stitching',
        title: 'Tailoring & Stitching with Continuous Dhikr',
        arabicTitle: 'الخِيَاطَةُ وَالتَّسْبِيح',
        categoryLabel: 'Craft & Small Habit',
        detail:
          'Before Idris (AS), people wore rough animal skins. He loved sewing fine garments neatly, never inserting his needle without saying “SubhanAllah” and never pulling it out without saying “Alhamdulillah”.',
        source: 'Al-Bidayah wan-Nihayah · Qisas al-Anbiya',
      },
      {
        id: 'idris_pen',
        title: 'Writing with the Reed Pen & Recording Wisdom',
        arabicTitle: 'الكِتَابَةُ بِالقَلَم',
        categoryLabel: 'Knowledge',
        detail:
          'Celebrated as the first Prophet to write with the pen (Al-Qalam), carefully preserving revealed guidance and sacred remembrance for future generations.',
        source: "Qur'an 19:56–57 · Al-Mustadrak",
        quranRef: { label: "Qur'an 19:56", surahNumber: 19, ayahNumber: 56 },
      },
      {
        id: 'idris_stars',
        title: 'Observing Stars, Seasons & Timekeeping',
        arabicTitle: 'عِلْمُ النُّجُومِ وَالمَوَاقِيت',
        categoryLabel: 'Study & Contemplation',
        detail:
          'Deeply loved studying celestial rhythms and mathematical order to serve prayer, sowing, and gratitude toward the Creator.',
        source: 'Qisas al-Anbiya (Ibn Kathir)',
      },
    ],
  },
  {
    id: 'nuh',
    nameEnglish: 'Prophet Nuh (AS)',
    nameArabic: 'نُوحٌ عَلَيْهِ السَّلَام',
    titleEnglish: 'A Deeply Grateful Servant · ‘Abdan Shakura',
    eraLabel: '950 Years of Steadfast Call',
    summary:
      'Allah honored Nuh (AS) with the tender title “Abdan Shakura” (a deeply grateful servant) because he cherished praising Allah over every tiny morsel and sip.',
    signatureDuaOrHabit: 'Praise upon every bite, sip, garment, and step',
    favorites: [
      {
        id: 'nuh_gratitude_meals',
        title: 'Saying Bismillah & Alhamdulillah on Every Bite & Sip',
        arabicTitle: 'الشُّكْرُ عَلَى الطَّعَامِ وَالشَّرَاب',
        categoryLabel: 'Tiny Gratitude Habit',
        detail:
          'Early scholars explained he was called “‘Abdan Shakura” in the Qur’an because he never ate a single bite, drank a sip of water, or put on a garment without warmly praising Allah for it.',
        source: "Qur'an 17:3 · Tafsir at-Tabari & Ibn Kathir",
        quranRef: { label: "Qur'an 17:3", surahNumber: 17, ayahNumber: 3 },
      },
      {
        id: 'nuh_carpentry',
        title: 'Carpentry & Patient Timberwork',
        arabicTitle: 'النِّجَارَةُ وَبِنَاءُ السَّفِينَة',
        categoryLabel: 'Beloved Craft',
        detail:
          'Tended trees, planed wooden planks, and built the Ark plank by plank under mockery—loving honest physical labor solely under Allah’s watchful Eyes.',
        source: "Qur'an 11:37 · 54:13",
        quranRef: { label: "Qur'an 11:37", surahNumber: 11, ayahNumber: 37 },
      },
      {
        id: 'nuh_dua',
        title: 'Whispered Surrender & Dua at Landfall',
        arabicTitle: 'رَبِّ أَنزِلْنِي مُنزَلًا مُّبَارَكًا',
        categoryLabel: 'Beloved Dua',
        detail:
          'Stepping onto peaceful ground at Mount Judi, he prayed that every landing place be blessed—and loved the gentle dove returning with a fresh olive twig of renewal.',
        source: "Qur'an 23:29 · 54:10",
        quranRef: { label: "Qur'an 23:29", surahNumber: 23, ayahNumber: 29 },
      },
    ],
  },
  {
    id: 'ibrahim',
    nameEnglish: 'Prophet Ibrahim (AS)',
    nameArabic: 'إِبْرَاهِيمُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Khalilullah · Intimate Friend of Allah',
    eraLabel: 'Ur · Haran · Levant · Makkah',
    summary:
      'Renowned across heavens and earth for unmatched generosity to strangers, gentle dignity, neatness of the Sunnah Fitrah, and unshakeable trust.',
    signatureDuaOrHabit: 'Never eating a meal alone — inviting guests warmly',
    favorites: [
      {
        id: 'ibrahim_hospitality',
        title: 'Generous Hospitality & Roasted Calf for Strangers',
        arabicTitle: 'إِكْرَامُ الضَّيْفِ بِالعِجْلِ الحَنِيذ',
        categoryLabel: 'Food & Hospitality',
        detail:
          'He hated eating alone—sometimes walking miles to find a guest to share his plate. When three strangers arrived, he hurried quietly without announcing, roasted a tender fatted calf, and served it swiftly.',
        source: "Qur'an 11:69 · 51:26",
        quranRef: { label: "Qur'an 51:26", surahNumber: 51, ayahNumber: 26 },
      },
      {
        id: 'ibrahim_fitrah',
        title: 'Cleanliness & the Ten Acts of Fitrah',
        arabicTitle: 'خِصَالُ الفِطْرَةِ وَالوَقَار',
        categoryLabel: 'Grooming & Dignity',
        detail:
          'First to practice circumcision, trim the mustache, use water in purification, comb hair neatly—and when he saw his first silver hair of age, he loved it saying: “O Lord, increase me in dignity (waqar).”',
        source: 'Sahih al-Bukhari 3356 · Sahih Muslim 261 · Al-Muwatta',
      },
      {
        id: 'ibrahim_makkah',
        title: 'Makkah Valley & Raising the Ka‘bah Walls with Isma‘il',
        arabicTitle: 'مَكَّةُ وَبِنَاءُ الكَعْبَة',
        categoryLabel: 'Sacred Place',
        detail:
          'Standing on Maqam Ibrahim to lay every stone of the Ka‘bah alongside his son while whispering: “Our Lord, accept this small service from us!”',
        source: "Qur'an 2:127 · 14:37",
        quranRef: { label: "Qur'an 2:127", surahNumber: 2, ayahNumber: 127 },
      },
      {
        id: 'ibrahim_hasbunallah',
        title: '“HasbunAllahu wa Ni‘mal-Wakil”',
        arabicTitle: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
        categoryLabel: 'Beloved Dua',
        detail:
          'The calm sentence he cherished in the blazing furnace—later echoed by Prophet Muhammad ﷺ at Hamra’ al-Asad.',
        source: 'Sahih al-Bukhari 4563',
        quranRef: { label: "Qur'an 3:173", surahNumber: 3, ayahNumber: 173 },
      },
    ],
  },
  {
    id: 'ismail',
    nameEnglish: 'Prophet Isma‘il (AS)',
    nameArabic: 'إِسْمَاعِيلُ عَلَيْهِ السَّلَام',
    titleEnglish: 'True to His Promise · Father of Arabian Lineage',
    eraLabel: 'Makkah Sanctuary',
    summary:
      'Raised beside Zamzam in quiet obedience, loving archery, horsemanship, pure Arabic eloquence, and guiding his household to prayer.',
    signatureDuaOrHabit: 'Gentle obedience & mastery of bow and steed',
    favorites: [
      {
        id: 'ismail_archery',
        title: 'Archery & Noble Horsemanship',
        arabicTitle: 'الرِّمَايَةُ وَالفُرُوسِيَّة',
        categoryLabel: 'Beloved Skill',
        detail:
          'Prophet Muhammad ﷺ watched young companions practicing archery and encouraged them: “Shoot, O sons of Isma‘il, for your forefather Isma‘il was a master archer!” He was also the first to tame and ride Arabian steeds gracefully.',
        source: 'Sahih al-Bukhari 2899 · Qisas al-Anbiya',
      },
      {
        id: 'ismail_zamzam',
        title: 'Blessed Zamzam Water & Valley of Bakkah',
        arabicTitle: 'مَاءُ زَمْزَمَ وَبَكَّة',
        categoryLabel: 'Sacred Place & Drink',
        detail:
          'Grew up drinking the pure spring of Zamzam that burst beneath his tiny heels, welcoming passing Jurhum caravans to share its blessing honestly.',
        source: 'Sahih al-Bukhari 3364',
      },
      {
        id: 'ismail_prayer_family',
        title: 'Prompting His Household to Salah & Zakah',
        arabicTitle: 'صَادِقُ الوَعْدِ وَالأَمْرُ بِالصَّلَاة',
        categoryLabel: 'Character & Worship',
        detail:
          'The Qur’an specifically praises how deeply he loved keeping every tiny promise and lovingly reminding his family of Salah and charity.',
        source: "Qur'an 19:54–55",
        quranRef: { label: "Qur'an 19:55", surahNumber: 19, ayahNumber: 55 },
      },
    ],
  },
  {
    id: 'yaqub',
    nameEnglish: 'Prophet Ya‘qub (AS)',
    nameArabic: 'يَعْقُوبُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Israel · Paragon of Beautiful Patience',
    eraLabel: 'Canaan / Levant',
    summary:
      'Loved quiet endurance without bitterness, pouring unspoken sorrow strictly to Allah while never losing tender hope for reunion.',
    signatureDuaOrHabit: '“Sabrun Jamil” — complaining sorrow only to Allah',
    favorites: [
      {
        id: 'yaqub_sabr',
        title: '“Beautiful Patience” (Sabrun Jamil) Without Grumbling',
        arabicTitle: 'فَصَبْرٌ جَمِيل',
        categoryLabel: 'Character Habit',
        detail:
          'Through decades of separation from Yusuf (AS), he refused to lash out at people, loving silent dignity: “I complain of my grief and sorrow only to Allah.”',
        source: "Qur'an 12:18 & 12:86",
        quranRef: { label: "Qur'an 12:86", surahNumber: 12, ayahNumber: 86 },
      },
      {
        id: 'yaqub_hope',
        title: 'Never Despairing of Allah’s Gentle Relief (Rawh)',
        arabicTitle: 'لَا تَيْأَسُوا مِن رَّوْحِ اللَّه',
        categoryLabel: 'Spiritual Outlook',
        detail:
          'He urged his sons with unfailing optimism—sensing the faint scent of Yusuf’s tunic across miles because a heart attached to Allah recognizes mercy early.',
        source: "Qur'an 12:87 & 12:94",
        quranRef: { label: "Qur'an 12:87", surahNumber: 12, ayahNumber: 87 },
      },
      {
        id: 'yaqub_shepherd_milk',
        title: 'Simple Flock-Tending & Abstaining from Luxuries in Humility',
        arabicTitle: 'التَّوَاضُعُ وَرَعْيُ الغَنَم',
        categoryLabel: 'Lifestyle & Food',
        detail:
          'Lived simply among green pastures, fasting gently and abstaining voluntarily out of devotion to Allah (referenced in 3:93).',
        source: "Qur'an 3:93 · Tafsir Ibn Kathir",
        quranRef: { label: "Qur'an 3:93", surahNumber: 3, ayahNumber: 93 },
      },
    ],
  },
  {
    id: 'yusuf',
    nameEnglish: 'Prophet Yusuf (AS)',
    nameArabic: 'يُوسُفُ عَلَيْهِ السَّلَام',
    titleEnglish: 'As-Siddiq · Beauty of Soul & Mercy',
    eraLabel: 'Canaan & Egypt',
    summary:
      'Loved mercy over vengeance, disciplined stewardship of harvests during famine, and asking to depart this life as an upright Muslim.',
    signatureDuaOrHabit: '“No blame upon you today” — erasing old wounds completely',
    favorites: [
      {
        id: 'yusuf_forgiveness',
        title: 'Immediate Forgiveness Without Reminders of Past Harm',
        arabicTitle: 'لَا تَثْرِيبَ عَلَيْكُمُ اليَوْم',
        categoryLabel: 'Heart & Manners',
        detail:
          'At the summit of Egyptian power, facing brothers who threw him into a well, he loved immediate grace: “No reproach upon you today; may Allah forgive you.”',
        source: "Qur'an 12:92",
        quranRef: { label: "Qur'an 12:92", surahNumber: 12, ayahNumber: 92 },
      },
      {
        id: 'yusuf_grain',
        title: 'Honest Stewardship & Storing Grain on the Stalk',
        arabicTitle: 'حِفْظُ الحُبُوبِ فِي سُنْبُلِهَا',
        categoryLabel: 'Wisdom & Food',
        detail:
          'He loved systematic care so not a single grain was wasted during seven years of abundance, leaving wheat preserved naturally inside its ear to feed nations.',
        source: "Qur'an 12:47 & 12:55",
        quranRef: { label: "Qur'an 12:55", surahNumber: 12, ayahNumber: 55 },
      },
      {
        id: 'yusuf_dua',
        title: 'Dua to Die as a Muslim Joined with the Righteous',
        arabicTitle: 'تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِين',
        categoryLabel: 'Beloved Dua',
        detail:
          'Right after thanking Allah for palace, reunion, and dream fulfillment, his greatest wish wasn’t longer rule—it was departing upon pure faith.',
        source: "Qur'an 12:101",
        quranRef: { label: "Qur'an 12:101", surahNumber: 12, ayahNumber: 101 },
      },
    ],
  },
  {
    id: 'ayyub',
    nameEnglish: 'Prophet Ayyub (AS)',
    nameArabic: 'أَيُّوبُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Master of Patient Constancy',
    eraLabel: 'Hawran / Levant',
    summary:
      'Endured long trials with spotless courtesy toward Allah—cherishing cool spring water, gratitude in illness, and loving gratitude toward his faithful wife.',
    signatureDuaOrHabit: '“Harm has touched me, and You are the Most Merciful” (21:83)',
    favorites: [
      {
        id: 'ayyub_courtesy_dua',
        title: 'Polite, Tender Appeal Without Complaining Against Allah',
        arabicTitle: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِين',
        categoryLabel: 'Adab & Dua',
        detail:
          'He never said “Why did You test me?” Instead he loved speaking politely to his Lord, attributing ease to Allah and placing gentle hope solely in Divine Mercy.',
        source: "Qur'an 21:83",
        quranRef: { label: "Qur'an 21:83", surahNumber: 21, ayahNumber: 83 },
      },
      {
        id: 'ayyub_cool_spring',
        title: 'Bathing & Drinking From the Cool Healing Spring',
        arabicTitle: 'مُغْتَسَلٌ بَارِدٌ وَشَرَاب',
        categoryLabel: 'Purity & Drink',
        detail:
          'Allah answered his patience with a crystal-cool spring emerging beneath his foot: refreshing for his skin and sweet to drink.',
        source: "Qur'an 38:42",
        quranRef: { label: "Qur'an 38:42", surahNumber: 38, ayahNumber: 42 },
      },
      {
        id: 'ayyub_golden_locusts',
        title: 'Gathering Golden Locusts & Keeping Integrity',
        arabicTitle: 'جَرَادٌ مِن ذَهَب',
        categoryLabel: 'Hadith Event',
        detail:
          'While bathing after recovery, a shower of golden locusts rained down. Gathering them in his robe, when asked why, he replied smiling: “O Lord, who ever gets enough of Your bounty?”',
        source: 'Sahih al-Bukhari 279',
      },
    ],
  },
  {
    id: 'shuayb',
    nameEnglish: 'Prophet Shu‘ayb (AS)',
    nameArabic: 'شُعَيْبٌ عَلَيْهِ السَّلَام',
    titleEnglish: 'Khatib al-Anbiya’ · Orator of the Prophets',
    eraLabel: 'Madyan (Northwest Arabia)',
    summary:
      'Prized eloquent gentle persuasion, crystal honesty in marketplace weights, and peaceful pastoral life.',
    signatureDuaOrHabit: 'Fair measure on every scale & tender truthful speech',
    favorites: [
      {
        id: 'shuayb_honest_scales',
        title: 'Exact Fairness in Smallest Weights & Measures',
        arabicTitle: 'أَوْفُوا الكَيْلَ وَالمِيزَانَ بِالقِسْط',
        categoryLabel: 'Integrity',
        detail:
          'He cherished upright trade down to the last grain, reminding merchants that a small lawful livelihood blessed by Allah outweighs mountains of cheated gain.',
        source: "Qur'an 11:84–86",
        quranRef: { label: "Qur'an 11:85", surahNumber: 11, ayahNumber: 85 },
      },
      {
        id: 'shuayb_eloquence',
        title: 'Graceful, Caring Speech (Khatib al-Anbiya’)',
        arabicTitle: 'خَطِيبُ الأَنْبِيَاء',
        categoryLabel: 'Speech & Counsel',
        detail:
          'Known as the most eloquent speaker among the Prophets—always blending firm clarity with sincere warmth: “I only intend reform as much as I am able.”',
        source: "Qur'an 11:88",
        quranRef: { label: "Qur'an 11:88", surahNumber: 11, ayahNumber: 88 },
      },
      {
        id: 'shuayb_flocks',
        title: 'Peaceful Pastoral Hospitality in Madyan',
        arabicTitle: 'رَعْيُ الغَنَمِ وَالكَرَم',
        categoryLabel: 'Home & Nature',
        detail:
          'Welcomed weary traveler Musa (AS) immediately with fresh water, calm refuge, and honorable marriage without burdening him.',
        source: "Qur'an 28:25–27",
      },
    ],
  },
  {
    id: 'musa',
    nameEnglish: 'Prophet Musa (AS)',
    nameArabic: 'مُوسَىٰ عَلَيْهِ السَّلَام',
    titleEnglish: 'Kalimullah · Spoken to Directly by Allah',
    eraLabel: 'Egypt · Madyan · Sinai',
    summary:
      'Combined immense strength with breathtaking chivalry—cherishing a simple shepherd’s staff, defending the vulnerable, and conversing intimately with Allah.',
    signatureDuaOrHabit: '“Rabbi inni lima anzalta ilayya min khayrin faqir” (28:24)',
    favorites: [
      {
        id: 'musa_staff',
        title: 'His Simple Wooden Shepherd’s Staff (‘Asa)',
        arabicTitle: 'العَصَا المُبَارَكَة',
        categoryLabel: 'Everyday Tool',
        detail:
          'When Allah gently asked what was in his right hand, Musa (AS) spoke warmly about his humble staff: “I lean upon it, and knock down tender leaves for my sheep with it, and I have many other small uses for it.”',
        source: "Qur'an 20:17–18",
        quranRef: { label: "Qur'an 20:18", surahNumber: 20, ayahNumber: 18 },
      },
      {
        id: 'musa_madyan_service',
        title: 'Chivalrous Help Without Seeking Reward',
        arabicTitle: 'المُرُوءَةُ وَالسَّقْيُ بِالمَجَّان',
        categoryLabel: 'Character Habit',
        detail:
          'Exhausted, hungry, and barefoot in Madyan, he still rushed to lift the heavy stone and water the flocks of two shy sisters before retreating quietly into the shade.',
        source: "Qur'an 28:23–24",
        quranRef: { label: "Qur'an 28:24", surahNumber: 28, ayahNumber: 24 },
      },
      {
        id: 'musa_tuwa_dua',
        title: 'Dua for an Expanded Chest & Gentle Tongue',
        arabicTitle: 'رَبِّ اشْرَحْ لِي صَدْرِي',
        categoryLabel: 'Beloved Dua',
        detail:
          'Loved asking Allah to expand his heart, ease his task, and loosen any knot in speech so people could understand truth clearly—paired with brotherhood alongside Harun (AS).',
        source: "Qur'an 20:25–32",
        quranRef: { label: "Qur'an 20:25", surahNumber: 20, ayahNumber: 25 },
      },
    ],
  },
  {
    id: 'dawud',
    nameEnglish: 'Prophet Dawud (AS)',
    nameArabic: 'دَاوُودُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Most Devoted of Worshipers · Psalmist King',
    eraLabel: 'Jerusalem & Judean Hills',
    summary:
      'Though a mighty sovereign, Dawud (AS) cherished earning his daily bread by his own hands, alternating fasts, dividing his night, and reciting Zabur in soul-stirring melody.',
    signatureDuaOrHabit: 'Eating strictly from his own armor craft & Alternate-Day Fasting',
    favorites: [
      {
        id: 'dawud_own_hands',
        title: 'Earning Daily Bread Solely From His Own Ironcraft',
        arabicTitle: 'كَسْبُ اليَدِ وَصِنَاعَةُ الدُّرُوع',
        categoryLabel: 'Work & Food',
        detail:
          'Prophet Muhammad ﷺ highlighted him as the pinnacle of dignity: “The Prophet Dawud (AS) never ate except from the lawful earning of his own two hands (making chainmail coats).”',
        source: 'Sahih al-Bukhari 2072 · Qur’an 21:80',
        quranRef: { label: "Qur'an 21:80", surahNumber: 21, ayahNumber: 80 },
      },
      {
        id: 'dawud_fast_prayer',
        title: 'Fast of Dawud (Every Other Day) & Night Rhythm',
        arabicTitle: 'صِيَامُ دَاوُودَ وَقِيَامُه',
        categoryLabel: 'Beloved Worship',
        detail:
          '“The most beloved fast to Allah is the fast of Dawud: he fasted one day and broke fast the next. And the most beloved prayer is his: he slept half the night, stood in prayer a third, and slept a sixth.”',
        source: 'Sahih al-Bukhari 1131 · Sahih Muslim 1159',
      },
      {
        id: 'dawud_melody',
        title: 'Sweet Voice Reciting Psalms While Mountains Echoed',
        arabicTitle: 'تَسْبِيحُ الجِبَالِ وَالطَّيْر',
        categoryLabel: 'Recitation',
        detail:
          'When Dawud (AS) recited the Zabur in his tender, yearning voice, wild birds paused overhead and granite mountains echoed his Tasbih morning and evening.',
        source: "Qur'an 34:10 · 38:18–19 · Sahih Bukhari 5048",
        quranRef: { label: "Qur'an 34:10", surahNumber: 34, ayahNumber: 10 },
      },
    ],
  },
  {
    id: 'sulayman',
    nameEnglish: 'Prophet Sulayman (AS)',
    nameArabic: 'سُلَيْمَانُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Wise Monarch of Gratitude',
    eraLabel: 'Jerusalem',
    summary:
      'Commanded winds and jinn, yet cherished pausing his entire army for a tiny ant, caring tenderly for noble horses, and asking to remain grateful.',
    signatureDuaOrHabit: 'Smiling gently at a small ant & thanking Allah for blessings',
    favorites: [
      {
        id: 'sulayman_ant',
        title: 'Smiling at the Smallest Ant & Safeguarding Creation',
        arabicTitle: 'تَبَسُّمُ سُلَيْمَانَ لِلنَّمْلَة',
        categoryLabel: 'Tiny Detail & Mercy',
        detail:
          'Hearing an ant warn her colony to step indoors lest horses crush them unknowingly, Sulayman (AS) smiled broadly in amusement and gratitude—and prayed immediately not to be blinded by power.',
        source: "Qur'an 27:18–19",
        quranRef: { label: "Qur'an 27:19", surahNumber: 27, ayahNumber: 19 },
      },
      {
        id: 'sulayman_horses',
        title: 'Purebred Arabian Steeds (Safinat al-Jiyad)',
        arabicTitle: 'الصَّافِنَاتُ الجِيَاد',
        categoryLabel: 'Animals',
        detail:
          'He deeply loved inspecting noble thoroughbred horses, gently stroking their necks and legs—and instantly disciplined himself when admiring them nearly delayed ‘Asr remembrance.',
        source: "Qur'an 38:31–33",
        quranRef: { label: "Qur'an 38:31", surahNumber: 38, ayahNumber: 31 },
      },
      {
        id: 'sulayman_gratitude_dua',
        title: '“Rabbi Awzi‘ni an Ashkura Ni‘matak...”',
        arabicTitle: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ',
        categoryLabel: 'Beloved Dua',
        detail:
          'He loved begging Allah for the inspiration to recognize and thank Him for every blessing bestowed on both himself and his parents.',
        source: "Qur'an 27:19",
      },
    ],
  },
  {
    id: 'yunus',
    nameEnglish: 'Prophet Yunus (AS)',
    nameArabic: 'يُونُسُ عَلَيْهِ السَّلَام',
    titleEnglish: 'Dhun-Nun · Companion of Deep Repentance',
    eraLabel: 'Nineveh & Mediterranean Coast',
    summary:
      'Known in heaven for constant quiet Dhikr in times of ease—which saved him inside the deep darkness of sea, night, and whale.',
    signatureDuaOrHabit: '“La ilaha illa Anta, Subhanaka inni kuntu minaz-zalimin”',
    favorites: [
      {
        id: 'yunus_tasbih',
        title: 'Habitual Tasbih During Calm & Prosperity',
        arabicTitle: 'التَّسْبِيحُ فِي الرَّخَاء',
        categoryLabel: 'Daily Habit',
        detail:
          'Allah declares in Surah As-Saffat: “Had he not been among those who constantly glorified Allah in ease, he would have remained in its belly until Resurrection.”',
        source: "Qur'an 37:143–144 · 21:87",
        quranRef: { label: "Qur'an 21:87", surahNumber: 21, ayahNumber: 87 },
      },
      {
        id: 'yunus_yaqtin',
        title: 'Shade & Cooling Leaves of the Gourd Plant (Yaqtin)',
        arabicTitle: 'شَجَرَةُ اليَقْطِين',
        categoryLabel: 'Nature & Healing',
        detail:
          'When he was cast onto the shore weak and exhausted, Allah tenderly grew a lush bottle-gourd vine over him—whose broad leaves kept flies away and cooled his fragile skin.',
        source: "Qur'an 37:146",
        quranRef: { label: "Qur'an 37:146", surahNumber: 37, ayahNumber: 146 },
      },
    ],
  },
  {
    id: 'zakariyya_yahya',
    nameEnglish: 'Prophets Zakariyya & Yahya (AS)',
    nameArabic: 'زَكَرِيَّا وَيَحْيَىٰ عَلَيْهِمَا السَّلَام',
    titleEnglish: 'Lamps of the Sanctuary · Tenderness & Devotion',
    eraLabel: 'Bayt al-Maqdis (Jerusalem)',
    summary:
      'Father and son united by quiet whispered prayers inside the Mihrab, fresh seasonal fruits, gentle compassion (Hanan), and wholehearted sincerity.',
    signatureDuaOrHabit: 'Whispered secret Dua in the quiet Mihrab sanctuary',
    favorites: [
      {
        id: 'zak_mihrab',
        title: 'Whispered Secret Supplication Inside the Mihrab',
        arabicTitle: 'النِّدَاءُ الخَفِيُّ فِي المِحْرَاب',
        categoryLabel: 'Worship',
        detail:
          'Standing peacefully in prayer away from crowds, elderly Zakariyya (AS) loved whispering private heartfelt Duas to Allah—never once despairing of being heard.',
        source: "Qur'an 19:3–4 · 3:38",
        quranRef: { label: "Qur'an 19:3", surahNumber: 19, ayahNumber: 3 },
      },
      {
        id: 'yahya_hanan',
        title: 'Tenderness Toward Parents, Animals & Out-of-Season Fruit',
        arabicTitle: 'الحَنَانُ وَالبِرُّ وَالفَاكِهَة',
        categoryLabel: 'Character & Provision',
        detail:
          'Zakariyya (AS) marveled at fresh summer/winter fruits provided in Maryam’s sanctuary; his son Yahya (AS) embodied Hanan—an extraordinary gentleness toward children, parents, and all small creatures.',
        source: "Qur'an 3:37 · 19:12–14",
        quranRef: { label: "Qur'an 19:13", surahNumber: 19, ayahNumber: 13 },
      },
    ],
  },
  {
    id: 'isa',
    nameEnglish: 'Prophet ‘Isa (AS)',
    nameArabic: 'عِيسَىٰ عَلَيْهِ السَّلَام',
    titleEnglish: 'Al-Masih · Word & Spirit from Allah',
    eraLabel: 'Bethlehem · Nazareth · Jerusalem',
    summary:
      'Chose radiant poverty over gold, loving olive groves, barefoot simplicity, fresh spring greens, tending the sick, and unconditional gentleness toward his blessed mother.',
    signatureDuaOrHabit: 'Simplicity, healing mercy & honoring his mother Maryam (AS)',
    favorites: [
      {
        id: 'isa_simplicity',
        title: 'Light Travel, Wild Herbs, Olives & Cool Stream Water',
        arabicTitle: 'الزُّهْدُ وَالسَّيَاحَةُ فِي الأَرْض',
        categoryLabel: 'Lifestyle & Food',
        detail:
          'Classical traditions recall ‘Isa (AS) owning scarcely more than a wool garment, wooden cup, and comb—delighting in simple wild greens, olive oil, dates, and pure spring water while sleeping beneath open skies.',
        source: 'Sahih al-Bukhari 3442 · Kitab az-Zuhd',
      },
      {
        id: 'isa_mother',
        title: 'Deep Devoted Tenderness Toward His Mother Maryam (AS)',
        arabicTitle: 'بَرًّا بِوَالِدَتِي',
        categoryLabel: 'Family Devotion',
        detail:
          'From his very first words as an infant in the cradle, he proclaimed his love of Salah, Zakah, and being fiercely gentle—never domineering—toward his mother.',
        source: "Qur'an 19:31–32",
        quranRef: { label: "Qur'an 19:32", surahNumber: 19, ayahNumber: 32 },
      },
      {
        id: 'isa_healing_table',
        title: 'Healing the Outcast & Prayer of the Heavenly Table (Al-Ma’idah)',
        arabicTitle: 'إِبْرَاءُ الأَكْمَهِ وَالمَائِدَة',
        categoryLabel: 'Mercy & Dua',
        detail:
          'Loved laying soothing hands by Allah’s leave upon the blind and leprous whom society ignored, and praying that a blessed meal become “an Eid for the first and last of us.”',
        source: "Qur'an 3:49 · 5:114",
        quranRef: { label: "Qur'an 5:114", surahNumber: 5, ayahNumber: 114 },
      },
    ],
  },
];
