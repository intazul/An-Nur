import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coins,
  Compass,
  EyeOff,
  HandHeart,
  Headphones,
  HeartHandshake,
  HeartPulse,
  Image,
  Mic,
  Moon,
  PenLine,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import {
  ASMA_AL_HUSNA,
  AdhkarCategory,
  HISN_ADHKAR,
  LIFE_TOPICS,
  RABBANA_DUAS,
  TAJWEED_RULES,
} from '../data/sacredCompanionsData';
import { HEART_RESCUE_SITUATIONS } from '../data/worshipAndWellnessData';
import { ALL_SURAHS } from '../data/surahList';
import {
  HifzProgressMap,
  HifzStatus,
  getOfflineHijriInfo,
  loadFridaySalawatCount,
  loadHifzProgress,
  saveFridaySalawatCount,
  updateSurahHifzRecord,
} from '../utils/backupAndHifz';
import type { WorshipSuiteTab } from './WorshipToolsSuiteView';
import type { QuranMasteryTab } from './QuranMasterySuiteView';
import type { SeerahAtlasTab } from './SeerahAtlasSuiteView';
import type { LifeToolsTab } from './LifeToolsSuiteView';
import { HighlightedText, HighlightedArabicText } from './HighlightedText';

export type SacredHubTab =
  | 'hub'
  | 'duas'
  | 'adhkar'
  | 'rabbana'
  | 'names'
  | 'tajweed'
  | 'topics'
  | 'hifz'
  | 'jumuah';

interface SacredCompanionsViewProps {
  initialTab?: SacredHubTab;
  onTabChange?: (tab: SacredHubTab) => void;
  onBackToDashboard: () => void;
  onOpenAyahInReader: (
    surahNumber: number,
    ayahNumber: number,
    options?: { enableHifzMask?: boolean }
  ) => void;
  onPlayAyahInReciter: (surahNumber: number, ayahNumber: number) => void;
  onDhikrIncrement?: (delta?: number) => void;
  onOpenWorshipSuite?: (tab: WorshipSuiteTab) => void;
  onOpenQuranMastery?: (tab: QuranMasteryTab) => void;
  onOpenSeerahAtlas?: (tab: SeerahAtlasTab) => void;
  onOpenLifeTools?: (tab: LifeToolsTab) => void;
  onOpenSalahEncyclopedia?: () => void;
}

interface HubSmallCard {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
  onClick: () => void;
}

const TAB_TITLES: Record<SacredHubTab, { title: string; subtitle: string }> = {
  hub: {
    title: 'Companions & Guides',
    subtitle: 'All Duas, Guides & 13 Specialized Studios',
  },
  duas: {
    title: 'All Duas & Remembrances',
    subtitle: 'Qur’anic Rabbana · Sunnah Adhkar · Heart Shelter',
  },
  adhkar: {
    title: 'Hisn al-Muslim Adhkar',
    subtitle: 'Morning · Evening · Sleep · After Salah',
  },
  rabbana: {
    title: '40 Rabbana Duas',
    subtitle: 'Authentic Supplications from the Holy Qur’an',
  },
  names: {
    title: '99 Names of Allah',
    subtitle: 'Asma al-Husna · Meanings & Qur’anic References',
  },
  tajweed: {
    title: 'Tajweed & Waqf Rules',
    subtitle: 'Stopping Signs, Madd, Qalqalah & Noon Rules',
  },
  topics: {
    title: 'Qur’an by Life Topic',
    subtitle: 'Verses & Sahih Hadiths for Everyday Situations',
  },
  hifz: {
    title: '114-Surah Hifz Coach',
    subtitle: 'Memorization Progress & Memory-Masking Mode',
  },
  jumuah: {
    title: 'Jumu‘ah & Hijri Sanctuary',
    subtitle: 'Surah Al-Kahf · Salawat Counter · White Days',
  },
};

const ADHKAR_CATEGORIES: { id: AdhkarCategory; label: string }[] = [
  { id: 'morning', label: 'Morning' },
  { id: 'evening', label: 'Evening' },
  { id: 'sleeping', label: 'Sleep' },
  { id: 'after_salah', label: 'After Salah' },
];

const HIFZ_STATUS_CYCLE: HifzStatus[] = ['new', 'learning', 'review_due', 'mastered'];

const HIFZ_STATUS_LABEL: Record<HifzStatus, string> = {
  new: 'New',
  learning: 'Learning',
  review_due: 'Review Due',
  mastered: 'Mastered',
};

function speakArabicText(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.rate = 0.84;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech unavailable
  }
}

