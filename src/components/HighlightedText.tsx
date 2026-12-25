import React from 'react';

export type HighlightTone =
  | 'inverse'
  | 'gold'
  | 'emerald'
  | 'sky'
  | 'violet'
  | 'teal'
  | 'indigo'
  | 'amber'
  | 'rose'
  | 'caution';

/**
 * 10-color semantic + expressive highlight system:
 * - inverse : High-contrast inverted ink — Allah, Divine Names, Prophets, Scripture, Fard & Sahih Sources
 * - gold    : Warm gold — Salah, Worship, Dua, Dhikr, Mercy, Light, Guidance & Paradise
 * - emerald : Calm emerald — Faith, Iman, Believers, Peace, Patience, Gratitude, Heart & Healing
 * - sky     : Crisp sky-blue — Creation, Cosmos, Nature, Heavens, Earth, Water & Sun/Moon
 * - violet  : Soft violet — Rulings, Law, Covenant, Justice, Family, Duty & Accountability
 * - teal    : Fresh teal — Knowledge, Wisdom, Books, Tafsir, Study, Reflection & Insight
 * - indigo  : Deep indigo — Mankind, Companions, Nations, History, Community & Messengers' Stories
 * - amber   : Warm amber — Time, Deeds, Path, Striving, Travel, Effort & Daily Actions
 * - rose    : Soft rose — Love, Kindness, Beauty, Charity, Purity, Generosity & Joy
 * - caution : Soft crimson caution — Warnings, Prohibitions, Sins, Shaytan, Trials & Hellfire
 */
