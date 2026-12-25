import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  GitBranch,
  History,
  Loader2,
  MapPin,
  Play,
  Quote,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import {
  ChronologicalRevelationNode,
  getChronologicalRevelationTimeline,
} from '../data/chronologicalRevelationTimeline';
import { Ayah, SurahDetail, UserProfileData } from '../types/quran';
import { getCachedSurahSync, getSurahFromIdb } from '../utils/offlineQuranStore';
import { getCachedVerseTafsirSync, getVerseTafsirOffline } from '../utils/offlineTafsirStore';
import { getPreciseVerseTafsir } from '../utils/verseTafsir';
import { getRelatedHadith } from '../utils/hadithDatabase';
import { transliterateUrduToRoman } from '../utils/urduTransliteration';
import { WordInspectorPanel } from './WordInspectorPanel';
import { HighlightedText } from './HighlightedText';
import { buildDeepNoteTafsir } from '../utils/deepTafsirStudy';
import { DeepNoteTafsirSection } from './DeepNoteTafsirSection';

interface RevelationVerseDetailViewProps {
  node: ChronologicalRevelationNode;
  allNodes?: ChronologicalRevelationNode[];
  profile: UserProfileData;
  onBackToTimeline: () => void;
  onSelectNode: (node: ChronologicalRevelationNode) => void;
  onOpenInReader: (surahNumber: number, ayahNumber: number) => void;
  onPlayAyahInReciter: (surahNumber: number, ayahNumber: number) => void;
}