export const SacredCompanionsView: React.FC<SacredCompanionsViewProps> = ({
  initialTab = 'hub',
  onTabChange,
  onBackToDashboard,
  onOpenAyahInReader,
  onPlayAyahInReciter,
  onDhikrIncrement,
  onOpenWorshipSuite,
  onOpenQuranMastery,
  onOpenSeerahAtlas,
  onOpenLifeTools,
  onOpenSalahEncyclopedia,
}) => {
  const [activeTab, setActiveTab] = useState<SacredHubTab>(initialTab);
  const [duasCategory, setDuasCategory] = useState<'all' | 'rabbana' | 'adhkar' | 'rescue'>('all');

  // 1. Adhkar State
  const [adhkarCat, setAdhkarCat] = useState<AdhkarCategory>('morning');
  const [adhkarSlideIdx, setAdhkarSlideIdx] = useState<number>(0);
  const [adhkarCounts, setAdhkarCounts] = useState<Record<string, number>>({});

  // 2. Search & Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tajweedFilter, setTajweedFilter] = useState<string>('All');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(LIFE_TOPICS[0].id);

  // 3. Hifz Coach State
  const [hifzMap, setHifzMap] = useState<HifzProgressMap>(() => loadHifzProgress());
  const [hifzFilter, setHifzFilter] = useState<'all' | HifzStatus>('all');
  const [hifzSearch, setHifzSearch] = useState<string>('');

  // 4. Jumuah & Salawat Counter State
  const [salawatCount, setSalawatCount] = useState<number>(() => loadFridaySalawatCount());
  const [jumuahChecklist, setJumuahChecklist] = useState<Record<string, boolean>>({});

  const hijriInfo = useMemo(() => getOfflineHijriInfo(new Date()), []);

  const switchTab = (next: SacredHubTab) => {
    setActiveTab(next);
    setSearchQuery('');
    onTabChange?.(next);
  };

  // Filtered collections
  const filteredAdhkar = useMemo(
    () => HISN_ADHKAR.filter((item) => item.category === adhkarCat),
    [adhkarCat]
  );
  const currentDhikr =
    filteredAdhkar[Math.min(adhkarSlideIdx, Math.max(0, filteredAdhkar.length - 1))];
  const currentDhikrDoneCount = currentDhikr ? adhkarCounts[currentDhikr.id] || 0 : 0;

  const filteredRabbana = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RABBANA_DUAS;
    return RABBANA_DUAS.filter(
      (d) =>
        d.english.toLowerCase().includes(q) ||
        d.theme.toLowerCase().includes(q) ||
        d.refLabel.toLowerCase().includes(q) ||
        d.transliteration.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Unified Duas list for dedicated 'duas' tab
  const unifiedDuas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list: {
      id: string;
      kind: 'rabbana' | 'adhkar' | 'rescue';
      kindLabel: string;
      title: string;
      source: string;
      arabic: string;
      transliteration: string;
      english: string;
      note?: string;
      surahNumber?: number;
      ayahNumber?: number;
    }[] = [];

    for (const r of RABBANA_DUAS) {
      list.push({
        id: `rab_${r.number}`,
        kind: 'rabbana',
        kindLabel: 'Qur’anic Rabbana',
        title: `#${r.number} · ${r.theme}`,
        source: r.refLabel,
        arabic: r.arabic,
        transliteration: r.transliteration,
        english: r.english,
        surahNumber: r.surahNumber,
        ayahNumber: r.ayahNumber,
      });
    }

    for (const a of HISN_ADHKAR) {
      const catName =
        a.category === 'morning'
          ? 'Morning Adhkar'
          : a.category === 'evening'
          ? 'Evening Adhkar'
          : a.category === 'sleeping'
          ? 'Sleep Adhkar'
          : 'After Salah';
      list.push({
        id: `adh_${a.id}`,
        kind: 'adhkar',
        kindLabel: catName,
        title: a.title,
        source: a.source,
        arabic: a.arabic,
        transliteration: a.transliteration,
        english: a.english,
        note: a.virtue,
        surahNumber: a.surahNumber,
        ayahNumber: a.ayahNumber,
      });
    }

    for (const h of HEART_RESCUE_SITUATIONS) {
      list.push({
        id: `res_${h.id}`,
        kind: 'rescue',
        kindLabel: 'Heart Rescue & Istikharah',
        title: h.title,
        source: h.source,
        arabic: h.arabicDua,
        transliteration: h.transliteration,
        english: h.englishMeaning,
        note: h.actionSteps[0],
        surahNumber: h.quranRef?.surahNumber,
        ayahNumber: h.quranRef?.ayahNumber,
      });
    }

    return list.filter((item) => {
      if (duasCategory !== 'all' && item.kind !== duasCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.english.toLowerCase().includes(q) ||
        item.transliteration.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.kindLabel.toLowerCase().includes(q) ||
        item.arabic.includes(q)
      );
    });
  }, [duasCategory, searchQuery]);

  const filteredNames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ASMA_AL_HUSNA;
    return ASMA_AL_HUSNA.filter(
      (n) =>
        n.transliteration.toLowerCase().includes(q) ||
        n.meaning.toLowerCase().includes(q) ||
        n.arabic.includes(q) ||
        String(n.number) === q
    );
  }, [searchQuery]);

  const filteredTajweed = useMemo(() => {
    if (tajweedFilter === 'All') return TAJWEED_RULES;
    return TAJWEED_RULES.filter((r) => r.category === tajweedFilter);
  }, [tajweedFilter]);

  const selectedTopic = useMemo(
    () => LIFE_TOPICS.find((t) => t.id === selectedTopicId) || LIFE_TOPICS[0],
    [selectedTopicId]
  );

  // Hifz stats & filtered surahs
  const hifzStats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    let review_due = 0;
    for (const s of ALL_SURAHS) {
      const st = hifzMap[s.number]?.status || 'new';
      if (st === 'mastered') mastered += 1;
      else if (st === 'learning') learning += 1;
      else if (st === 'review_due') review_due += 1;
    }
    return {
      mastered,
      learning,
      review_due,
      newCount: ALL_SURAHS.length - mastered - learning - review_due,
    };
  }, [hifzMap]);

  const filteredHifzSurahs = useMemo(() => {
    const q = hifzSearch.trim().toLowerCase();
    return ALL_SURAHS.filter((s) => {
      const st = hifzMap[s.number]?.status || 'new';
      if (hifzFilter !== 'all' && st !== hifzFilter) return false;
      if (!q) return true;
      return (
        s.nameEnglish.toLowerCase().includes(q) ||
        s.englishTranslation.toLowerCase().includes(q) ||
        String(s.number) === q
      );
    });
  }, [hifzMap, hifzFilter, hifzSearch]);

  const handleTapDhikr = () => {
    if (!currentDhikr) return;
    setAdhkarCounts((prev) => {
      const cur = prev[currentDhikr.id] || 0;
      const next = cur >= currentDhikr.targetCount ? currentDhikr.targetCount : cur + 1;
      return { ...prev, [currentDhikr.id]: next };
    });
    onDhikrIncrement?.(1);
  };

  const handleResetDhikr = (id: string) => {
    setAdhkarCounts((prev) => ({ ...prev, [id]: 0 }));
  };

  const handleCycleHifzStatus = (surahNumber: number, totalAyahs: number) => {
    const currentStatus: HifzStatus = hifzMap[surahNumber]?.status || 'new';
    const nextIdx = (HIFZ_STATUS_CYCLE.indexOf(currentStatus) + 1) % HIFZ_STATUS_CYCLE.length;
    const nextStatus = HIFZ_STATUS_CYCLE[nextIdx];
    const nextMemorized =
      nextStatus === 'mastered'
        ? totalAyahs
        : nextStatus === 'new'
        ? 0
        : hifzMap[surahNumber]?.memorizedAyahs || Math.min(totalAyahs, 5);
    const updated = updateSurahHifzRecord(surahNumber, nextStatus, nextMemorized);
    setHifzMap(updated);
  };

  const handleIncrementSalawat = () => {
    const next = salawatCount + 1;
    setSalawatCount(next);
    saveFridaySalawatCount(next);
    onDhikrIncrement?.(1);
  };

  const handleResetSalawat = () => {
    setSalawatCount(0);
    saveFridaySalawatCount(0);
  };

  const hubSections: { heading: string; cards: HubSmallCard[] }[] = [
    {
      heading: 'Duas & Remembrances',
      cards: [
        {
          id: 'card_all_duas',
          title: 'All Duas Library',
          subtitle: 'Qur’anic, Sunnah & daily prayers in full view',
          meta: 'New Tab · Audio',
          icon: HandHeart,
          featured: true,
          onClick: () => switchTab('duas'),
        },
        {
          id: 'card_adhkar',
          title: 'Daily Adhkar Cards',
          subtitle: 'Morning, evening, sleep & post-Salah tap counter',
          meta: 'Hisn al-Muslim',
          icon: Sparkles,
          onClick: () => switchTab('adhkar'),
        },
        {
          id: 'card_rabbana',
          title: '40 Rabbana Duas',
          subtitle: 'Every Rabbana supplication with Qari listen',
          meta: '40 Verses',
          icon: BookOpen,
          onClick: () => switchTab('rabbana'),
        },
        {
          id: 'card_heart_rescue',
          title: 'Heart Rescue & Istikharah',
          subtitle: 'Calm shelter Duas for stress, illness & tough choices',
          meta: '6 Situations',
          icon: HeartHandshake,
          onClick: () => onOpenLifeTools?.('heart_rescue'),
        },
      ],
    },
    {
      heading: 'Worship & Multi-School Fiqh',
      cards: [
        {
          id: 'card_salah_encyclopedia',
          title: 'Perfect Salah & Namaz',
          subtitle: 'Every type, exact rak‘ahs, recitations, extras & Sahih Hadith rules',
          meta: '22+ Prayers · Full Rules',
          icon: Sparkles,
          featured: true,
          onClick: () => onOpenSalahEncyclopedia?.(),
        },
        {
          id: 'card_wudu_salah',
          title: 'Wudu & Salah Guide',
          subtitle: 'SVG postures across Hanafi, Shafi‘i, Maliki, Hanbali & Ja‘fari',
          meta: '5 Schools',
          icon: BookOpen,
          onClick: () => onOpenWorshipSuite?.('guide'),
        },
        {
          id: 'card_rawatib',
          title: '12 Rawatib & Qaza',
          subtitle: 'Daily Sunnah pillars & missed prayer ledger',
          meta: 'Daily Tracker',
          icon: Clock,
          onClick: () => onOpenWorshipSuite?.('rawatib_qaza'),
        },
        {
          id: 'card_night_clock',
          title: 'Tahajjud Night Clock',
          subtitle: 'Warm amber low-glare bedside & last-third countdown',
          meta: 'Night Mode',
          icon: Moon,
          onClick: () => onOpenWorshipSuite?.('bedside_clock'),
        },
        {
          id: 'card_jumuah',
          title: 'Jumu‘ah & Hijri',
          subtitle: 'Al-Kahf quick launch, Salawat counter & Sunnah days',
          meta: 'Surah 18',
          icon: Calendar,
          onClick: () => switchTab('jumuah'),
        },
      ],
    },
    {
      heading: 'Qur’an & Tajweed Mastery',
      cards: [
        {
          id: 'card_makharij',
          title: 'Makharij & Mic Check',
          subtitle: 'Throat-to-lips letter map & voice self-recording',
          meta: '28 Letters',
          icon: Mic,
          onClick: () => onOpenQuranMastery?.('makharij'),
        },
        {
          id: 'card_hifz_sr',
          title: 'Hifz & Mutashabihat',
          subtitle: 'Spaced-repetition queue & similar-verse blur guard',
          meta: 'Sabaq · Manzil',
          icon: EyeOff,
          onClick: () => onOpenQuranMastery?.('hifz_sr'),
        },
        {
          id: 'card_tadabbur',
          title: 'Tadabbur Journal',
          subtitle: 'Personal Ayah reflections sorted by theme',
          meta: 'My Notes',
          icon: PenLine,
          onClick: () => onOpenQuranMastery?.('tadabbur'),
        },
        {
          id: 'card_postcard',
          title: 'Verse PNG Cards',
          subtitle: 'Generate 1080×1350 calligraphic verse cards',
          meta: 'Export PNG',
          icon: Image,
          onClick: () => onOpenQuranMastery?.('postcard'),
        },
        {
          id: 'card_tajweed',
          title: 'Tajweed & Waqf',
          subtitle: 'Stopping signs, Madd elongation & Noon/Qalqalah',
          meta: 'Rules + Audio',
          icon: Volume2,
          onClick: () => switchTab('tajweed'),
        },
        {
          id: 'card_hifz_114',
          title: '114-Surah Hifz Coach',
          subtitle: 'Track mastery across every Surah with mask test',
          meta: `${hifzStats.mastered}/114 Mastered`,
          icon: Check,
          onClick: () => switchTab('hifz'),
        },
      ],
    },
    {
      heading: 'Seerah, Allah’s Names & Daily Life',
      cards: [
        {
          id: 'card_names',
          title: '99 Names of Allah',
          subtitle: 'Asma al-Husna meanings, Arabic & Qur’an refs',
          meta: 'Al-Husna',
          icon: Sparkles,
          onClick: () => switchTab('names'),
        },
        {
          id: 'card_topics',
          title: 'Qur’an Life Topics',
          subtitle: 'Verses & Hadiths for patience, family & provision',
          meta: 'Topic Finder',
          icon: Search,
          onClick: () => switchTab('topics'),
        },
        {
          id: 'card_sahabah',
          title: 'Sahabah & Ahl al-Bayt',
          subtitle: '12 inspiring lives, sacrifices & linked Ayahs',
          meta: 'Chronicles',
          icon: Users,
          onClick: () => onOpenSeerahAtlas?.('sahabah'),
        },
        {
          id: 'card_atlas',
          title: 'Hijrah & Sacred Map',
          subtitle: 'Interactive vector map from Makkah to Madinah & Quds',
          meta: '10 Landmarks',
          icon: Compass,
          onClick: () => onOpenSeerahAtlas?.('atlas'),
        },
        {
          id: 'card_shamail',
          title: 'Names & Shama’il ﷺ',
          subtitle: 'Portrait & noble names of Prophet Muhammad ﷺ',
          meta: 'Character',
          icon: Sparkles,
          onClick: () => onOpenSeerahAtlas?.('names_shamail'),
        },
        {
          id: 'card_zakah',
          title: 'Zakah, Sadaqah & Fasts',
          subtitle: 'Live 2.5% Gold/Silver Nisab calculator & Qaza fasts',
          meta: '6 Currencies',
          icon: Coins,
          onClick: () => onOpenLifeTools?.('zakah_fasts'),
        },
        {
          id: 'card_wellness',
          title: 'Prophetic Wellness',
          subtitle: 'Daily Sunnah food, hydration, sleep & Miswak habits',
          meta: '8 Sunnah Habits',
          icon: HeartPulse,
          onClick: () => onOpenLifeTools?.('wellness'),
        },
      ],
    },
  ];

  const headerInfo = TAB_TITLES[activeTab];

  return (
    <div className="flex-1 h-full flex flex-col bg-white text-black dark:bg-black dark:text-white overflow-hidden animate-view-enter">
      {/* 1. Compact Header — Back returns to Hub Cards when inside any sub-tab */}
      <header className="shrink-0 px-3.5 py-2.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2 bg-white dark:bg-black">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => {
              if (activeTab === 'hub') onBackToDashboard();
              else switchTab('hub');
            }}
            className="w-11 h-11 -ml-1.5 rounded-full flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-900 active:scale-95 transition-all shrink-0"
            title={activeTab === 'hub' ? 'Back to Dashboard' : 'Back to Hub Cards'}
            aria-label={activeTab === 'hub' ? 'Back to Dashboard' : 'Back to Hub Cards'}
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm font-bold font-cinzel truncate text-black dark:text-white">
              {headerInfo.title}
            </h1>
            <p className="text-[11px] text-neutral-600 dark:text-neutral-300 truncate font-medium">
              {headerInfo.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {activeTab !== 'hub' ? (
            <button
              onClick={() => switchTab('hub')}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-black dark:border-white bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold active:scale-95 transition-all whitespace-nowrap"
            >
              All Cards
            </button>
          ) : (
            <button
              onClick={() => switchTab('duas')}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#D4AF37] bg-[#FFF8E1] dark:bg-[#1E1705] text-[#805B0B] dark:text-[#F3D578] text-[11px] font-bold active:scale-95 transition-all whitespace-nowrap"
            >
              Open Duas →
            </button>
          )}
        </div>
      </header>

      {/* 2. Quick-Jump Visible Bar when inside Hub (stays crisp & unclipped) */}
      {activeTab === 'hub' && (
        <div className="shrink-0 px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 grid grid-cols-4 gap-1.5">
          {[
            { id: 'duas' as SacredHubTab, label: 'All Duas' },
            { id: 'names' as SacredHubTab, label: '99 Names' },
            { id: 'tajweed' as SacredHubTab, label: 'Tajweed' },
            { id: 'jumuah' as SacredHubTab, label: 'Jumu‘ah' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className="min-h-[38px] px-2 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white text-[11px] font-bold hover:border-black dark:hover:border-white active:scale-95 transition-all whitespace-nowrap"
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* TAB 0: HUB OVERVIEW — ALL GUIDES & STUDIOS AS CLEAN SMALL CARDS */}
      {activeTab === 'hub' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-smooth-touch p-3.5 space-y-5">
          {hubSections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5">
                <h2 className="text-xs font-bold tracking-wide text-black dark:text-white font-cinzel">
                  {section.heading}
                </h2>
                <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300 tabular-nums">
                  {section.cards.length} tools
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {section.cards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      onClick={card.onClick}
                      className={`card-elevated min-h-[112px] p-3 rounded-2xl border text-left flex flex-col justify-between gap-2 transition-all active:scale-[0.98] ${
                        card.featured
                          ? 'bg-[#FFFDF5] dark:bg-[#171204] border-[#C59B27] shadow-2xs'
                          : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            card.featured
                              ? 'bg-[#D4AF37] text-black'
                              : 'bg-black text-white dark:bg-white dark:text-black'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 ${
                              card.featured ? 'text-black' : 'text-[#E5C158] dark:text-[#9A7214]'
                            }`}
                          />
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400 shrink-0" />
                      </div>

                      <div className="space-y-1 min-w-0 w-full">
                        <h3 className="text-xs font-bold text-black dark:text-white leading-snug line-clamp-2">
                          {card.title}
                        </h3>
                        <p className="text-[11px] text-neutral-600 dark:text-neutral-300 leading-snug line-clamp-2">
                          {card.subtitle}
                        </p>
                      </div>

                      <span className="text-[10px] font-semibold text-[#8A6510] dark:text-[#E5C158] block truncate">
                        {card.meta}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* DEDICATED TAB: ALL DUAS & REMEMBRANCES (CRYSTAL-CLEAR NEW TAB VIEW) */}
      {activeTab === 'duas' && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-view-enter">
          <div className="p-3 border-b border-neutral-200 dark:border-neutral-800 space-y-2.5 shrink-0 bg-neutral-50 dark:bg-neutral-950">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any Dua (forgiveness, parents, anxiety, morning...)"
                className="w-full h-11 pl-9 pr-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-medium text-black dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'all' as const, label: 'All Duas' },
                { id: 'rabbana' as const, label: '40 Rabbana' },
                { id: 'adhkar' as const, label: 'Adhkar' },
                { id: 'rescue' as const, label: 'Heart Help' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setDuasCategory(cat.id)}
                  className={`min-h-[38px] px-1.5 py-1 rounded-xl border text-[11px] font-bold whitespace-nowrap transition-all ${
                    duasCategory === cat.id
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3.5 space-y-3">
            {unifiedDuas.length === 0 ? (
              <p className="py-10 text-center text-xs text-neutral-600 dark:text-neutral-300">
                No matching Dua found. Try a different keyword.
              </p>
            ) : (
              unifiedDuas.map((dua) => (
                <article
                  key={dua.id}
                  className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10.5px] font-semibold text-[#8A6510] dark:text-[#E5C158] block">
                        {dua.kindLabel} · {dua.source}
                      </span>
                      <h2 className="text-xs sm:text-sm font-bold font-cinzel text-black dark:text-white mt-0.5 leading-snug">
                        {dua.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => speakArabicText(dua.arabic)}
                        className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-black dark:text-white text-[11px] font-bold flex items-center gap-1 active:scale-95"
                        title="Listen to Arabic pronunciation"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Speak</span>
                      </button>
                      {dua.surahNumber && dua.ayahNumber && (
                        <>
                          <button
                            onClick={() => onOpenAyahInReader(dua.surahNumber!, dua.ayahNumber!)}
                            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold flex items-center gap-1 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            title="Read in Qur'an"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Read</span>
                          </button>
                          <button
                            onClick={() => onPlayAyahInReciter(dua.surahNumber!, dua.ayahNumber!)}
                            className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center gap-1"
                            title="Play Qari recitation"
                          >
                            <Headphones className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* High-contrast Arabic box */}
                  <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
                    <p
                      dir="rtl"
                      className="font-quran text-right text-[22px] sm:text-2xl leading-[2.2] font-bold text-black dark:text-white [letter-spacing:0]"
                    >
                      <HighlightedArabicText text={dua.arabic} />
                    </p>
                    <p className="text-xs font-semibold italic text-[#8A6510] dark:text-[#E5C158] leading-relaxed">
                      {dua.transliteration}
                    </p>
                    <p className="text-[13px] font-book-serif text-neutral-900 dark:text-neutral-100 leading-relaxed">
                      <HighlightedText text={dua.english} />
                    </p>
                  </div>

                  {dua.note && (
                    <p className="text-[11.5px] text-neutral-700 dark:text-neutral-300 leading-relaxed px-1">
                      <strong className="font-bold text-black dark:text-white">Benefit: </strong>
                      <HighlightedText text={dua.note} />
                    </p>
                  )}
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 1: HISN AL-MUSLIM ADHKAR (ZERO-SCROLL SLIDE CARDS) */}
      {activeTab === 'adhkar' && currentDhikr && (
        <div className="flex-1 min-h-0 flex flex-col justify-between p-3 overflow-hidden animate-view-enter">
          {/* Category Filter Strip */}
          <div className="grid grid-cols-4 gap-1.5 shrink-0 mb-2.5">
            {ADHKAR_CATEGORIES.map((cat) => {
              const active = adhkarCat === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setAdhkarCat(cat.id);
                    setAdhkarSlideIdx(0);
                  }}
                  className={`min-h-[40px] py-2 px-1 rounded-xl text-[11px] font-bold border transition-all ${
                    active
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Main Dhikr Slide Card */}
          <div className="flex-1 min-h-0 flex flex-col justify-between p-4 rounded-3xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
              <div className="min-w-0">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-300 block">
                  Card {adhkarSlideIdx + 1} of {filteredAdhkar.length} · {currentDhikr.source}
                </span>
                <h2 className="text-xs font-bold font-cinzel truncate mt-0.5 text-black dark:text-white">
                  {currentDhikr.title}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => speakArabicText(currentDhikr.arabic)}
                  className="p-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  title="Listen Arabic pronunciation"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                {currentDhikr.surahNumber && currentDhikr.ayahNumber && (
                  <button
                    onClick={() => onOpenAyahInReader(currentDhikr.surahNumber!, currentDhikr.ayahNumber!)}
                    className="p-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    title="Read in Qur'an"
                  >
                    <BookOpen className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => handleResetDhikr(currentDhikr.id)}
                  className="p-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  title="Reset counter"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scroll-safe Interior Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-3 space-y-3 scrollbar-thin pr-1">
              <p
                className="font-scheherazade text-right text-2xl sm:text-[26px] leading-[2.2] font-bold text-black dark:text-white [letter-spacing:0]"
                dir="rtl"
              >
                <HighlightedArabicText text={currentDhikr.arabic} />
              </p>

              <p className="text-xs font-medium text-[#8A6510] dark:text-[#E5C158] italic leading-relaxed">
                {currentDhikr.transliteration}
              </p>

              <p className="text-[13.5px] font-book-serif text-neutral-900 dark:text-neutral-100 leading-relaxed">
                <HighlightedText text={currentDhikr.english} />
              </p>

              <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-neutral-100">
                <strong className="font-bold">Authentic Virtue:</strong>{' '}
                <HighlightedText text={currentDhikr.virtue} />
              </div>
            </div>

            {/* Tap-to-Count Action Bar */}
            <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 shrink-0">
              <button
                onClick={handleTapDhikr}
                className={`w-full min-h-[48px] rounded-2xl font-bold text-xs flex items-center justify-between px-4 transition-all active:scale-[0.98] ${
                  currentDhikrDoneCount >= currentDhikr.targetCount
                    ? 'bg-[#D4AF37] text-black'
                    : 'bg-black text-white dark:bg-white dark:text-black'
                }`}
              >
                <span className="flex items-center gap-2">
                  {currentDhikrDoneCount >= currentDhikr.targetCount ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  <span>
                    {currentDhikrDoneCount >= currentDhikr.targetCount
                      ? 'Completed Sunnah Count'
                      : 'Tap to Count Dhikr'}
                  </span>
                </span>
                <span className="font-mono text-sm font-extrabold tabular-nums">
                  {currentDhikrDoneCount} / {currentDhikr.targetCount}
                </span>
              </button>
            </div>
          </div>

          {/* Slide Navigation Buttons */}
          <div className="mt-2.5 flex items-center gap-2 shrink-0">
            <button
              onClick={() => setAdhkarSlideIdx((prev) => Math.max(0, prev - 1))}
              disabled={adhkarSlideIdx === 0}
              className="flex-1 min-h-[44px] rounded-xl border border-neutral-300 dark:border-neutral-700 font-bold text-xs flex items-center justify-center gap-1 disabled:opacity-35 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              onClick={() =>
                setAdhkarSlideIdx((prev) => Math.min(filteredAdhkar.length - 1, prev + 1))
              }
              disabled={adhkarSlideIdx >= filteredAdhkar.length - 1}
              className="flex-1 min-h-[44px] rounded-xl bg-black text-white dark:bg-white dark:text-black font-bold text-xs flex items-center justify-center gap-1 disabled:opacity-35 active:scale-95 transition-all"
            >
              <span>Next Dhikr</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: 40 RABBANA QURANIC DUAS */}
      {activeTab === 'rabbana' && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-view-enter">
          <div className="p-3 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 40 Rabbana Duas by theme, verse, or text..."
                className="w-full h-11 pl-9 pr-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-medium text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3.5 space-y-3">
            {filteredRabbana.map((dua) => (
              <div
                key={dua.number}
                className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#8A6510] dark:text-[#E5C158]">
                      #{dua.number} · {dua.refLabel}
                    </span>
                    <h3 className="text-xs font-bold font-cinzel text-black dark:text-white truncate">
                      {dua.theme}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => onOpenAyahInReader(dua.surahNumber, dua.ayahNumber)}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold flex items-center gap-1 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read</span>
                    </button>
                    <button
                      onClick={() => onPlayAyahInReciter(dua.surahNumber, dua.ayahNumber)}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center gap-1"
                    >
                      <Headphones className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                </div>

                <p
                  className="font-quran text-right text-xl sm:text-2xl leading-[2.2] font-bold text-black dark:text-white [letter-spacing:0]"
                  dir="rtl"
                >
                  <HighlightedArabicText text={dua.arabic} />
                </p>
                <p className="text-xs font-semibold italic text-[#8A6510] dark:text-[#E5C158]">
                  {dua.transliteration}
                </p>
                <p className="text-[13px] font-book-serif text-neutral-900 dark:text-neutral-100 leading-relaxed">
                  <HighlightedText text={dua.english} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 99 NAMES OF ALLAH (ASMA AL-HUSNA) */}
      {activeTab === 'names' && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-view-enter">
          <div className="p-3 border-b border-neutral-200 dark:border-neutral-800 shrink-0 space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 99 Names by Arabic, transliteration, or meaning..."
                className="w-full h-11 pl-9 pr-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-medium text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>
            <p className="text-[11px] text-neutral-600 dark:text-neutral-300 font-medium px-1">
              “Allah has ninety-nine Names; whoever preserves and lives by them will enter Paradise.” — Sahih al-Bukhari 2736
            </p>
          </div>

          <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3.5 grid grid-cols-1 gap-2.5">
            {filteredNames.map((name) => (
              <div
                key={name.number}
                className="p-3.5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-mono text-xs font-bold shrink-0 tabular-nums">
                    {name.number}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-xs font-bold font-cinzel truncate text-black dark:text-white">
                        {name.transliteration}
                      </h3>
                      <span className="text-[10.5px] font-mono text-neutral-600 dark:text-neutral-400">
                        ({name.quranRef})
                      </span>
                    </div>
                    <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-snug mt-0.5">
                      <HighlightedText text={name.meaning} />
                    </p>
                  </div>
                </div>
                <span
                  className="font-scheherazade text-2xl font-bold shrink-0 text-right text-[#8A6510] dark:text-[#E5C158] [letter-spacing:0]"
                  dir="rtl"
                >
                  {name.arabic}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: TAJWEED & WAQF TEACHER */}
      {activeTab === 'tajweed' && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-view-enter">
          <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 shrink-0 bg-neutral-50 dark:bg-neutral-950">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                'All',
                'Noon & Tanween',
                'Qalqalah & Ghunnah',
                'Madd (Elongation)',
                'Waqf (Stopping Signs)',
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTajweedFilter(cat)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-[11px] font-bold border ${
                    tajweedFilter === cat
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3.5 space-y-3">
            {filteredTajweed.map((rule) => (
              <div
                key={rule.id}
                className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5"
              >
                <div>
                  <span className="text-[10.5px] font-semibold text-[#8A6510] dark:text-[#E5C158]">
                    {rule.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold font-cinzel mt-0.5 text-black dark:text-white">
                    {rule.title}
                  </h3>
                </div>

                <div className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-quran text-base font-bold text-center [letter-spacing:0]">
                  {rule.symbolOrLetters}
                </div>

                <p className="text-xs text-neutral-900 dark:text-neutral-100 leading-relaxed">
                  <HighlightedText text={rule.howToRecite} />
                </p>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <span className="text-[10.5px] font-mono text-neutral-600 dark:text-neutral-300 block">
                    Live Example: {rule.exampleRef}
                  </span>
                  <p
                    className="font-quran text-right text-xl leading-[2.1] font-bold text-black dark:text-white [letter-spacing:0]"
                    dir="rtl"
                  >
                    <HighlightedArabicText text={rule.exampleArabic} />
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => onOpenAyahInReader(rule.surahNumber, rule.ayahNumber)}
                      className="flex-1 min-h-[40px] rounded-xl border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Open Ayah</span>
                    </button>
                    <button
                      onClick={() => onPlayAyahInReciter(rule.surahNumber, rule.ayahNumber)}
                      className="flex-1 min-h-[40px] rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Hear Qari Example</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: LIFE-SITUATIONS TOPIC FINDER */}
      {activeTab === 'topics' && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-view-enter">
          <div className="p-3 border-b border-neutral-200 dark:border-neutral-800 shrink-0 bg-neutral-50 dark:bg-neutral-950">
            <div className="flex flex-wrap items-center gap-1.5">
              {LIFE_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                    selectedTopic.id === topic.id
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {topic.title.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3.5 space-y-3">
            <div className="p-4 rounded-3xl bg-black text-white dark:bg-white dark:text-black">
              <h2 className="text-sm font-bold font-cinzel">{selectedTopic.title}</h2>
              <p className="text-xs opacity-85 mt-0.5">{selectedTopic.subtitle}</p>
            </div>

            {selectedTopic.verses.map((v, idx) => (
              <div
                key={idx}
                className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#8A6510] dark:text-[#E5C158]">
                    Qur’an {v.ref}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onOpenAyahInReader(v.surahNumber, v.ayahNumber)}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read</span>
                    </button>
                    <button
                      onClick={() => onPlayAyahInReciter(v.surahNumber, v.ayahNumber)}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center gap-1"
                    >
                      <Headphones className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                </div>
                <p
                  className="font-quran text-right text-xl sm:text-2xl leading-[2.2] font-bold text-black dark:text-white [letter-spacing:0]"
                  dir="rtl"
                >
                  <HighlightedArabicText text={v.arabic} />
                </p>
                <p className="text-[13px] font-book-serif text-neutral-900 dark:text-neutral-100 leading-relaxed">
                  <HighlightedText text={v.english} />
                </p>
              </div>
            ))}

            <div className="p-4 rounded-3xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 space-y-1.5">
              <div className="flex items-center justify-between text-[10.5px] font-mono text-neutral-600 dark:text-neutral-300">
                <span>Prophetic Guidance · {selectedTopic.hadith.narrator}</span>
                <span>{selectedTopic.hadith.source}</span>
              </div>
              <p className="text-xs font-serif italic text-black dark:text-white leading-relaxed">
                “<HighlightedText text={selectedTopic.hadith.text} />”
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: HIFZ MEMORIZATION & REVISION COACH */}
      {activeTab === 'hifz' && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-view-enter">
          <div className="p-3 border-b border-neutral-200 dark:border-neutral-800 space-y-2.5 shrink-0">
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-center">
                <div className="text-base font-extrabold font-mono tabular-nums">
                  {hifzStats.mastered}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                  Mastered
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-center">
                <div className="text-base font-extrabold font-mono tabular-nums">
                  {hifzStats.review_due}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                  Review Due
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-center">
                <div className="text-base font-extrabold font-mono tabular-nums">
                  {hifzStats.learning}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                  Learning
                </div>
              </div>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={hifzSearch}
                onChange={(e) => setHifzSearch(e.target.value)}
                placeholder="Find Surah to track or test memory..."
                className="w-full h-10 pl-8 pr-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'review_due', 'learning', 'mastered', 'new'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setHifzFilter(st)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${
                    hifzFilter === st
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {st === 'all' ? 'All 114' : HIFZ_STATUS_LABEL[st]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3 space-y-2">
            {filteredHifzSurahs.map((s) => {
              const rec = hifzMap[s.number];
              const status: HifzStatus = rec?.status || 'new';
              return (
                <div
                  key={s.number}
                  className="p-3 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold font-cinzel truncate">
                        {s.number}. {s.nameEnglish}
                      </span>
                      <span className="text-[10px] text-neutral-600 dark:text-neutral-400 font-mono">
                        ({s.numberOfAyahs}v)
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-600 dark:text-neutral-300 truncate">
                      {s.englishTranslation}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleCycleHifzStatus(s.number, s.numberOfAyahs)}
                      className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[10.5px] font-bold border transition-all ${
                        status === 'mastered'
                          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                          : status === 'review_due'
                          ? 'bg-neutral-200 dark:bg-neutral-800 text-black dark:text-white border-black dark:border-white'
                          : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700'
                      }`}
                      title="Tap to cycle status: New → Learning → Review Due → Mastered"
                    >
                      {HIFZ_STATUS_LABEL[status]}
                    </button>

                    <button
                      onClick={() => onOpenAyahInReader(s.number, 1, { enableHifzMask: true })}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black text-[10.5px] font-bold flex items-center gap-1"
                      title="Open Surah with Hifz Memory Masking enabled"
                    >
                      <EyeOff className="w-3 h-3" />
                      <span>Test</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 7: JUMU'AH & HIJRI SACRED CALENDAR */}
      {activeTab === 'jumuah' && (
        <div className="flex-1 overflow-y-auto scroll-smooth-touch p-3.5 space-y-3 animate-view-enter">
          {/* Hijri & Gregorian Header Card */}
          <div className="p-4 rounded-3xl bg-black text-white dark:bg-white dark:text-black space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-wider opacity-85">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Umm al-Qura Hijri Date</span>
              </span>
              <span>{hijriInfo.gregorianFormatted}</span>
            </div>
            <h2 className="text-xl font-bold font-cinzel">{hijriInfo.hijriFormatted}</h2>
            <p className="text-xs opacity-90">{hijriInfo.upcomingWhiteDaysNote}</p>

            {/* Sacred Day Markers */}
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
              {hijriInfo.isFriday && <span>✦ Jumu‘ah Mubarak</span>}
              {hijriInfo.isWhiteDay && <span>✦ White Day Sunnah Fast</span>}
              {hijriInfo.isMondayOrThursday && (
                <span>✦ {hijriInfo.weekdayName} Sunnah Fast Day</span>
              )}
            </div>
          </div>

          {/* 1-Tap Surah Al-Kahf Launcher */}
          <div className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10.5px] font-semibold text-[#8A6510] dark:text-[#E5C158]">
                  Jumu‘ah Illumination · Surah 18
                </span>
                <h3 className="text-sm font-bold font-cinzel mt-0.5">Surah Al-Kahf</h3>
                <p className="text-[11.5px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  “Whoever reads Surah Al-Kahf on Friday will have a light shining between the two Fridays.” — Sahih al-Jami‘
                </p>
              </div>
              <span className="font-quran text-2xl font-bold shrink-0 [letter-spacing:0]">
                سُورَةُ الْكَهْفِ
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onOpenAyahInReader(18, 1)}
                className="min-h-[44px] rounded-xl border border-neutral-300 dark:border-neutral-700 font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Al-Kahf</span>
              </button>
              <button
                onClick={() => onPlayAyahInReciter(18, 1)}
                className="min-h-[44px] rounded-xl bg-black text-white dark:bg-white dark:text-black font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Headphones className="w-4 h-4" />
                <span>Listen Al-Kahf</span>
              </button>
            </div>
          </div>

          {/* Salawat Counter */}
          <div className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-bold font-cinzel">Daily &amp; Jumu‘ah Salawat</h3>
                <p
                  className="text-sm font-quran text-[#8A6510] dark:text-[#E5C158] [letter-spacing:0] mt-0.5"
                  dir="rtl"
                >
                  اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ
                </p>
              </div>
              <button
                onClick={handleResetSalawat}
                className="min-h-[38px] min-w-[38px] p-2 rounded-xl border border-neutral-300 dark:border-neutral-700 flex items-center justify-center"
                title="Reset today's Salawat count"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleIncrementSalawat}
              className="w-full min-h-[48px] rounded-2xl bg-black text-white dark:bg-white dark:text-black font-bold text-xs px-4 flex items-center justify-between active:scale-[0.98] transition-all"
            >
              <span>Tap to Send Salawat Upon the Prophet ﷺ</span>
              <span className="font-mono text-base font-extrabold tabular-nums">
                {salawatCount}
              </span>
            </button>
          </div>

          {/* Jumuah Sunnah Checklist */}
          <div className="p-4 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2">
            <h3 className="text-xs font-bold font-cinzel">Jumu‘ah Sunnah Etiquettes</h3>
            {[
              { id: 'ghusl', label: 'Perform Ghusl (Ritual Purification Bath)' },
              { id: 'kahf', label: 'Recite Surah Al-Kahf (Surah 18)' },
              { id: 'miswak', label: 'Miswak, Clean Garment & Fragrance' },
              { id: 'early', label: 'Arrive Early for Khutbah & Listen Attentively' },
              { id: 'asr_dua', label: 'Make Earnest Dua During the Last Hour Before Maghrib' },
            ].map((item) => {
              const checked = Boolean(jumuahChecklist[item.id]);
              return (
                <button
                  key={item.id}
                  onClick={() =>
                    setJumuahChecklist((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex items-center justify-between text-left text-xs font-medium"
                >
                  <span className={checked ? 'line-through opacity-60' : ''}>{item.label}</span>
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                      checked
                        ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                        : 'border-neutral-400 dark:border-neutral-600'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
