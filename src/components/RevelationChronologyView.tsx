import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  MapPin,
  Search,
  Sparkles,
  ScrollText,
  X,
} from 'lucide-react';
import {
  ChronologicalRevelationNode,
  getChronologicalRevelationTimeline,
} from '../data/chronologicalRevelationTimeline';
import { Ayah, SurahDetail, UserProfileData } from '../types/quran';
import { getCachedSurahSync, getSurahFromIdb } from '../utils/offlineQuranStore';
import { HighlightedText } from './HighlightedText';

interface RevelationChronologyViewProps {
  profile: UserProfileData;
  onBackToDashboard: () => void;
  onSelectVerseDetail: (node: ChronologicalRevelationNode) => void;
}

type TimelineFilter = 'all' | 'landmarks' | 'makkan' | 'madinan';
type ThreadDensityMode = 'detailed' | 'verses_only';

export const RevelationChronologyView: React.FC<RevelationChronologyViewProps> = ({
  profile,
  onBackToDashboard,
  onSelectVerseDetail,
}) => {
  const allNodes = useMemo(() => getChronologicalRevelationTimeline(), []);
  const landmarkCount = useMemo(
    () => allNodes.filter((n) => n.isLandmarkMoment).length,
    [allNodes]
  );

  const [filter, setFilter] = useState<TimelineFilter>('all');
  const [threadMode, setThreadMode] = useState<ThreadDensityMode>('detailed');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [verseTextsMap, setVerseTextsMap] = useState<Record<string, Ayah[]>>({});
  const [expandedFullSurahs, setExpandedFullSurahs] = useState<Record<string, boolean>>({});
  const surahCacheRef = useRef<Map<number, SurahDetail>>(new Map());

  const filteredNodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allNodes.filter((n) => {
      if (filter === 'landmarks' && !n.isLandmarkMoment) return false;
      if (filter === 'makkan' && !n.phase.includes('Makkan')) return false;
      if (filter === 'madinan' && !n.phase.includes('Madinan')) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.surahNameEnglish.toLowerCase().includes(q) ||
        `${n.surahNumber}:${n.fromAyah}`.includes(q) ||
        `${n.surahNumber}:${n.fromAyah}-${n.toAyah}`.includes(q) ||
        n.whyRevealedConnection.toLowerCase().includes(q) ||
        n.whatWasHappening.toLowerCase().includes(q) ||
        n.eraTag.toLowerCase().includes(q)
      );
    });
  }, [allNodes, filter, searchQuery]);

  // Hydrate complete Arabic & English verses (no truncation) from bundled /data/quran JSON + IDB
  useEffect(() => {
    let cancelled = false;
    const neededSurahs = Array.from(new Set(filteredNodes.map((n) => n.surahNumber)));

    const loadSurahs = async () => {
      const updates: Record<string, Ayah[]> = {};
      await Promise.all(
        neededSurahs.map(async (sNum) => {
          let detail: SurahDetail | null =
            surahCacheRef.current.get(sNum) || getCachedSurahSync(sNum);
          if (!detail) {
            detail = await getSurahFromIdb(sNum);
          }
          if (!detail) {
            try {
              const res = await fetch(`/data/quran/${sNum}.json`);
              if (res.ok) {
                detail = (await res.json()) as SurahDetail;
              }
            } catch {
              // ignore offline miss
            }
          }
          if (!detail || cancelled) return;
          surahCacheRef.current.set(sNum, detail);

          for (const node of filteredNodes) {
            if (node.surahNumber !== sNum) continue;
            const key = node.id;
            const fullSlice = detail.ayahs.filter(
              (a) => a.numberInSurah >= node.fromAyah && a.numberInSurah <= node.toAyah
            );
            if (fullSlice.length > 0) {
              updates[key] = fullSlice;
            }
          }
        })
      );

      if (!cancelled && Object.keys(updates).length > 0) {
        setVerseTextsMap((prev) => ({ ...prev, ...updates }));
      }
    };

    loadSurahs();
    return () => {
      cancelled = true;
    };
  }, [filteredNodes]);

  const toggleSurahExpand = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setExpandedFullSurahs((prev) => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-black text-black dark:text-white overflow-hidden select-none">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-black/15 dark:border-white/15 px-4 pt-3 pb-2.5 space-y-2.5 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onBackToDashboard}
              className="min-w-[40px] min-h-[40px] -ml-1 flex items-center justify-center rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all active:scale-95 shrink-0"
              aria-label="Back to Dashboard"
            >
              <ArrowLeft className="w-4.5 h-4.5 stroke-[2.2]" />
            </button>

            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <h1 className="text-[15.5px] font-bold tracking-tight truncate leading-none">
                  Chronological Revelation
                </h1>
                <span
                  dir="rtl"
                  className="font-scheherazade text-[14px] font-bold text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] leading-none shrink-0"
                >
                  تَنْزِيلُ الْقُرْآنِ
                </span>
              </div>
              <p className="text-[10.5px] font-medium text-neutral-500 dark:text-neutral-400 truncate mt-1 tabular-nums">
                610–632 CE · {filteredNodes.length} Stages · {landmarkCount} Golden Events
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowSearch((s) => !s)}
            className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border-[1.5px] transition-all active:scale-95 shrink-0 ${
              showSearch
                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                : 'border-black/25 dark:border-white/25 bg-white dark:bg-black text-black dark:text-white'
            }`}
            aria-label="Search revelation timeline"
          >
            {showSearch ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
        </div>

        {/* Optional Search Input */}
        {showSearch && (
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search verse (e.g. 96:1), event, Badr, Hira, Uhud, Ta'if..."
              className="w-full h-10 px-3.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/15 dark:border-white/15 text-xs font-medium text-black dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#D4AF37]"
              autoFocus
            />
          </div>
        )}

        {/* Thread Density Toggle + Era Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1 py-0.5">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'landmarks', label: `Golden Events (${landmarkCount})` },
                { id: 'makkan', label: 'Makkan' },
                { id: 'madinan', label: 'Madinan' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all tabular-nums ${
                  filter === tab.id
                    ? tab.id === 'landmarks'
                      ? 'bg-[#D4AF37] text-black'
                      : 'bg-black text-white dark:bg-white dark:text-black'
                    : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-black/10 dark:border-white/15'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-[#C59B27]/70 p-0.5 bg-neutral-100 dark:bg-neutral-900 shrink-0"
            role="group"
            aria-label="Thread display mode"
          >
            <button
              type="button"
              onClick={() => setThreadMode('detailed')}
              className={`px-2 py-1 rounded-md text-[10px] font-bold whitespace-nowrap transition-all ${
                threadMode === 'detailed'
                  ? 'bg-[#D4AF37] text-black'
                  : 'text-neutral-600 dark:text-neutral-300'
              }`}
            >
              With Story
            </button>
            <button
              type="button"
              onClick={() => setThreadMode('verses_only')}
              className={`px-2 py-1 rounded-md text-[10px] font-bold whitespace-nowrap transition-all flex items-center gap-0.5 ${
                threadMode === 'verses_only'
                  ? 'bg-[#D4AF37] text-black'
                  : 'text-neutral-600 dark:text-neutral-300'
              }`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              <span>Verses Only</span>
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable Golden Thread Timeline Canvas */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-12 space-y-5">
        {/* Golden Dawn Banner */}
        <div className="p-4 rounded-2xl border-[1.5px] border-[#D4AF37]/80 bg-gradient-to-br from-[#FFFDF5] via-white to-[#FFF9E6] dark:from-[#161205] dark:via-black dark:to-[#120E04] space-y-1.5 shadow-[0_4px_18px_rgba(212,175,55,0.12)]">
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F680C] dark:text-[#F3D578]">
            <span>23 Years of Living Revelation</span>
            <span>610 CE → 632 CE</span>
          </div>
          <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 leading-relaxed">
            Walk down the golden thread showing every special-event revelation and chronological stage in full—from Cave Hira (96:1–5) to the final verse (2:281). Tap any stage to open its dedicated Hadith &amp; Tafsir Ibn Kathir tab.
          </p>
        </div>

        {/* Continuous Vertical Golden Thread */}
        <div className="relative pl-10 pr-0.5 pt-1 pb-4">
          {/* The Vertical Golden Thread Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] top-3 bottom-4 w-[2.5px] rounded-full bg-gradient-to-b from-[#9A7214] via-[#F3D578] to-[#B8860B] shadow-[0_0_12px_rgba(212,175,55,0.45)]"
          />

          <div className="space-y-6">
            {filteredNodes.map((node, idx) => {
              const allSpanAyahs = verseTextsMap[node.id] || [];
              // Always render ALL verses for every Golden Special Event (isLandmarkMoment)
              // and short Surahs; for long full-Surah summary stages (> 10 ayahs), allow inline expand.
              const isCollapsibleSurah = !node.isLandmarkMoment && allSpanAyahs.length > 10;
              const isExpanded = Boolean(expandedFullSurahs[node.id]);
              const displayedAyahs =
                isCollapsibleSurah && !isExpanded ? allSpanAyahs.slice(0, 6) : allSpanAyahs;

              const verseLabel =
                node.toAyah > node.fromAyah
                  ? `${node.surahNumber}:${node.fromAyah}–${node.toAyah}`
                  : `${node.surahNumber}:${node.fromAyah}`;
              const isLandmark = node.isLandmarkMoment;

              return (
                <div key={node.id} className="relative">
                  {/* Golden Node Bead on Thread */}
                  <div
                    className={`absolute -left-10 top-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all text-[11px] font-bold tabular-nums ${
                      isLandmark
                        ? 'bg-[#D4AF37] text-black border-2 border-[#FFF3C4] shadow-[0_0_14px_rgba(212,175,55,0.75)]'
                        : 'bg-white dark:bg-black text-[#8F680C] dark:text-[#F3D578] border-[1.5px] border-[#D4AF37]/75'
                    }`}
                  >
                    {filter === 'all' ? node.orderNumber : idx + 1}
                  </div>

                  {/* Clickable Card Opening Dedicated Detail Tab */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectVerseDetail(node)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectVerseDetail(node);
                      }
                    }}
                    className={`group w-full cursor-pointer rounded-2xl p-4 text-left transition-all active:scale-[0.995] border-[1.5px] space-y-3 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                      isLandmark
                        ? 'bg-white dark:bg-neutral-950 border-[#D4AF37]/85 shadow-[0_4px_18px_rgba(212,175,55,0.14)] hover:border-[#B8860B] dark:hover:border-[#F3D578]'
                        : 'bg-white dark:bg-black border-black/15 dark:border-white/20 hover:border-black dark:hover:border-white'
                    }`}
                  >
                    {/* Meta Header: Chronological Ref · Phase · Era (Unboxed typography) */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#8F680C] dark:text-[#F3D578] flex-wrap">
                          {isLandmark && (
                            <>
                              <span>Golden Event</span>
                              <span className="text-neutral-400" aria-hidden="true">·</span>
                            </>
                          )}
                          <span>
                            Surah {node.surahNameEnglish} ({verseLabel})
                          </span>
                          <span className="text-neutral-400" aria-hidden="true">·</span>
                          <span>{node.phase}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-medium text-neutral-500 dark:text-neutral-400 flex-wrap">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>{node.eraTag}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span>{node.location}</span>
                          </span>
                        </div>
                      </div>

                      <span
                        className="font-quran text-sm font-bold text-black dark:text-white [letter-spacing:0] shrink-0"
                        dir="rtl"
                      >
                        {node.surahNameArabic}
                      </span>
                    </div>

                    {/* Revealed Verse(s) Box — ALL verses in full span without truncation */}
                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/90 border border-black/10 dark:border-white/10 space-y-2.5">
                      {displayedAyahs.length > 0 ? (
                        <>
                          <div className="divide-y divide-black/10 dark:divide-white/10">
                            {displayedAyahs.map((ayah) => (
                              <div key={ayah.numberInSurah} className="py-2 first:pt-0 last:pb-0 space-y-1.5">
                                <p
                                  dir="rtl"
                                  className={`${
                                    profile.calligraphyFont === 'indopak'
                                      ? 'font-indopak'
                                      : profile.calligraphyFont === 'scheherazade'
                                      ? 'font-scheherazade'
                                      : 'font-quran'
                                  } text-lg sm:text-xl leading-[2.2] [letter-spacing:0] font-bold text-black dark:text-white text-right`}
                                >
                                  {ayah.textArabic}{' '}
                                  <span className="font-cinzel text-xs text-[#9A7214] dark:text-[#F3D578] [letter-spacing:0]">
                                    ۝{ayah.numberInSurah}
                                  </span>
                                </p>
                                <p className="text-xs sm:text-[13px] text-neutral-800 dark:text-neutral-200 font-book-serif leading-relaxed">
                                  <span className="font-bold text-[#8F680C] dark:text-[#F3D578] tabular-nums mr-1.5">
                                    {node.surahNumber}:{ayah.numberInSurah}
                                  </span>
                                  <HighlightedText text={ayah.textEnglish} />
                                </p>
                              </div>
                            ))}
                          </div>

                          {isCollapsibleSurah && (
                            <button
                              type="button"
                              onClick={(e) => toggleSurahExpand(e, node.id)}
                              className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-white dark:bg-black border border-black/15 dark:border-white/20 text-[11px] font-bold text-[#8F680C] dark:text-[#F3D578] flex items-center justify-center gap-1.5 hover:border-[#D4AF37] transition-colors"
                            >
                              {isExpanded ? (
                                <>
                                  <ChevronUp className="w-3.5 h-3.5" />
                                  <span>Show fewer verses</span>
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="w-3.5 h-3.5" />
                                  <span>
                                    Show all {allSpanAyahs.length} verses of Surah{' '}
                                    {node.surahNameEnglish}
                                  </span>
                                </>
                              )}
                            </button>
                          )}
                        </>
                      ) : (
                        <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                          {node.title} · Surah {node.surahNumber}, Ayah {node.fromAyah}
                          {node.toAyah > node.fromAyah ? `–${node.toAyah}` : ''}
                        </p>
                      )}
                    </div>

                    {/* Detailed Connection: Why It Came & What Was Happening (Hidden in 'Verses Only' mode) */}
                    {threadMode === 'detailed' && (
                      <div className="space-y-2.5 pt-0.5">
                        <h3 className="text-[13.5px] font-bold text-black dark:text-white leading-snug">
                          {node.title}
                        </h3>

                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F680C] dark:text-[#E5C158] block mb-0.5">
                              Why These Verses Came:
                            </span>
                            <p className="text-neutral-800 dark:text-neutral-200 leading-relaxed">
                              <HighlightedText text={node.whyRevealedConnection} />
                            </p>
                          </div>

                          <div className="p-2.5 rounded-xl bg-neutral-100/80 dark:bg-neutral-900 border border-black/10 dark:border-white/10">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block mb-0.5">
                              What Was Happening at That Moment:
                            </span>
                            <p className="text-neutral-900 dark:text-neutral-100 leading-relaxed">
                              <HighlightedText text={node.whatWasHappening} />
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Footer Action Cue to Open New Detail Tab */}
                    <div className="pt-2 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-neutral-600 dark:text-neutral-400 flex items-center gap-1 truncate">
                        <ScrollText className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#E5C158] shrink-0" />
                        <span className="truncate">{node.hadithSource}</span>
                      </span>
                      <span className="text-black dark:text-white flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Hadith &amp; Tafsir</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