export const RevelationVerseDetailView: React.FC<RevelationVerseDetailViewProps> = ({
  node,
  allNodes: providedNodes,
  profile,
  onBackToTimeline,
  onSelectNode,
  onOpenInReader,
  onPlayAyahInReciter,
}) => {
  const allNodes = React.useMemo(
    () => providedNodes || getChronologicalRevelationTimeline(),
    [providedNodes]
  );
  const [surahDetail, setSurahDetail] = useState<SurahDetail | null>(() =>
    getCachedSurahSync(node.surahNumber)
  );
  const [activeAyahNum, setActiveAyahNum] = useState<number>(node.fromAyah);
  const [ibnKathirEn, setIbnKathirEn] = useState<string | null>(null);
  const [regionalTafsir, setRegionalTafsir] = useState<string | null>(null);
  const [isLoadingTafsir, setIsLoadingTafsir] = useState<boolean>(false);
  const [showWordRoots, setShowWordRoots] = useState<boolean>(false);
  const [viewAllVerses, setViewAllVerses] = useState<boolean>(false);

  const useAssamese = Boolean(profile.showAssamese && !profile.showUrdu);
  const useUrdu = Boolean(!useAssamese && profile.showUrdu);

  useEffect(() => {
    setActiveAyahNum(node.fromAyah);
    setShowWordRoots(false);
    setViewAllVerses(node.toAyah > node.fromAyah && node.toAyah - node.fromAyah <= 30);
  }, [node.id, node.fromAyah, node.toAyah]);

  // Load Surah JSON offline-first
  useEffect(() => {
    let cancelled = false;
    const loadSurah = async () => {
      let detail = getCachedSurahSync(node.surahNumber);
      if (!detail) detail = await getSurahFromIdb(node.surahNumber);
      if (!detail) {
        try {
          const res = await fetch(`/data/quran/${node.surahNumber}.json`);
          if (res.ok) detail = (await res.json()) as SurahDetail;
        } catch {
          // ignore
        }
      }
      if (!cancelled) setSurahDetail(detail);
    };
    loadSurah();
    return () => {
      cancelled = true;
    };
  }, [node.surahNumber]);

  // Load offline Tafsir Ibn Kathir for activeAyahNum
  useEffect(() => {
    const cachedEn = getCachedVerseTafsirSync(node.surahNumber, activeAyahNum, 'en');
    const cachedReg = useAssamese
      ? getCachedVerseTafsirSync(node.surahNumber, activeAyahNum, 'as')
      : useUrdu
      ? getCachedVerseTafsirSync(node.surahNumber, activeAyahNum, 'ur')
      : null;

    setIbnKathirEn(cachedEn);
    setRegionalTafsir(cachedReg);

    let cancelled = false;
    if (!cachedEn || ((useAssamese || useUrdu) && !cachedReg)) {
      setIsLoadingTafsir(true);
      Promise.all([
        cachedEn ? Promise.resolve(cachedEn) : getVerseTafsirOffline(node.surahNumber, activeAyahNum, 'en'),
        useAssamese
          ? cachedReg
            ? Promise.resolve(cachedReg)
            : getVerseTafsirOffline(node.surahNumber, activeAyahNum, 'as')
          : useUrdu
          ? cachedReg
            ? Promise.resolve(cachedReg)
            : getVerseTafsirOffline(node.surahNumber, activeAyahNum, 'ur')
          : Promise.resolve(null),
      ])
        .then(([enText, regText]) => {
          if (cancelled) return;
          setIbnKathirEn(enText);
          setRegionalTafsir(regText);
          setIsLoadingTafsir(false);
        })
        .catch(() => {
          if (!cancelled) setIsLoadingTafsir(false);
        });
    } else {
      setIsLoadingTafsir(false);
    }

    return () => {
      cancelled = true;
    };
  }, [node.surahNumber, activeAyahNum, useAssamese, useUrdu]);

  const spanAyahs: Ayah[] = (surahDetail?.ayahs || []).filter(
    (a) => a.numberInSurah >= node.fromAyah && a.numberInSurah <= node.toAyah
  );
  const activeAyah =
    spanAyahs.find((a) => a.numberInSurah === activeAyahNum) ||
    (surahDetail?.ayahs || []).find((a) => a.numberInSurah === activeAyahNum) ||
    spanAyahs[0] ||
    null;

  const preciseTafsir = activeAyah
    ? getPreciseVerseTafsir(
        node.surahNumber,
        activeAyah.numberInSurah,
        node.surahNameEnglish,
        activeAyah.textArabic,
        activeAyah.textEnglish,
        activeAyah.textUrdu,
        activeAyah.textAssamese
      )
    : null;

  const relatedHadith = getRelatedHadith(node.surahNumber, activeAyahNum);

  const currentIndex = allNodes.findIndex((n) => n.id === node.id);
  const prevNode = currentIndex > 0 ? allNodes[currentIndex - 1] : null;
  const nextNode =
    currentIndex >= 0 && currentIndex < allNodes.length - 1 ? allNodes[currentIndex + 1] : null;

  const verseRangeLabel =
    node.toAyah > node.fromAyah
      ? `${node.surahNumber}:${node.fromAyah}–${node.toAyah}`
      : `${node.surahNumber}:${node.fromAyah}`;

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-black text-black dark:text-white overflow-hidden select-none">
      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-black/15 dark:border-white/15 px-4 py-3 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={onBackToTimeline}
            className="min-w-[40px] min-h-[40px] -ml-1 flex items-center justify-center rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all active:scale-95 shrink-0"
            aria-label="Back to Chronological Thread"
          >
            <ArrowLeft className="w-4.5 h-4.5 stroke-[2.2]" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#8F680C] dark:text-[#F3D578] uppercase tracking-wider">
              <span>Stage #{node.orderNumber}</span>
              <span>·</span>
              <span>{node.phase}</span>
            </div>
            <h1 className="text-[15px] font-bold text-black dark:text-white truncate leading-tight">
              Surah {node.surahNameEnglish} ({verseRangeLabel})
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={!prevNode}
            onClick={() => prevNode && onSelectNode(prevNode)}
            className="min-w-[38px] min-h-[38px] rounded-xl border border-black/20 dark:border-white/20 flex items-center justify-center disabled:opacity-30 active:scale-95 transition-transform"
            title="Previous Chronological Revelation"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!nextNode}
            onClick={() => nextNode && onSelectNode(nextNode)}
            className="min-w-[38px] min-h-[38px] rounded-xl border border-black/20 dark:border-white/20 flex items-center justify-center disabled:opacity-30 active:scale-95 transition-transform"
            title="Next Chronological Revelation"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Detail Tab Body */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-12 space-y-5 bg-neutral-50 dark:bg-black">
        {/* 1. Golden Thread Verse Card */}
        <div className="relative pl-6">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-3 bottom-3 w-[2.5px] rounded-full bg-gradient-to-b from-[#9A7214] via-[#F3D578] to-[#B8860B] shadow-[0_0_10px_rgba(212,175,55,0.45)]"
          />
          <div
            aria-hidden="true"
            className="absolute left-0 top-4 w-4 h-4 rounded-full bg-[#D4AF37] border-2 border-[#FFF3C4] shadow-[0_0_10px_rgba(212,175,55,0.75)]"
          />

          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-950 border-[1.5px] border-[#D4AF37]/85 shadow-[0_4px_18px_rgba(212,175,55,0.14)] space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F680C] dark:text-[#F3D578] block">
                  Revealed Verse · {node.surahNumber}:{activeAyahNum}
                </span>
                <div className="flex items-center gap-2 text-[10.5px] text-neutral-600 dark:text-neutral-400 font-medium flex-wrap">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {node.eraTag}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {node.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onPlayAyahInReciter(node.surahNumber, activeAyahNum)}
                  className="min-h-[38px] px-2.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform"
                  title="Listen to Recitation"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInReader(node.surahNumber, activeAyahNum)}
                  className="min-h-[38px] px-2.5 rounded-xl border border-black/20 dark:border-white/20 bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform"
                  title="Open inside Full Qur'an Reader"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read</span>
                </button>
              </div>
            </div>

            {/* Selector if multiple verses in this chronological span */}
            {spanAyahs.length > 1 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-neutral-600 dark:text-neutral-400 tabular-nums">
                    {spanAyahs.length} Verses in Stage · Active: {node.surahNumber}:{activeAyahNum}
                  </span>
                  <div
                    className="inline-flex items-center rounded-lg border border-[#C59B27]/70 p-0.5 bg-neutral-100 dark:bg-neutral-900 shrink-0"
                    role="group"
                    aria-label="Verse view mode"
                  >
                    <button
                      type="button"
                      onClick={() => setViewAllVerses(true)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap transition-all ${
                        viewAllVerses
                          ? 'bg-[#D4AF37] text-black'
                          : 'text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      All {spanAyahs.length} Verses
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewAllVerses(false)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap transition-all ${
                        !viewAllVerses
                          ? 'bg-[#D4AF37] text-black'
                          : 'text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      Single Ayah
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 py-0.5">
                  {spanAyahs.map((a) => (
                    <button
                      key={a.numberInSurah}
                      type="button"
                      onClick={() => setActiveAyahNum(a.numberInSurah)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold tabular-nums transition-all ${
                        activeAyahNum === a.numberInSurah
                          ? 'bg-[#D4AF37] text-black'
                          : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-black/10 dark:border-white/15'
                      }`}
                    >
                      Ayah {a.numberInSurah}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {viewAllVerses && spanAyahs.length > 1 ? (
              <div className="space-y-3 pt-1">
                <div className="divide-y divide-black/10 dark:divide-white/15">
                  {spanAyahs.map((ayah) => {
                    const isSelected = ayah.numberInSurah === activeAyahNum;
                    return (
                      <div
                        key={ayah.numberInSurah}
                        onClick={() => setActiveAyahNum(ayah.numberInSurah)}
                        className={`py-3 first:pt-1 last:pb-1 space-y-2 cursor-pointer rounded-xl px-2 transition-colors ${
                          isSelected ? 'bg-[#FFFDF5] dark:bg-[#171306]' : ''
                        }`}
                      >
                        <p
                          dir="rtl"
                          className={`${
                            profile.calligraphyFont === 'indopak'
                              ? 'font-indopak'
                              : profile.calligraphyFont === 'scheherazade'
                              ? 'font-scheherazade'
                              : 'font-quran'
                          } text-xl sm:text-2xl leading-[2.25] [letter-spacing:0] font-bold text-black dark:text-white text-right select-text`}
                        >
                          {ayah.textArabic}{' '}
                          <span className="font-cinzel text-sm text-[#9A7214] dark:text-[#F3D578] select-none [letter-spacing:0]">
                            ۝ {ayah.numberInSurah}
                          </span>
                        </p>

                        <p className="text-sm sm:text-[15px] text-black dark:text-neutral-100 font-book-serif leading-relaxed select-text">
                          <span className="font-bold text-[#8F680C] dark:text-[#F3D578] tabular-nums mr-1.5">
                            {node.surahNumber}:{ayah.numberInSurah}
                          </span>
                          <HighlightedText text={ayah.textEnglish} />
                        </p>

                        {useAssamese && ayah.textAssamese && (
                          <p className="font-assamese text-sm text-black dark:text-white font-semibold leading-relaxed select-text">
                            {ayah.textAssamese}
                          </p>
                        )}

                        {useUrdu && ayah.textUrdu && (
                          <p className="font-book-serif text-sm text-black dark:text-white font-medium leading-relaxed select-text">
                            {transliterateUrduToRoman(ayah.textUrdu)}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Quick toggle to inspect word roots & pronunciation for activeAyah */}
                {activeAyah && (
                  <div className="pt-2 border-t border-black/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setShowWordRoots((s) => !s)}
                      className="w-full min-h-[42px] px-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/15 dark:border-white/15 text-xs font-bold text-black dark:text-white flex items-center justify-between active:scale-[0.99] transition-transform"
                    >
                      <span className="flex items-center gap-1.5">
                        <GitBranch className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#F3D578]" />
                        <span>
                          Word-by-Word Root Meaning &amp; Pronunciation ({node.surahNumber}:
                          {activeAyah.numberInSurah})
                        </span>
                      </span>
                      <span>{showWordRoots ? 'Hide' : 'Inspect'}</span>
                    </button>

                    {showWordRoots && (
                      <div className="mt-3 pt-2">
                        <WordInspectorPanel
                          surahNumber={node.surahNumber}
                          ayahNumber={activeAyah.numberInSurah}
                          textArabic={activeAyah.textArabic}
                          compact
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : activeAyah ? (
              <div className="space-y-3 pt-1">
                <p
                  dir="rtl"
                  className={`${
                    profile.calligraphyFont === 'indopak'
                      ? 'font-indopak'
                      : profile.calligraphyFont === 'scheherazade'
                      ? 'font-scheherazade'
                      : 'font-quran'
                  } text-2xl sm:text-3xl leading-[2.3] [letter-spacing:0] font-bold text-black dark:text-white text-right select-text`}
                >
                  {activeAyah.textArabic}{' '}
                  <span className="font-cinzel text-base text-[#9A7214] dark:text-[#F3D578] select-none [letter-spacing:0]">
                    ۝ {activeAyah.numberInSurah}
                  </span>
                </p>

                <div className="pt-2.5 border-t border-black/10 dark:border-white/15 space-y-2">
                  <p className="text-sm sm:text-[15px] text-black dark:text-neutral-100 font-book-serif leading-relaxed select-text">
                    <HighlightedText text={activeAyah.textEnglish} />
                  </p>

                  {useAssamese && activeAyah.textAssamese && (
                    <p className="font-assamese text-sm text-black dark:text-white font-semibold pt-2 border-t border-black/10 dark:border-white/10 leading-relaxed select-text">
                      {activeAyah.textAssamese}
                    </p>
                  )}

                  {useUrdu && activeAyah.textUrdu && (
                    <p className="font-book-serif text-sm text-black dark:text-white font-medium pt-2 border-t border-black/10 dark:border-white/10 leading-relaxed select-text">
                      {transliterateUrduToRoman(activeAyah.textUrdu)}
                    </p>
                  )}
                </div>

                {/* Quick toggle to inspect word roots & pronunciation */}
                <div className="pt-2 border-t border-black/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowWordRoots((s) => !s)}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/15 dark:border-white/15 text-xs font-bold text-black dark:text-white flex items-center justify-between active:scale-[0.99] transition-transform"
                  >
                    <span className="flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#F3D578]" />
                      <span>Word-by-Word Root Meaning &amp; Pronunciation</span>
                    </span>
                    <span>{showWordRoots ? 'Hide' : 'Inspect'}</span>
                  </button>

                  {showWordRoots && (
                    <div className="mt-3 pt-2">
                      <WordInspectorPanel
                        surahNumber={node.surahNumber}
                        ayahNumber={activeAyah.numberInSurah}
                        textArabic={activeAyah.textArabic}
                        compact
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading verse text...</span>
              </div>
            )}
          </div>
        </div>

        {/* 2. Why These Verses Came & Historical Moment */}
        <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-black/15 dark:border-white/15 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-black/10 dark:border-white/15">
            <History className="w-4 h-4 text-[#9A7214] dark:text-[#F3D578] shrink-0" />
            <h2 className="text-sm font-bold text-black dark:text-white font-cinzel">
              Why Revealed &amp; Historical Moment
            </h2>
          </div>

          <h3 className="text-[14px] font-bold text-black dark:text-white leading-snug">
            {node.title}
          </h3>

          <div className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F680C] dark:text-[#E5C158] block mb-0.5">
                Connection — Why These Verses Came:
              </span>
              <p className="text-neutral-800 dark:text-neutral-200 select-text">
                <HighlightedText text={node.whyRevealedConnection} />
              </p>
            </div>

            <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/10 dark:border-white/15">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block mb-0.5">
                What Was Happening at That Moment:
              </span>
              <p className="text-neutral-900 dark:text-neutral-100 select-text">
                <HighlightedText text={node.whatWasHappening} />
              </p>
            </div>

            <div className="p-3 rounded-xl bg-black text-white dark:bg-white dark:text-black">
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80 block mb-0.5">
                Study Insight:
              </span>
              <p className="text-xs font-semibold leading-relaxed">
                {node.studyInsight}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Authentic Prophetic Hadith(s) */}
        <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-black/15 dark:border-white/15 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10 dark:border-white/15">
            <div className="flex items-center gap-2">
              <Quote className="w-4 h-4 text-[#9A7214] dark:text-[#F3D578] shrink-0" />
              <h2 className="text-sm font-bold text-black dark:text-white font-cinzel">
                Authentic Prophetic Hadith
              </h2>
            </div>
            <span className="text-[10px] font-mono font-bold text-neutral-600 dark:text-neutral-400 text-right">
              {node.hadithSource}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/10 dark:border-white/15 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F680C] dark:text-[#E5C158] flex items-center gap-1">
              <ScrollText className="w-3 h-3" />
              <span>Revelation Hadith Account</span>
            </span>
            <p className="text-xs sm:text-[13.5px] font-book-serif italic text-neutral-900 dark:text-neutral-100 leading-relaxed select-text">
              <HighlightedText text={node.hadithNarration} />
            </p>
          </div>

          {relatedHadith && (
            <div className="p-3.5 rounded-xl bg-white dark:bg-black border border-black/15 dark:border-white/15 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-black dark:text-white">
                  Narrator: {relatedHadith.narrator}
                </span>
                <span className="font-mono text-neutral-600 dark:text-neutral-400">
                  {relatedHadith.source}
                </span>
              </div>
              <p className="text-xs sm:text-[13.5px] font-book-serif italic text-neutral-900 dark:text-neutral-100 leading-relaxed select-text">
                "<HighlightedText text={relatedHadith.textEnglish} />"
              </p>
              {useUrdu && relatedHadith.textUrdu && (
                <p className="text-xs text-neutral-800 dark:text-neutral-200 font-book-serif leading-relaxed">
                  {transliterateUrduToRoman(relatedHadith.textUrdu)}
                </p>
              )}
              <p className="text-[11px] text-neutral-700 dark:text-neutral-300 font-medium pt-1 border-t border-black/10 dark:border-white/10">
                <strong>Connection:</strong> <HighlightedText text={relatedHadith.relevance} />
              </p>
            </div>
          )}
        </section>

        {/* 4. Complete Tafsir Ibn Kathir */}
        <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-neutral-950 border-[1.5px] border-black/20 dark:border-white/20 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10 dark:border-white/15">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-black dark:text-white shrink-0" />
              <h2 className="text-sm font-bold text-black dark:text-white font-cinzel">
                Tafsir Ibn Kathir ({node.surahNumber}:{activeAyahNum})
              </h2>
            </div>
            {isLoadingTafsir && <Loader2 className="w-4 h-4 animate-spin text-neutral-500" />}
          </div>

          {preciseTafsir && (() => {
            const deepStudy = buildDeepNoteTafsir({
              surahNumber: node.surahNumber,
              ayahNumber: activeAyahNum,
              surahNameEnglish: node.surahNameEnglish,
              verseEnglish: activeAyah?.textEnglish || node.studyInsight || '',
              tafsir: preciseTafsir,
              ibnKathirEn,
              hadith: relatedHadith,
            });
            return (
              <DeepNoteTafsirSection
                study={deepStudy}
                onNavigateToAyah={(sNum, aNum) => onOpenInReader(sNum, aNum)}
              />
            );
          })()}

          <div className="text-sm sm:text-[15px] text-neutral-900 dark:text-neutral-200 font-book-serif leading-[1.85] whitespace-pre-line select-text pt-1 border-t border-black/10 dark:border-white/10">
            <span className="text-[10px] font-sans-ui font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block mb-1.5">
              Full Classical Commentary (Imam Ibn Kathir):
            </span>
            <HighlightedText text={ibnKathirEn || preciseTafsir?.explanation || 'Loading Tafsir commentary...'} />
          </div>

          {useAssamese && (regionalTafsir || preciseTafsir?.assameseExplanation) && (
            <div className="p-3.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/10 dark:border-white/15 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block">
                অসমীয়া তাফছীৰ:
              </span>
              <p className="font-assamese text-sm text-black dark:text-white font-semibold leading-relaxed whitespace-pre-line select-text">
                {regionalTafsir || preciseTafsir?.assameseExplanation}
              </p>
            </div>
          )}

          {useUrdu && (regionalTafsir || preciseTafsir?.urduExplanation) && (
            <div className="p-3.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/10 dark:border-white/15 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block">
                Tafsir Ibn Kathir (Urdu Roman Transliteration):
              </span>
              <p className="font-book-serif text-sm text-black dark:text-white font-medium leading-relaxed whitespace-pre-line select-text">
                <HighlightedText text={transliterateUrduToRoman(regionalTafsir || preciseTafsir?.urduExplanation || '')} />
              </p>
            </div>
          )}
        </section>

        {/* Bottom Prev / Next Chronological Navigation */}
        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={!prevNode}
            onClick={() => prevNode && onSelectNode(prevNode)}
            className="flex-1 min-h-[46px] px-3 rounded-xl border border-black/20 dark:border-white/20 bg-white dark:bg-black text-black dark:text-white text-xs font-bold flex items-center justify-center gap-1 disabled:opacity-35 active:scale-95 transition-transform"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Earlier Verse</span>
          </button>

          <button
            type="button"
            disabled={!nextNode}
            onClick={() => nextNode && onSelectNode(nextNode)}
            className="flex-1 min-h-[46px] px-3 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center justify-center gap-1 disabled:opacity-35 active:scale-95 transition-transform"
          >
            <span>Next Revealed</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