const MULTI_WORD_OR_SACRED_TERMS: { terms: string[]; tone: HighlightTone }[] = [
  {
    tone: 'inverse',
    terms: [
      'Messenger of Allah',
      'Seal of the Prophets',
      'Oneness of Allah',
      'Lord of the Worlds',
      'Owner of Sovereignty',
      'All-Merciful',
      'Most Merciful',
      'Most Compassionate',
      'Most High',
      'Most Great',
      'Most Forgiving',
      'All-Knowing',
      'All-Wise',
      'All-Hearing',
      'All-Seeing',
      'Ever-Living',
      'Sustainer of all',
      'Self-Sufficient',
      'Originator of',
      'Compulsory (Fard)',
      'Sahih al-Bukhari',
      'Sahih Muslim',
      'Sunan Abi Dawud',
      'Jami‘ at-Tirmidhi',
      'Sunan an-Nasa’i',
      'Sunan Ibn Majah',
      'Musnad Ahmad',
      'Surah Al-Fatihah',
      'Ayat al-Kursi',
      'Takbirat al-Ihram',
      'Day of Judgment',
      'Day of Resurrection',
      'Day of Recompense',
      'Last Day',
      'Straight Path',
      'La ilaha illallah',
      'SubhanAllah',
      'Alhamdulillah',
      'Astaghfirullah',
      'Bismillah',
      'Muhammad',
      'Prophet',
      'Prophets',
      'Messenger',
      'Messengers',
      'Qur’an',
      "Qur'an",
      'Quran',
      'Holy Quran',
      'Torah',
      'Tawrat',
      'Gospel',
      'Injeel',
      'Psalms',
      'Zabur',
      'Gabriel',
      'Jibreel',
      'Allah',
      'Allahu',
      'Khuda',
      'Rabb',
      'Rasool',
      'Nabi',
      'Paighambar',
      'Compulsory',
      'Obligatory',
      'Mandatory',
      'Essential',
      'Fard',
      'Farz',
      'Wajib',
      'Pillar',
      'Pillars',
      'Tawhid',
      'Tawheed',
      'Monotheism',
      'Shahadah',
      'Lord',
      'Creator',
      'Sustainer',
      'Almighty',
      'Sovereign',
      'Ibrahim',
      'Musa',
      'Isa',
      'Nuh',
      'Adam',
      'Yusuf',
      'Dawud',
      'Sulayman',
      'Ayyub',
      'Yunus',
      'Isma‘il',
      'Ismail',
      'Ya‘qub',
      'Yaqub',
      'Zakariyya',
      'Yahya',
      'Maryam',
      'Harun',
      'Hud',
      'Salih',
      'Shuayb',
      'Lut',
      'Ka‘bah',
      'Kaaba',
      'Makkah',
      'Mecca',
      'Madinah',
      'Medina',
      'Al-Aqsa',
      'Laylatul Qadr',
      'Night of Decree',
      'Al-Bukhari',
      'Al-Rahman',
      'Al-Rahim',
      'Maalik',
      'Khaliq',
      'Raaziq',
      'Subhanahu',
    ],
  },
  {
    tone: 'gold',
    terms: [
      'Allahu Akbar',
      'Al-Fatihah',
      'Tashahhud',
      'Durood Ibrahim',
      'Sajdah Sahw',
      'Sajdah Tilawah',
      'Istikharah',
      'Tahajjud',
      'Taraweeh',
      'Jumu‘ah',
      'Jumuah',
      'Janazah',
      'Rawatib',
      'Tuma’ninah',
      'Tayammum',
      'Salawat',
      'Most Beloved',
      'Good News',
      'Glad Tidings',
      'Namaz',
      'Salah',
      'Salat',
      'Prayer',
      'Prayers',
      'Pray',
      'Praying',
      'Worship',
      'Worshipping',
      'Worshippers',
      'Ibadat',
      'Ibadah',
      'Wudu',
      'Wuzu',
      'Ablution',
      'Ghusl',
      'Taharat',
      'Purification',
      'Adhan',
      'Azan',
      'Iqamah',
      'Khutbah',
      'Qiblah',
      'Ruku‘',
      'Ruku',
      'I‘tidal',
      'Sujud',
      'Sajda',
      'Prostration',
      'Prostrate',
      'Jalsah',
      'Taslim',
      'Qunut',
      'Takbir',
      'Rakah',
      'Rak‘ah',
      'Rak‘ahs',
      'Dhikr',
      'Zikr',
      'Adhkar',
      'Remembrance',
      'Tasbih',
      'Durood',
      'Dua',
      'Duas',
      'Supplication',
      'Supplications',
      'Istighfar',
      'Ramadan',
      'Ramazan',
      'Fasting',
      'Roza',
      'Sahoor',
      'Suhoor',
      'Iftar',
      'Hajj',
      'Umrah',
      'Paradise',
      'Jannah',
      'Jannat',
      'Firdaws',
      'Guidance',
      'Guide',
      'Guides',
      'Guided',
      'Hidayat',
      'Hidayah',
      'Forgiveness',
      'Maghfirat',
      'Maghfirah',
      'Repentance',
      'Repent',
      'Tawbah',
      'Mercy',
      'Merciful',
      'Rehmat',
      'Rahmat',
      'Blessing',
      'Blessings',
      'Blessed',
      'Bless',
      'Barakah',
      'Barkat',
      'Grace',
      'Bounty',
      'Fazl',
      'Favor',
      'Favors',
      'Light',
      'Noor',
      'Nur',
      'Roshni',
      'Taqwa',
      'Piety',
      'God-conscious',
      'God-fearing',
      'Sincerity',
      'Ikhlas',
      'Revelation',
      'Revealed',
      'Nazil',
      'Wahi',
      'Recompense',
      'Throne',
      'Kursi',
      'Praise',
      'Praised',
      'Glorify',
      'Glorification',
      'Devotion',
      'Intercession',
      'Ameen',
      'Inshallah',
      'Mashallah',
      'Sawab',
      'Ajar',
      'Jaza',
    ],
  },
  {
    tone: 'emerald',
    terms: [
      'Good Deeds',
      'Righteous Deeds',
      'Trustworthiness',
      'Truthfulness',
      'Steadfastness',
      'Perseverance',
      'Inner Peace',
      'Pure Heart',
      'Righteousness',
      'Righteous',
      'Believers',
      'Believer',
      'Believing',
      'Believe',
      'Believed',
      'Momin',
      'Momineen',
      'Faithful',
      'Faith',
      'Iman',
      'Emaan',
      'Sunnah',
      'Sunnat',
      'Peace',
      'Peaceful',
      'Serenity',
      'Salam',
      'Angels',
      'Angel',
      'Farishte',
      'Malaikah',
      'Purify',
      'Purifies',
      'Pure',
      'Cleanse',
      'Cleanliness',
      'Purity',
      'Paak',
      'Humility',
      'Humble',
      'Ajizi',
      'Modesty',
      'Haya',
      'Trust',
      'Tawakkul',
      'Rely',
      'Reliance',
      'Hope',
      'Hopeful',
      'Umeed',
      'Reward',
      'Rewarded',
      'Rewards',
      'Garden',
      'Gardens',
      'Protection',
      'Safeguard',
      'Protected',
      'Protector',
      'Hifazat',
      'Guardian',
      'Refuge',
      'Salvation',
      'Najat',
      'Forgive',
      'Forgiven',
      'Forgives',
      'Maaf',
      'Bakhsh',
      'Pardon',
      'Pardoned',
      'Tranquility',
      'Sakinah',
      'Sukoon',
      'Patience',
      'Patient',
      'Sabr',
      'Steadfast',
      'Endurance',
      'Gratitude',
      'Grateful',
      'Thankful',
      'Shukr',
      'Shukar',
      'Obedience',
      'Obey',
      'Farmanbardari',
      'Pious',
      'Devout',
      'Goodness',
      'Neki',
      'Nek',
      'Bhalai',
      'Comfort',
      'Contentment',
      'Rida',
      'Healed',
      'Healing',
      'Cure',
      'Shifa',
      'Excellence',
      'Ihsan',
      'Heart',
      'Hearts',
      'Dil',
      'Qalb',
      'Soul',
      'Souls',
      'Rooh',
      'Jaan',
      'Success',
      'Successful',
      'Kamyabi',
      'Falah',
      'Relief',
      'Ease',
      'Asani',
      'Shelter',
    ],
  },
  {
    tone: 'sky',
    terms: [
      'Signs of Allah',
      'Day and Night',
      'Night and Day',
      'Heavens and Earth',
      'Heavens and the Earth',
      'Creation',
      'Created',
      'Creates',
      'Create',
      'Paida',
      'Banaya',
      'Universe',
      'Cosmos',
      'Heavens',
      'Heaven',
      'Aasman',
      'Sky',
      'Skies',
      'Earth',
      'Zameen',
      'Stars',
      'Star',
      'Sitare',
      'Sun',
      'Suraj',
      'Moon',
      'Chaand',
      'Mountains',
      'Mountain',
      'Pahad',
      'Oceans',
      'Ocean',
      'Sea',
      'Seas',
      'Samandar',
      'Rivers',
      'River',
      'Darya',
      'Rain',
      'Baarish',
      'Water',
      'Paani',
      'Trees',
      'Tree',
      'Wind',
      'Hawa',
      'Clouds',
      'Cloud',
      'Night',
      'Raat',
      'Daytime',
      'Din',
      'Dawn',
      'Fajr',
      'Subah',
      'Morning',
      'Evening',
      'Shaam',
      'Darkness',
      'Andhera',
      'Signs',
      'Sign',
      'Nishani',
      'Nishaniyan',
      'Nature',
      'Earthly',
      'World',
      'Worlds',
      'Duniya',
      'Life',
      'Zindagi',
      'Alive',
      'Living',
      'Breathe',
      'Breath',
      'Seeds',
      'Seed',
      'Fruits',
      'Fruit',
      'Gardens',
    ],
  },
  {
    tone: 'teal',
    terms: [
      'People of Understanding',
      'Ibn Kathir',
      'Al-Muwatta',
      'Tirmidhi',
      'Abu Dawud',
      'Nasa’i',
      'Ibn Majah',
      'Clear Proof',
      'Knowledge',
      'Know',
      'Knowing',
      'Knows',
      'Jaano',
      'Janta',
      'Ilm',
      'Wisdom',
      'Wise',
      'Hikmah',
      'Hikmat',
      'Intellect',
      'Aqal',
      'Reasoning',
      'Reason',
      'Mind',
      'Zehn',
      'Ponder',
      'Reflect',
      'Reflection',
      'Ghaur',
      'Fikr',
      'Contemplate',
      'Contemplation',
      'Understand',
      'Understanding',
      'Samajh',
      'Insight',
      'Evidence',
      'Proof',
      'Daleel',
      'Lesson',
      'Lessons',
      'Sabaq',
      'Arabic',
      'Meaning',
      'Meanings',
      'Matlab',
      'Root',
      'Linguistic',
      'Grammar',
      'Pronunciation',
      'Read',
      'Padh',
      'Parh',
      'Recite',
      'Recitation',
      'Tilawat',
      'Pen',
      'Qalam',
      'Book',
      'Kitab',
      'Scripture',
      'Tafsir',
      'Tafseer',
      'Hadith',
      'Hadiths',
      'Surah',
      'Ayah',
      'Ayat',
      'Verse',
      'Verses',
      'Teach',
      'Teaches',
      'Teaching',
      'Learn',
      'Learning',
      'Memorize',
      'Hifz',
      'Study',
      'Remember',
      'Yaad',
      'Question',
      'Answer',
      'Jawab',
      'Explain',
      'Explanation',
    ],
  },
  {
    tone: 'violet',
    terms: [
      'Moral Responsibility',
      'Social Justice',
      'Free Will',
      'Accountable',
      'Commandment',
      'Commandments',
      'Command',
      'Commanded',
      'Commands',
      'Hukm',
      'Decree',
      'Decreed',
      'Taqdeer',
      'Destined',
      'Ruling',
      'Rulings',
      'Masail',
      'Law',
      'Laws',
      'Shariah',
      'Shariat',
      'Legal',
      'Halal',
      'Permissible',
      'Jaiz',
      'Mustahabb',
      'Covenant',
      'Promise',
      'Promised',
      'Wada',
      'Oath',
      'Qasam',
      'Swears',
      'Pledge',
      'Justice',
      'Insaaf',
      'Adl',
      'Just',
      'Fairness',
      'Equity',
      'Balance',
      'Mizan',
      'Truth',
      'Haq',
      'Sach',
      'Honesty',
      'Honest',
      'Truthful',
      'Intention',
      'Intentions',
      'Niyyah',
      'Niyat',
      'Purpose',
      'Maqsad',
      'Responsibility',
      'Duty',
      'Duties',
      'Rights',
      'Huqooq',
      'Right',
      'Amanah',
      'Accountability',
      'Hisab',
      'Reckoning',
      'Hereafter',
      'Akhirat',
      'Qiyamat',
      'Qayamat',
      'Witness',
      'Witnesses',
      'Gawah',
      'Choice',
      'Choices',
      'Test',
      'Tested',
      'Imtihan',
      'Family',
      'Parents',
      'Walidain',
      'Mother',
      'Maa',
      'Father',
      'Children',
      'Child',
      'Spouse',
      'Marriage',
      'Nikah',
      'Neighbor',
      'Neighbors',
      'Padosi',
      'Orphan',
      'Orphans',
      'Yateem',
      'Inheritance',
      'Etiquette',
      'Adab',
      'Character',
      'Akhlaq',
      'Conduct',
      'Manners',
      'Speech',
      'Silence',
      'Guard',
      'Rule',
      'Rules',
    ],
  },
  {
    tone: 'indigo',
    terms: [
      'Companions',
      'Companion',
      'Sahabah',
      'Sahabi',
      'History',
      'Historical',
      'Nations',
      'Nation',
      'Qaum',
      'Ummah',
      'Ummat',
      'Generations',
      'Generation',
      'Mankind',
      'Humanity',
      'Humans',
      'Human',
      'Insan',
      'Insaan',
      'People',
      'Log',
      'Logon',
      'Servant',
      'Servants',
      'Banda',
      'Bande',
      'Musalman',
      'Muslim',
      'Muslims',
      'Community',
      'Jama‘ah',
      'Congregation',
      'Society',
      'Brotherhood',
      'Brother',
      'Brothers',
      'Sister',
      'Sisters',
      'Unity',
      'Leader',
      'Leadership',
      'Imam',
      'Ruler',
      'Khalifah',
      'Consult',
      'Shura',
      'Scholars',
      'Scholar',
      'Ulama',
      'Traveler',
      'Guest',
      'Friend',
      'Friends',
      'Sathi',
      'Elders',
      'Youth',
      'Ancestors',
      'Tribe',
      'Ansar',
      'Muhajirun',
      'Badr',
      'Uhud',
      'Khandaq',
      'Hudaybiyyah',
      'Hijrah',
      'Migration',
      'City',
      'Mosque',
      'Masjid',
    ],
  },
  {
    tone: 'amber',
    terms: [
      'Action',
      'Actions',
      'Amal',
      'Amaal',
      'Deed',
      'Deeds',
      'Consequence',
      'Consequences',
      'Path',
      'Raasta',
      'Way',
      'Road',
      'Journey',
      'Safar',
      'Steps',
      'Step',
      'Qadam',
      'Strive',
      'Striving',
      'Koshish',
      'Effort',
      'Work',
      'Kaam',
      'Time',
      'Waqt',
      'Epochs',
      'Days',
      'Day',
      'Years',
      'Year',
      'Month',
      'Months',
      'Week',
      'Hour',
      'Moment',
      'Today',
      'Aaj',
      'Tomorrow',
      'Kal',
      'Always',
      'Hamesha',
      'Forever',
      'Eternal',
      'Victory',
      'Triumph',
      'Fatah',
      'Stand',
      'Walk',
      'Turn',
      'Return',
      'Ruju',
      'Enter',
      'Follow',
      'Seek',
      'Talash',
      'Listen',
      'Suno',
      'Speak',
      'Call',
      'Give',
      'Hold',
      'Build',
      'Preserve',
      'Establish',
      'Qaim',
      'Practice',
      'Habit',
      'Habits',
      'Routine',
      'Daily',
      'Rozana',
    ],
  },
  {
    tone: 'rose',
    terms: [
      'Sadaqah Jariyah',
      'Sadaqah',
      'Sadqah',
      'Charity',
      'Zakah',
      'Zakat',
      'Spending',
      'Kharch',
      'Virtue',
      'Virtues',
      'Fazilat',
      'Beloved',
      'Mahboob',
      'Favorite',
      'Love',
      'Mohabbat',
      'Pyar',
      'Mercifulness',
      'Kindness',
      'Kind',
      'Narmi',
      'Meherbani',
      'Gentle',
      'Gentleness',
      'Compassionate',
      'Compassion',
      'Generous',
      'Generosity',
      'Sakhi',
      'Beauty',
      'Beautiful',
      'Khoobsurat',
      'Graceful',
      'Smile',
      'Joy',
      'Khushi',
      'Hospitality',
      'Care',
      'Caring',
      'Poor',
      'Gareeb',
      'Needy',
      'Miskeen',
      'Feed',
      'Feeding',
      'Gift',
      'Gifts',
      'Tohfa',
      'Rizq',
      'Provision',
      'Sustenance',
      'Nemat',
      'Bounties',
      'Honor',
      'Izzat',
      'Dignity',
      'Respect',
      'Help',
      'Madad',
      'Support',
      'Heal',
      'Wellbeing',
      'Health',
      'Sehat',
    ],
  },
  {
    tone: 'caution',
    terms: [
      'Disbelievers',
      'Disbeliever',
      'Disbelieve',
      'Kafir',
      'Kafiron',
      'Kufr',
      'Hypocrites',
      'Hypocrite',
      'Hypocrisy',
      'Munafiq',
      'Wrongdoers',
      'Wrongdoing',
      'Zalim',
      'Zulm',
      'Transgressors',
      'Transgression',
      'Oppressors',
      'Oppression',
      'Oppressed',
      'Injustice',
      'Unjust',
      'Punishment',
      'Azaab',
      'Saza',
      'Hellfire',
      'Hell',
      'Jahannam',
      'Dozakh',
      'Torment',
      'Chastisement',
      'Forbidden',
      'Prohibited',
      'Unlawful',
      'Haram',
      'Haraam',
      'Invalidates',
      'Invalidate',
      'Invalid',
      'Nullifiers',
      'Nullifies',
      'Nullify',
      'Warning',
      'Warn',
      'Warns',
      'Beware',
      'Shaytan',
      'Shaitan',
      'Satan',
      'Iblees',
      'Devil',
      'Whispers',
      'Whisperer',
      'Waswas',
      'Shirk',
      'Polytheism',
      'Idolatry',
      'Idols',
      'Associating',
      'Arrogance',
      'Arrogant',
      'Takabbur',
      'Pride',
      'Envy',
      'Hasad',
      'Jealousy',
      'Backbiting',
      'Gheebat',
      'Gossip',
      'Lies',
      'Lying',
      'Jhoot',
      'Falsehood',
      'Batil',
      'Deception',
      'Dhoka',
      'Corruption',
      'Corrupt',
      'Fasad',
      'Mischief',
      'Sin',
      'Sins',
      'Sinful',
      'Gunah',
      'Gunaah',
      'Fire',
      'Aag',
      'Fear',
      'Khauf',
      'Dread',
      'Hardship',
      'Mushkil',
      'Difficulty',
      'Loss',
      'Lost',
      'Nuqsan',
      'Astray',
      'Gumrah',
      'Misguided',
      'Heedless',
      'Heedlessness',
      'Ghaflat',
      'Forgetful',
      'Trial',
      'Trials',
      'Fitnah',
      'Azmaish',
      'Calamity',
      'Affliction',
      'Death',
      'Maut',
      'Die',
      'Grave',
      'Qabr',
      'Neglect',
      'Neglected',
      'Missed',
      'Abandon',
      'Forsaken',
      'Despair',
      'Mayoosi',
      'Hopeless',
      'Greed',
      'Lalach',
      'Anger',
      'Gussa',
      'Hatred',
      'Nafrat',
      'Harm',
      'Harmful',
      'Evil',
      'Burai',
      'Bura',
      'Wicked',
      'Wrath',
      'Ghazab',
      'Curse',
      'Cursed',
      'Lanat',
      'Doubt',
      'Doubts',
      'Shak',
      'Anxiety',
      'Grief',
      'Sorrow',
      'Gham',
      'Sadness',
      'Pain',
      'Dard',
      'Avoid',
      'Bacho',
      'Never',
    ],
  },
];

