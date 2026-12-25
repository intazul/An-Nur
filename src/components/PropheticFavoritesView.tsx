import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  Sparkles,
  BookOpen,
  Heart,
  X,
} from 'lucide-react';
import {
  MUHAMMAD_FAVORITES,
  MUHAMMAD_FAVORITE_CATEGORIES,
  MuhammadFavoriteCategory,
  OTHER_PROPHETS_FAVORITES,
} from '../data/propheticFavoritesData';
import { HighlightedText } from './HighlightedText';

interface PropheticFavoritesViewProps {
  onBackToDashboard: () => void;
  onOpenAyahInReader: (surahNumber: number, ayahNumber: number) => void;
}

export const PropheticFavoritesView: React.FC<PropheticFavoritesViewProps> = ({
  onBackToDashboard,
  onOpenAyahInReader,
}) => {
  const [sectionTab, setSectionTab] = useState<'muhammad' | 'others'>('muhammad');
  const [selectedCategory, setSelectedCategory] = useState<MuhammadFavoriteCategory>('all');
  const [tinyOnly, setTinyOnly] = useState(false);
  const [selectedProphetId, setSelectedProphetId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMuhammadItems = useMemo(() => {
    return MUHAMMAD_FAVORITES.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (tinyOnly && !item.isTinyDetail) return false;
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subtitle.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.whyBeloved.toLowerCase().includes(normalizedQuery) ||
        item.source.toLowerCase().includes(normalizedQuery) ||
        item.dailyPracticeTip.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCategory, tinyOnly, normalizedQuery]);

  const filteredProphets = useMemo(() => {
    return OTHER_PROPHETS_FAVORITES.filter((p) => {
      if (selectedProphetId !== 'all' && p.id !== selectedProphetId) return false;
      if (!normalizedQuery) return true;
      const matchesProphetMeta =
        p.nameEnglish.toLowerCase().includes(normalizedQuery) ||
        p.titleEnglish.toLowerCase().includes(normalizedQuery) ||
        p.summary.toLowerCase().includes(normalizedQuery) ||
        p.signatureDuaOrHabit.toLowerCase().includes(normalizedQuery);
      const matchesFavorite = p.favorites.some(
        (f) =>
          f.title.toLowerCase().includes(normalizedQuery) ||
          f.detail.toLowerCase().includes(normalizedQuery) ||
          f.categoryLabel.toLowerCase().includes(normalizedQuery) ||
          f.source.toLowerCase().includes(normalizedQuery)
      );
      return matchesProphetMeta || matchesFavorite;
    });
  }, [selectedProphetId, normalizedQuery]);

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-black text-black dark:text-white overflow-hidden select-none">
      {/* Top Sticky Header */}
      <header className="px-4 pt-3 pb-3 border-b border-black/15 dark:border-white/15 bg-white dark:bg-black shrink-0 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onBackToDashboard}
              className="min-h-[40px] min-w-[40px] rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center active:scale-95 transition-colors shrink-0"
              aria-label="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#E5C158] shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A7214] dark:text-[#E5C158] truncate">
                  Prophetic Shama’il &amp; Beloved Habits
                </span>
              </div>
              <h1 className="text-base font-bold font-cinzel leading-tight truncate">
                Prophets’ Favorite Things
              </h1>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-[#FFF9E6] dark:bg-[#1E1807] border border-[#D4AF37]/60 text-[10.5px] font-bold text-[#8A6412] dark:text-[#E5C158] whitespace-nowrap shrink-0 tabular-nums">
            {MUHAMMAD_FAVORITES.length} + {OTHER_PROPHETS_FAVORITES.length} Prophets
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search gourd, musk, cats, miswak, Dawud, Ibrahim..."
            className="w-full min-h-[40px] pl-9 pr-9 py-2 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-xs text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-black dark:focus:border-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-500 hover:text-black dark:hover:text-white"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Primary Switcher: Last Prophet ﷺ vs 15 Noble Prophets */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
          <button
            onClick={() => setSectionTab('muhammad')}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              sectionTab === 'muhammad'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
            }`}
          >
            Prophet Muhammad ﷺ
          </button>
          <button
            onClick={() => setSectionTab('others')}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              sectionTab === 'others'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
            }`}
          >
            15 Noble Prophets (AS)
          </button>
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {sectionTab === 'muhammad' ? (
          <>
            {/* Intro Banner */}
            <div className="p-3.5 rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#FFFDF7] to-[#FFF8E3] dark:from-[#161205] dark:to-[#100C03] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158]">
                  Every Beloved Detail · Shama’il &amp; Sunnah
                </span>
                <button
                  onClick={() => setTinyOnly((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold border whitespace-nowrap transition-all ${
                    tinyOnly
                      ? 'bg-[#D4AF37] text-black border-[#9A7214]'
                      : 'bg-white/80 dark:bg-black/60 text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {tinyOnly ? 'Showing Small Intimate Details' : 'Filter: Small Intimate Details'}
                </button>
              </div>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                From Tharid and Dubba’ bottle gourd to cool sweet water, Ithmid kohl, his silver ring inscribed bottom-to-top, and kneeling to ask a child about his little sparrow.
              </p>
            </div>

            {/* Category Filter Strip */}
            <div className="flex flex-wrap items-center gap-1.5 pb-1">
              {MUHAMMAD_FAVORITE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                      active
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-black dark:hover:border-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Muhammad Favorites List */}
            {filteredMuhammadItems.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-bold text-neutral-600 dark:text-neutral-400">
                  No matching Prophetic favorite found.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setTinyOnly(false);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-3 pb-4">
                {filteredMuhammadItems.map((item) => (
                  <article
                    key={item.id}
                    className="p-4 rounded-2xl border-[1.5px] border-black/15 dark:border-white/15 bg-white dark:bg-neutral-950 space-y-2.5 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158]">
                          <span>
                            {MUHAMMAD_FAVORITE_CATEGORIES.find((c) => c.id === item.category)?.label}
                          </span>
                          {item.isTinyDetail && (
                            <span>· Intimate Detail</span>
                          )}
                        </div>
                        <h2 className="text-[15px] font-bold text-black dark:text-white leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                          {item.subtitle}
                        </p>
                      </div>
                      <span
                        dir="rtl"
                        className="font-quran text-lg text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] shrink-0 text-right leading-relaxed"
                      >
                        {item.arabicTitle}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      <HighlightedText text={item.description} />
                    </p>

                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-neutral-500">
                        <Heart className="w-3 h-3 text-[#9A7214] dark:text-[#E5C158]" />
                        <span>Why It Was Beloved</span>
                      </div>
                      <p className="text-xs text-black dark:text-white leading-relaxed">
                        <HighlightedText text={item.whyBeloved} />
                      </p>
                    </div>

                    <div className="pt-1 flex flex-col gap-1.5 text-[11px]">
                      <div className="text-neutral-600 dark:text-neutral-400">
                        <strong className="text-black dark:text-white">Practice Today:</strong>{' '}
                        <HighlightedText text={item.dailyPracticeTip} />
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-200/70 dark:border-neutral-800/70">
                        <span className="text-[10.5px] font-semibold text-neutral-500 dark:text-neutral-400 truncate">
                          {item.source}
                        </span>
                        {item.quranRef && (
                          <button
                            onClick={() =>
                              onOpenAyahInReader(
                                item.quranRef!.surahNumber,
                                item.quranRef!.ayahNumber
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black text-[10.5px] font-bold whitespace-nowrap shrink-0 active:scale-95"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>Read {item.quranRef.label}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {/* Other Prophets Selector */}
            <div className="flex flex-wrap items-center gap-1.5 pb-1">
              <button
                onClick={() => setSelectedProphetId('all')}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                  selectedProphetId === 'all'
                    ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                    : 'bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                }`}
              >
                All 15 Prophets
              </button>
              {OTHER_PROPHETS_FAVORITES.map((p) => {
                const active = selectedProphetId === p.id;
                const shortLabel = p.nameEnglish
                  .replace('Prophets ', '')
                  .replace('Prophet ', '')
                  .replace(' (AS)', '');
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProphetId(p.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                      active
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>

            {filteredProphets.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-bold text-neutral-600 dark:text-neutral-400">
                  No matching prophet or favorite item found.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedProphetId('all');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold"
                >
                  Show All Prophets
                </button>
              </div>
            ) : (
              <div className="space-y-4 pb-6">
                {filteredProphets.map((prophet) => (
                  <section
                    key={prophet.id}
                    className="p-4 rounded-2xl border-[1.5px] border-black/20 dark:border-white/20 bg-white dark:bg-neutral-950 space-y-3"
                  >
                    {/* Prophet Header */}
                    <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-neutral-200 dark:border-neutral-800">
                      <div className="min-w-0 space-y-0.5">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] block">
                          {prophet.eraLabel}
                        </span>
                        <h2 className="text-base font-bold font-cinzel text-black dark:text-white leading-tight">
                          {prophet.nameEnglish}
                        </h2>
                        <p className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
                          {prophet.titleEnglish}
                        </p>
                      </div>
                      <span
                        dir="rtl"
                        className="font-quran text-lg text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] shrink-0 text-right"
                      >
                        {prophet.nameArabic}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      <HighlightedText text={prophet.summary} />
                    </p>

                    <div className="px-3 py-2 rounded-xl bg-[#FFF9E6] dark:bg-[#1E1807] border border-[#D4AF37]/40 text-xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] block">
                        Signature Beloved Habit
                      </span>
                      <span className="font-semibold text-black dark:text-white">
                        <HighlightedText text={prophet.signatureDuaOrHabit} />
                      </span>
                    </div>

                    {/* Individual Favorites for This Prophet */}
                    <div className="space-y-2.5">
                      {prophet.favorites.map((fav) => (
                        <div
                          key={fav.id}
                          className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                                {fav.categoryLabel}
                              </span>
                              <h3 className="text-xs font-bold text-black dark:text-white leading-snug">
                                {fav.title}
                              </h3>
                            </div>
                            {fav.arabicTitle && (
                              <span
                                dir="rtl"
                                className="font-quran text-sm text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] shrink-0 text-right"
                              >
                                {fav.arabicTitle}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                            <HighlightedText text={fav.detail} />
                          </p>

                          <div className="flex items-center justify-between gap-2 pt-1 text-[10.5px]">
                            <span className="font-medium text-neutral-500 dark:text-neutral-400 truncate">
                              {fav.source}
                            </span>
                            {fav.quranRef && (
                              <button
                                onClick={() =>
                                  onOpenAyahInReader(
                                    fav.quranRef!.surahNumber,
                                    fav.quranRef!.ayahNumber
                                  )
                                }
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black font-bold whitespace-nowrap shrink-0 active:scale-95"
                              >
                                <BookOpen className="w-3 h-3" />
                                <span>{fav.quranRef.label}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