const TERM_TONE_MAP = new Map<string, HighlightTone>();
const ALL_ESCAPED_TERMS: string[] = [];

for (const group of MULTI_WORD_OR_SACRED_TERMS) {
  for (const term of group.terms) {
    const key = term.toLowerCase();
    if (!TERM_TONE_MAP.has(key)) {
      TERM_TONE_MAP.set(key, group.tone);
      ALL_ESCAPED_TERMS.push(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    }
  }
}

// Sort longest first so multi-word matches always win over sub-words
ALL_ESCAPED_TERMS.sort((a, b) => b.length - a.length);

const MASTER_HIGHLIGHT_REGEX = new RegExp(`\\b(${ALL_ESCAPED_TERMS.join('|')})\\b`, 'gi');

// Short dry grammatical connectors kept clean so sentences stay easy to read
const DRY_CONNECTORS = new Set([
  'a', 'an', 'the', 'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'from',
  'and', 'or', 'but', 'nor', 'so', 'yet', 'as', 'if', 'is', 'am', 'are', 'was',
  'were', 'be', 'been', 'being', 'it', 'its', 'that', 'this', 'these', 'those',
  'than', 'then', 'into', 'onto', 'upon', 'out', 'off', 'up', 'down', 'over',
  'under', 'through', 'between', 'among', 'within', 'without', 'about', 'after',
  'before', 'during', 'while', 'when', 'where', 'which', 'what', 'whose', 'how',
  'why', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'shall',
  'should', 'can', 'could', 'may', 'might', 'must', 'not', 'no', 'yes', 'they',
  'them', 'their', 'theirs', 'we', 'us', 'our', 'ours', 'you', 'your', 'yours',
  'she', 'her', 'hers', 'i', 'me', 'my', 'mine', 'there', 'here', 'such', 'too',
  'very', 'just', 'only', 'also', 'even', 'more', 'most', 'some', 'any', 'each',
  'every', 'all', 'both', 'few', 'other', 'another', 'own', 'same',
  // Roman Urdu short particles
  'ka', 'ki', 'ke', 'ko', 'se', 'me', 'mein', 'ne', 'pe', 'par', 'tak', 'aur',
  'ya', 'bhi', 'hi', 'toh', 'to', 'hai', 'hain', 'ho', 'tha', 'thi', 'the',
  'hoga', 'hogi', 'honge', 'kar', 'karta', 'karte', 'karti', 'kiya', 'kiye',
  'karen', 'karo', 'hota', 'hoti', 'hote', 'hue', 'hui', 'hua', 'jis', 'jise',
  'jinhone', 'jo', 'jab', 'tab', 'agar', 'lekin', 'magar', 'kyun', 'kyunki',
  'kya', 'kaun', 'kahan', 'kab', 'koi', 'kuch', 'sab', 'har', 'ek', 'woh', 'wo',
  'ye', 'yeh', 'un', 'unke', 'unka', 'unki', 'unhe', 'unhon', 'apne', 'apni',
  'apna', 'hum', 'tum', 'aap', 'main', 'mera', 'meri', 'mere', 'tera', 'teri',
  'tere', 'liye', 'saath', 'baad', 'pehle', 'andar', 'bahar', 'upar', 'neeche',
  'wale', 'wali', 'wala', 'is', 'iss', 'us', 'uss', 'in', 'inhon', 'phir',
]);

// Cyclic bright colors for general meaningful content words so maximum words shine in distinct hues
const EXPRESSIVE_TONE_CYCLE: HighlightTone[] = [
  'gold',
  'emerald',
  'sky',
  'violet',
  'teal',
  'indigo',
  'amber',
  'rose',
];

function hashWord(word: string): number {
  let h = 2166136261;
  for (let i = 0; i < word.length; i++) {
    h ^= word.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getExpressiveAutoTone(rawToken: string, prevTone: HighlightTone | null): HighlightTone | null {
  // Referential pronouns capitalized in Quran translation (e.g. He, Him, His, Who) -> warm gold
  if (rawToken === 'He' || rawToken === 'Him' || rawToken === 'His' || rawToken === 'Himself') {
    return 'gold';
  }

  const normalized = rawToken.toLowerCase().replace(/^['’`-]+|['’`-]+$/g, '');
  if (normalized.length < 3) return null;
  if (DRY_CONNECTORS.has(normalized)) return null;

  // Quick stem heuristics for inflected English / Roman Urdu forms
  if (/(bless|merc|forgiv|pray|worship|fast|paradise|angel|light|guid)/.test(normalized)) {
    return prevTone === 'gold' ? 'emerald' : 'gold';
  }
  if (/(faith|believ|peace|heart|soul|patient|thank|grate|pur|heal|humbl)/.test(normalized)) {
    return prevTone === 'emerald' ? 'teal' : 'emerald';
  }
  if (/(sky|skies|earth|sea|ocean|water|rain|sun|moon|star|mountain|creat|night|day|cloud|tree)/.test(normalized)) {
    return prevTone === 'sky' ? 'teal' : 'sky';
  }
  if (/(law|judg|just|truth|right|duty|promis|covenant|family|parent|child|marri|account)/.test(normalized)) {
    return prevTone === 'violet' ? 'indigo' : 'violet';
  }
  if (/(know|wis|learn|teach|read|book|study|think|ponder|reflect|reason|meaning|explain|word)/.test(normalized)) {
    return prevTone === 'teal' ? 'sky' : 'teal';
  }
  if (/(peopl|nation|human|mankind|friend|brother|sister|communit|hist|ancest|crowd|tribe)/.test(normalized)) {
    return prevTone === 'indigo' ? 'violet' : 'indigo';
  }
  if (/(lov|kind|beaut|gener|charit|gift|joy|smile|compass|gentle|care|help|feed|support)/.test(normalized)) {
    return prevTone === 'rose' ? 'amber' : 'rose';
  }
  if (/(sin|evil|wrong|punish|fire|hell|fear|harm|false|lie|lying|corrupt|oppress|reject|deny|deni|curse|grief|sorrow|pain|lose|lost|dark)/.test(normalized)) {
    return 'caution';
  }

  let idx = hashWord(normalized) % EXPRESSIVE_TONE_CYCLE.length;
  let picked = EXPRESSIVE_TONE_CYCLE[idx];
  if (picked === prevTone) {
    picked = EXPRESSIVE_TONE_CYCLE[(idx + 1) % EXPRESSIVE_TONE_CYCLE.length];
  }
  return picked;
}

export const TONE_CLASS_MAP: Record<HighlightTone, string> = {
  inverse:
    'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] px-1.5 py-[0.5px] rounded-[5px] font-medium tracking-tight box-decoration-clone',
  gold:
    'bg-[#F8ECC4] text-[#4E3A08] dark:bg-[#D4AF37]/22 dark:text-[#F5DC87] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  emerald:
    'bg-[#DDF3E6] text-[#114228] dark:bg-[#10B981]/20 dark:text-[#86E0B8] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  sky:
    'bg-[#E0EFFB] text-[#123E5A] dark:bg-[#38BDF8]/20 dark:text-[#98D8FA] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  violet:
    'bg-[#EEE8FC] text-[#3B266D] dark:bg-[#A78BFA]/20 dark:text-[#D5C9FB] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  teal:
    'bg-[#D8F3F0] text-[#0E4340] dark:bg-[#14B8A6]/20 dark:text-[#7CE8DC] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  indigo:
    'bg-[#E4E7FC] text-[#262F73] dark:bg-[#818CF8]/22 dark:text-[#C5CBFF] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  amber:
    'bg-[#FDE9D7] text-[#6B320B] dark:bg-[#F97316]/20 dark:text-[#FDBA8C] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  rose:
    'bg-[#FCE4F0] text-[#6B1D47] dark:bg-[#EC4899]/20 dark:text-[#F9A8D4] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  caution:
    'bg-[#FAE5E5] text-[#6E1F1F] dark:bg-[#EF4444]/20 dark:text-[#F7AEAE] border-b border-[#B91C1C]/30 dark:border-[#FCA5A5]/30 px-1 py-[0.5px] rounded-t-[5px] rounded-b-[2px] font-medium box-decoration-clone',
};

/**
 * Polarity-reversed highlight palette for inverted cards
 * (dark surface in light mode; light surface in dark mode).
 */
export const INVERTED_TONE_CLASS_MAP: Record<HighlightTone, string> = {
  inverse:
    'bg-[#F4F4F5] text-[#111113] dark:bg-[#18181B] dark:text-[#FAFAFA] px-1.5 py-[0.5px] rounded-[5px] font-semibold tracking-tight box-decoration-clone',
  gold:
    'bg-[#D4AF37]/28 text-[#FFE89C] dark:bg-[#F3E1A0] dark:text-[#3D2C04] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  emerald:
    'bg-[#10B981]/25 text-[#93F2C8] dark:bg-[#CBEED9] dark:text-[#0C3B22] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  sky:
    'bg-[#38BDF8]/24 text-[#A8E1FF] dark:bg-[#CDE6F9] dark:text-[#0D3652] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  violet:
    'bg-[#A78BFA]/26 text-[#DFD4FF] dark:bg-[#E0D5FA] dark:text-[#321F61] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  teal:
    'bg-[#14B8A6]/24 text-[#8FF5EA] dark:bg-[#C6EFEA] dark:text-[#0A3A37] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  indigo:
    'bg-[#818CF8]/26 text-[#D2D6FF] dark:bg-[#D5DAFB] dark:text-[#1D255E] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  amber:
    'bg-[#F97316]/24 text-[#FFCBA6] dark:bg-[#FCDCC1] dark:text-[#5C2906] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  rose:
    'bg-[#EC4899]/24 text-[#FBCFE8] dark:bg-[#FAD6E7] dark:text-[#5C153B] px-1 py-[0.5px] rounded-[5px] font-medium box-decoration-clone',
  caution:
    'bg-[#EF4444]/24 text-[#FBBABA] dark:bg-[#F8D6D6] dark:text-[#661818] border-b border-[#FCA5A5]/45 dark:border-[#B91C1C]/40 px-1 py-[0.5px] rounded-t-[5px] rounded-b-[2px] font-medium box-decoration-clone',
};

interface HighlightedTextProps {
  text: string;
  className?: string;
  inverseOnly?: boolean;
  onInverted?: boolean;
  /** Default true: highlights maximum meaningful words across 10 colors, keeping tiny connectors clean */
  expressive?: boolean;
}

const TOKEN_SPLIT_REGEX = /([A-Za-z\u0980-\u09FF’'-]+|[^A-Za-z\u0980-\u09FF’'-]+)/g;
const WORD_TEST_REGEX = /^[A-Za-z\u0980-\u09FF’'-]+$/;

function renderExpressiveSlice(
  slice: string,
  sliceKeyPrefix: string,
  activeToneMap: Record<HighlightTone, string>,
  prevToneRef: { current: HighlightTone | null }
): React.ReactNode[] {
  const parts = slice.match(TOKEN_SPLIT_REGEX);
  if (!parts) return [slice];

  return parts.map((part, idx) => {
    if (!WORD_TEST_REGEX.test(part)) {
      return part;
    }
    const tone = getExpressiveAutoTone(part, prevToneRef.current);
    if (!tone) {
      return part;
    }
    prevToneRef.current = tone;
    return (
      <mark
        key={`${sliceKeyPrefix}-${idx}`}
        className={`${activeToneMap[tone]} inline leading-inherit mx-[0.5px]`}
      >
        {part}
      </mark>
    );
  });
}

export const HighlightedText: React.FC<HighlightedTextProps> = ({
  text,
  className = '',
  inverseOnly = false,
  onInverted = false,
  expressive = true,
}) => {
  if (!text) return null;

  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  const activeToneMap = onInverted ? INVERTED_TONE_CLASS_MAP : TONE_CLASS_MAP;
  const prevToneRef: { current: HighlightTone | null } = { current: null };

  MASTER_HIGHLIGHT_REGEX.lastIndex = 0;
  while ((match = MASTER_HIGHLIGHT_REGEX.exec(text)) !== null) {
    const start = match.index;
    const matched = match[0];

    if (start > lastIdx) {
      const gap = text.slice(lastIdx, start);
      if (!inverseOnly && expressive) {
        nodes.push(...renderExpressiveSlice(gap, `g-${lastIdx}`, activeToneMap, prevToneRef));
      } else {
        nodes.push(gap);
      }
    }

    const tone = TERM_TONE_MAP.get(matched.toLowerCase()) || 'gold';
    if (inverseOnly && tone !== 'inverse') {
      nodes.push(matched);
    } else {
      prevToneRef.current = tone;
      nodes.push(
        <mark
          key={`${start}-${matched}`}
          className={`${activeToneMap[tone]} inline leading-inherit mx-[0.5px]`}
        >
          {matched}
        </mark>
      );
    }
    lastIdx = start + matched.length;
  }

  if (lastIdx < text.length) {
    const tail = text.slice(lastIdx);
    if (!inverseOnly && expressive) {
      nodes.push(...renderExpressiveSlice(tail, `t-${lastIdx}`, activeToneMap, prevToneRef));
    } else {
      nodes.push(tail);
    }
  }

  return <span className={className}>{nodes}</span>;
};

/* ============================================================================
 * ARABIC MULTI-COLOR WORD HIGHLIGHTER (Tashkeel-safe & ligature-preserving)
 * ============================================================================ */

const ARABIC_SACRED_DIVINE = new Set([
  'الله', 'لله', 'بالله', 'تالله', 'والله', 'فالله', 'اللهُ', 'اللهم',
  'رب', 'ربي', 'ربنا', 'ربك', 'ربكم', 'ربهم', 'الرب',
  'الرحمن', 'رحمن', 'الرحيم', 'رحيم', 'العزيز', 'عزيز', 'الحكيم', 'حكيم',
  'العليم', 'عليم', 'الغفور', 'غفور', 'الكريم', 'كريم', 'العظيم', 'عظيم',
  'السميع', 'سميع', 'البصير', 'بصير', 'القدير', 'قدير', 'الحي', 'القيوم',
  'الملك', 'مالك', 'القدوس', 'الخالق', 'الرزاق', 'التواب', 'اللطيف', 'الخبير',
  'الودود', 'المجيد', 'الاحد', 'الصمد', 'الاله', 'اله', 'الهكم',
]);

const ARABIC_FAITH_WORSHIP = new Set([
  'ايمان', 'امنوا', 'يؤمنون', 'مؤمن', 'مؤمنين', 'مؤمنون', 'مؤمنات',
  'اسلام', 'مسلم', 'مسلمين', 'مسلمون', 'صلاه', 'الصلاه', 'صلاة', 'الصلاة',
  'زكاه', 'الزكاه', 'صيام', 'حج', 'جنه', 'الجنه', 'جنات', 'تقوي', 'التقوي',
  'متقين', 'للمتقين', 'هدي', 'الهدي', 'اهتدي', 'مهتدين', 'صبر', 'الصبر',
  'صابرين', 'شكر', 'الشكر', 'شاكرين', 'ذكر', 'الذكر', 'دعاء', 'سجود', 'اسجد',
  'سبحان', 'الحمد', 'سلام', 'السلام', 'رحمه', 'الرحمه', 'مغفره', 'توبه',
  'احسان', 'محسنين', 'صدق', 'صادقين', 'صالح', 'صالحات', 'الصالحات', 'خير',
  'الخير', 'نور', 'النور', 'فلاح', 'مفلحون', 'مفلحين', 'قلب', 'قلوب', 'قلوبهم',
  'روح', 'الروح', 'نفس', 'انفس', 'انفسهم',
]);

const ARABIC_PROPHETS_SCRIPTURE = new Set([
  'نبي', 'النبي', 'انبياء', 'رسول', 'الرسول', 'رسل', 'محمد', 'احمد',
  'ابراهيم', 'موسي', 'عيسي', 'نوح', 'ادم', 'يوسف', 'داود', 'سليمان',
  'اسماعيل', 'يعقوب', 'هارون', 'زكريا', 'يحيي', 'مريم', 'لوط', 'شعيب', 'هود',
  'قران', 'القران', 'كتاب', 'الكتاب', 'ايه', 'ايات', 'اياتنا', 'سوره',
  'فرقان', 'الفرقان', 'توراه', 'انجيل', 'زبور', 'ملائكه', 'الملائكه',
  'جبريل', 'وحي', 'انزل', 'نزل', 'انزلنا',
]);

const ARABIC_COSMOS_NATURE = new Set([
  'سماء', 'السماء', 'سموات', 'السموات', 'ارض', 'الارض', 'شمس', 'الشمس',
  'قمر', 'القمر', 'نجوم', 'النجوم', 'كواكب', 'ماء', 'الماء', 'مطر',
  'بحر', 'البحر', 'نهر', 'انهار', 'الانهار', 'جبل', 'جبال', 'الجبال',
  'شجر', 'شجره', 'زيتون', 'ليل', 'الليل', 'نهار', 'النهار', 'فجر', 'والفجر',
  'عصر', 'والعصر', 'ظلمات', 'الظلمات', 'سحاب', 'رياح', 'الرياح', 'رعد', 'برق',
  'خلق', 'الخلق', 'عالمين', 'العالمين',
]);

const ARABIC_LAW_PEOPLE = new Set([
  'امر', 'الامر', 'حكم', 'الحكم', 'حق', 'الحق', 'عدل', 'العدل', 'قسط', 'القسط',
  'عهد', 'ميثاق', 'شهاده', 'عمل', 'عملوا', 'اعمال', 'انسان', 'الانسان', 'ناس',
  'الناس', 'قوم', 'القوم', 'امه', 'والدين', 'اهل', 'بيت', 'البيت', 'مسجد',
  'المسجد', 'صراط', 'الصراط', 'المستقيم', 'سبيل', 'اخره', 'الاخره', 'يوم',
  'اليوم', 'الدين', 'ساعه', 'الساعه',
]);

const ARABIC_CAUTION = new Set([
  'نار', 'النار', 'جهنم', 'سعير', 'جحيم', 'الجحيم', 'عذاب', 'العذاب', 'عقاب',
  'كفر', 'كفروا', 'كافر', 'كافرين', 'الكافرين', 'كافرون', 'الكافرون',
  'ظلم', 'ظلموا', 'ظالم', 'ظالمين', 'الظالمين', 'منافق', 'منافقين', 'المنافقين',
  'شيطان', 'الشيطان', 'ابليس', 'فساد', 'الفساد', 'سوء', 'السوء', 'غضب',
  'لعنه', 'خسران', 'خسر', 'هلاك', 'اثم', 'ذنب', 'ذنوب', 'خطيئه', 'شرك',
  'حرام', 'ضلال', 'الضالين', 'ضالين', 'مغضوب', 'المغضوب', 'شر', 'وسواس',
]);

const ARABIC_SHORT_PARTICLES = new Set([
  'و', 'ف', 'في', 'من', 'عن', 'علي', 'الي', 'ان', 'ما', 'لا', 'قد', 'بل',
  'ثم', 'او', 'هو', 'هي', 'هم', 'هن', 'كم', 'انا', 'نحن', 'انت', 'انتم',
  'له', 'لها', 'لهم', 'لكم', 'لنا', 'به', 'بها', 'بهم', 'بكم', 'بنا',
  'منه', 'منها', 'منهم', 'منكم', 'منا', 'عليه', 'عليها', 'عليهم', 'عليكم',
  'علينا', 'فيه', 'فيها', 'فيهم', 'اليه', 'اليها', 'اليهم', 'انما', 'انهم',
  'الذي', 'التي', 'الذين', 'اللاتي', 'ذلك', 'هذا', 'هذه', 'تلك', 'اولئك',
  'كما', 'اذا', 'اذ', 'كل', 'غير', 'بين', 'عند', 'بعد', 'قبل', 'حتي',
  'لم', 'لن', 'كان', 'كانوا', 'كنت', 'كانت', 'ليس', 'ولا', 'وما', 'وان', 'فان',
  'فلا', 'ومن', 'وفي', 'وعلي', 'والي', 'الا', 'يا', 'ايها', 'ياايها',
]);

const ARABIC_CYCLE_TONES: HighlightTone[] = [
  'emerald',
  'sky',
  'violet',
  'teal',
  'indigo',
  'amber',
  'rose',
];

function stripArabicBare(word: string): string {
  return word
    .replace(/[\uFEFF\u200B-\u200F\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .trim();
}

export function getArabicWordTone(
  wordToken: string,
  prevTone?: HighlightTone | null
): HighlightTone | null {
  const bare = stripArabicBare(wordToken);
  if (!bare || bare.length < 2) return null;

  if (ARABIC_SACRED_DIVINE.has(bare) || bare.endsWith('الله')) return 'gold';
  if (ARABIC_CAUTION.has(bare)) return 'caution';
  if (ARABIC_FAITH_WORSHIP.has(bare)) return 'emerald';
  if (ARABIC_PROPHETS_SCRIPTURE.has(bare)) return 'indigo';
  if (ARABIC_COSMOS_NATURE.has(bare)) return 'sky';
  if (ARABIC_LAW_PEOPLE.has(bare)) return 'violet';

  if (ARABIC_SHORT_PARTICLES.has(bare) || bare.length < 3) return null;

  // Tajweed-aware + harmonic multi-color highlighting for remaining meaningful Qur'anic words
  let picked: HighlightTone;
  if (wordToken.includes('\u0653')) {
    picked = 'teal'; // Maddah elongation
  } else if (wordToken.includes('\u0651')) {
    picked = 'amber'; // Shaddah emphasis
  } else if (/[\u064B\u064C\u064D]/.test(wordToken)) {
    picked = 'rose'; // Tanwin nasalization/indefinite
  } else {
    const idx = hashWord(bare) % ARABIC_CYCLE_TONES.length;
    picked = ARABIC_CYCLE_TONES[idx];
  }

  if (prevTone && picked === prevTone) {
    const idx = ARABIC_CYCLE_TONES.indexOf(picked);
    picked = ARABIC_CYCLE_TONES[(idx + 1) % ARABIC_CYCLE_TONES.length];
  }
  return picked;
}

/**
 * Soft, calligraphic-safe Arabic word highlights that preserve cursive ligatures
 * and keep fatha/kasra/damma marks crystal-clear in both Light and Dark themes.
 */
export const ARABIC_TONE_CLASS_MAP: Record<HighlightTone, string> = {
  inverse:
    'bg-[#F8ECC4]/80 text-[#4E3A08] dark:bg-[#D4AF37]/25 dark:text-[#FCE394] px-1 rounded-md box-decoration-clone',
  gold:
    'bg-[#F8ECC4]/85 text-[#4E3A08] dark:bg-[#D4AF37]/25 dark:text-[#FCE394] px-1 rounded-md box-decoration-clone',
  emerald:
    'bg-[#DDF3E6]/75 text-[#0F3F26] dark:bg-[#10B981]/18 dark:text-[#86E0B8] px-1 rounded-md box-decoration-clone',
  sky:
    'bg-[#E0EFFB]/75 text-[#113A56] dark:bg-[#38BDF8]/18 dark:text-[#98D8FA] px-1 rounded-md box-decoration-clone',
  violet:
    'bg-[#EEE8FC]/75 text-[#372266] dark:bg-[#A78BFA]/18 dark:text-[#D5C9FB] px-1 rounded-md box-decoration-clone',
  teal:
    'bg-[#D8F3F0]/75 text-[#0D3E3B] dark:bg-[#14B8A6]/18 dark:text-[#7CE8DC] px-1 rounded-md box-decoration-clone',
  indigo:
    'bg-[#E4E7FC]/75 text-[#232C6E] dark:bg-[#818CF8]/20 dark:text-[#C5CBFF] px-1 rounded-md box-decoration-clone',
  amber:
    'bg-[#FDE9D7]/75 text-[#662F0A] dark:bg-[#F97316]/18 dark:text-[#FDBA8C] px-1 rounded-md box-decoration-clone',
  rose:
    'bg-[#FCE4F0]/75 text-[#651B42] dark:bg-[#EC4899]/18 dark:text-[#F9A8D4] px-1 rounded-md box-decoration-clone',
  caution:
    'bg-[#FAE5E5]/80 text-[#6B1D1D] dark:bg-[#EF4444]/20 dark:text-[#F7AEAE] px-1 rounded-md box-decoration-clone',
};

interface HighlightedArabicTextProps {
  text: string;
  className?: string;
}

export const HighlightedArabicText: React.FC<HighlightedArabicTextProps> = ({
  text,
  className = '',
}) => {
  if (!text) return null;
  const tokens = text.split(/(\s+)/);
  let prevTone: HighlightTone | null = null;

  return (
    <span className={className} dir="rtl">
      {tokens.map((tok, idx) => {
        if (/^\s+$/.test(tok) || !tok) {
          return tok;
        }
        const tone = getArabicWordTone(tok, prevTone);
        if (!tone) {
          return <React.Fragment key={idx}>{tok}</React.Fragment>;
        }
        prevTone = tone;
        return (
          <span key={idx} className={`${ARABIC_TONE_CLASS_MAP[tone]} inline`}>
            {tok}
          </span>
        );
      })}
    </span>
  );
};

interface HighlighterLegendProps {
  className?: string;
  compact?: boolean;
  collapsible?: boolean;
}

export const HighlighterLegend: React.FC<HighlighterLegendProps> = ({
  className = '',
  compact = false,
  collapsible = false,
}) => {
  const [expanded, setExpanded] = React.useState(!collapsible);

  const legendItems = (
    <div
      className={`flex flex-wrap items-center ${compact ? 'gap-1.5 text-[9.5px]' : 'gap-x-1.5 gap-y-1.5 text-[10px]'} text-black/65 dark:text-white/65`}
    >
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] font-medium">
        Allah · Prophets · Fard
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#F8ECC4] text-[#4E3A08] dark:bg-[#D4AF37]/22 dark:text-[#F5DC87] font-medium">
        Worship · Mercy · Light
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#DDF3E6] text-[#114228] dark:bg-[#10B981]/20 dark:text-[#86E0B8] font-medium">
        Faith · Peace · Heart
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#E0EFFB] text-[#123E5A] dark:bg-[#38BDF8]/20 dark:text-[#98D8FA] font-medium">
        Cosmos · Nature
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#D8F3F0] text-[#0E4340] dark:bg-[#14B8A6]/20 dark:text-[#7CE8DC] font-medium">
        Knowledge · Study
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#EEE8FC] text-[#3B266D] dark:bg-[#A78BFA]/20 dark:text-[#D5C9FB] font-medium">
        Law · Family · Duty
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#E4E7FC] text-[#262F73] dark:bg-[#818CF8]/22 dark:text-[#C5CBFF] font-medium">
        People · History
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#FDE9D7] text-[#6B320B] dark:bg-[#F97316]/20 dark:text-[#FDBA8C] font-medium">
        Deeds · Path · Time
      </span>
      <span className="px-1.5 py-[2px] rounded-[5px] bg-[#FCE4F0] text-[#6B1D47] dark:bg-[#EC4899]/20 dark:text-[#F9A8D4] font-medium">
        Kindness · Charity
      </span>
      <span className="px-1.5 py-[2px] rounded-t-[5px] rounded-b-[2px] bg-[#FAE5E5] text-[#6E1F1F] dark:bg-[#EF4444]/20 dark:text-[#F7AEAE] border-b border-[#B91C1C]/30 font-medium">
        Warnings · Trials
      </span>
    </div>
  );

  if (!collapsible) {
    return <div className={className}>{legendItems}</div>;
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--paper-border)] bg-[var(--paper-surface)] text-[10.5px] font-medium text-[var(--paper-muted)] hover:text-[var(--paper-ink)] transition-colors active:scale-95"
        aria-expanded={expanded}
      >
        <span className="flex items-center -space-x-0.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#18181B] dark:bg-[#F4F4F5]" />
          <span className="w-2 h-2 rounded-full bg-[#E6CA6B]" />
          <span className="w-2 h-2 rounded-full bg-[#68C794]" />
          <span className="w-2 h-2 rounded-full bg-[#6BB8E8]" />
          <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
          <span className="w-2 h-2 rounded-full bg-[#F472B6]" />
        </span>
        <span>10-Color Word Key</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div className="accordion-grid" data-open={expanded}>
        <div className="accordion-inner">
          <div className="pt-2">{legendItems}</div>
        </div>
      </div>
    </div>
  );
};
