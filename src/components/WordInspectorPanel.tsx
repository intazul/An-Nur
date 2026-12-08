import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, BookOpen, GitBranch, Speech, X, Loader2 } from 'lucide-react';
import {
  analyzeAyahWords,
  AnalyzedQuranWord,
  ApiWordToken,
} from '../utils/wordAnalysis';
import { getCachedSurahWordsSync, getSurahWordsOffline } from '../utils/offlineWordStore';
import { wordAudioPlayer } from '../utils/wordAudioPlayer';

interface WordInspectorPanelProps {
  surahNumber: number;
  ayahNumber: number;
  textArabic: string;
  initialWordIndex?: number | null;
  compact?: boolean;
  onClose?: () => void;
}

export const WordInspectorPanel: React.FC<WordInspectorPanelProps> = ({
  surahNumber,
  ayahNumber,
  textArabic,
  initialWordIndex = 0,
  compact = false,
  onClose,
}) => {
  const [apiWords, setApiWords] = useState<ApiWordToken[] | null>(() => {
    const cached = getCachedSurahWordsSync(surahNumber);
    return cached?.[ayahNumber] || null;
  });
  const [isLoadingApiWords, setIsLoadingApiWords] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(initialWordIndex ?? 0);
  const [playingKey, setPlayingKey] = useState<string | null>(() => wordAudioPlayer.getCurrentKey());

  useEffect(() => {
    return wordAudioPlayer.subscribe(setPlayingKey);
  }, []);

  useEffect(() => {
    if (typeof initialWordIndex === 'number' && initialWordIndex >= 0) {
      setSelectedIndex(initialWordIndex);
    } else {
      setSelectedIndex(0);
    }
  }, [surahNumber, ayahNumber, initialWordIndex]);

  useEffect(() => {
    const cached = getCachedSurahWordsSync(surahNumber);
    if (cached?.[ayahNumber]) {
      setApiWords(cached[ayahNumber]);
      setIsLoadingApiWords(false);
      return;
    }

    let cancelled = false;
    setIsLoadingApiWords(true);
    getSurahWordsOffline(surahNumber)
      .then((map) => {
        if (cancelled) return;
        setApiWords(map?.[ayahNumber] || null);
        setIsLoadingApiWords(false);
      })
      .catch(() => {
        if (!cancelled) setIsLoadingApiWords(false);
      });

    return () => {
      cancelled = true;
    };
  }, [surahNumber, ayahNumber]);

  const words: AnalyzedQuranWord[] = useMemo(
    () => analyzeAyahWords(textArabic, apiWords),
    [textArabic, apiWords]
  );

  const safeIndex = Math.max(0, Math.min(words.length - 1, selectedIndex));
  const activeWord = words[safeIndex] || null;

  const handlePronounce = (word: AnalyzedQuranWord, slowMode: boolean) => {
    const key = `${surahNumber}:${ayahNumber}:${word.position}:${slowMode ? 'slow' : 'norm'}`;
    wordAudioPlayer.playWord({
      key,
      arabic: word.arabic,
      phoneticFallback: word.syllables || word.transliteration,
      audioUrl: word.audioUrl,
      slowMode,
    });
  };

  if (words.length === 0) return null;

  return (
    <div className="space-y-3">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10 dark:border-white/15">
        <div className="flex items-center gap-2 min-w-0">
          <GitBranch className="w-4 h-4 text-black dark:text-white stroke-[2.4] shrink-0" />
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-black dark:text-white font-cinzel tracking-tight leading-tight">
              Word-by-Word · Root &amp; Pronunciation
            </h4>
            <p className="text-[10.5px] font-medium text-neutral-600 dark:text-neutral-400 truncate">
              Tap any Arabic word to inspect root, deep meaning &amp; sound
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isLoadingApiWords && (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-neutral-500" />
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white border border-black/15 dark:border-white/15 active:scale-95 transition-transform"
              aria-label="Close word explorer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive RTL Word Chips Strip */}
      <div
        className="flex flex-wrap gap-2.5 justify-start py-1"
        dir="rtl"
        role="listbox"
        aria-label="Words in this Ayah"
      >
        {words.map((w, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={`${w.position}-${w.bare}`}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                handlePronounce(w, false);
              }}
              className={`min-h-[56px] min-w-[76px] max-w-[185px] px-3.5 py-2.5 rounded-2xl border text-center transition-all active:scale-95 flex flex-col items-center justify-between gap-2 ${
                isSelected
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-sm'
                  : 'bg-neutral-100/90 dark:bg-neutral-900 text-black dark:text-white border-black/15 dark:border-white/15 hover:border-black dark:hover:border-white'
              }`}
              title={`${w.transliteration} — ${w.literalMeaning}`}
            >
              <span className="font-quran text-xl sm:text-2xl leading-[2.05] [letter-spacing:0] font-bold pt-0.5 block">
                {w.arabic}
              </span>
              <span
                dir="ltr"
                className={`w-full pt-1.5 border-t text-[11px] sm:text-xs font-medium leading-snug whitespace-normal break-words ${
                  isSelected
                    ? 'border-white/20 dark:border-black/20 text-neutral-100 dark:text-neutral-900'
                    : 'border-black/10 dark:border-white/10 text-neutral-700 dark:text-neutral-300'
                }`}
              >
                {w.hasExactTranslation ? w.literalMeaning : w.syllables}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detailed Breakdown for Selected Word */}
      {activeWord && (
        <div
          className={`rounded-2xl bg-neutral-50 dark:bg-neutral-900/80 border border-black/15 dark:border-white/15 ${
            compact ? 'p-3.5 space-y-3' : 'p-4 space-y-3.5'
          }`}
          dir="ltr"
        >
          {/* Word + Audio Controls + Syllables */}
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-black/10 dark:border-white/15">
            <div className="min-w-0 space-y-1.5">
              <div className="flex items-center gap-3 flex-wrap">
                <span
                  className="font-quran text-3xl text-black dark:text-white font-bold leading-[1.9] [letter-spacing:0] py-0.5"
                  dir="rtl"
                >
                  {activeWord.arabic}
                </span>
                <span className="text-sm sm:text-base font-bold text-black dark:text-white font-book-serif">
                  {activeWord.transliteration}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300 flex-wrap">
                <span className="font-mono font-semibold text-black dark:text-white">
                  {activeWord.syllables}
                </span>
                <span className="text-neutral-400">·</span>
                <span className="text-[11px] font-medium text-neutral-600 dark:text-neutral-400">
                  Word {activeWord.position} of {words.length}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handlePronounce(activeWord, false)}
                className={`min-h-[44px] px-3 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95 ${
                  playingKey === `${surahNumber}:${ayahNumber}:${activeWord.position}:norm`
                    ? 'bg-neutral-800 text-white dark:bg-neutral-200 dark:text-black ring-2 ring-black/30 dark:ring-white/30'
                    : 'bg-black text-white dark:bg-white dark:text-black'
                }`}
                title="Pronounce word"
              >
                <Volume2 className="w-4 h-4" />
                <span>Say</span>
              </button>

              <button
                type="button"
                onClick={() => handlePronounce(activeWord, true)}
                className={`min-h-[44px] px-2.5 rounded-xl font-bold text-[11px] border transition-all active:scale-95 ${
                  playingKey === `${surahNumber}:${ayahNumber}:${activeWord.position}:slow`
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                    : 'bg-white dark:bg-black text-black dark:text-white border-black/20 dark:border-white/20'
                }`}
                title="Pronounce slowly for learning"
              >
                0.7× Slow
              </button>
            </div>
          </div>

          {/* 1. Deep Meaning & Grammar Role */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                <span>Deep Word Meaning</span>
              </span>
              <span className="text-[10.5px] font-medium text-neutral-600 dark:text-neutral-400">
                {activeWord.grammarRole}
              </span>
            </div>

            <p className="text-sm font-bold text-black dark:text-white leading-snug">
              "{activeWord.literalMeaning}"
            </p>
            <p className="text-xs sm:text-[13px] text-neutral-800 dark:text-neutral-200 leading-relaxed select-text">
              {activeWord.deepMeaning}
            </p>
          </div>

          {/* 2. Root Origin (Jidr) */}
          {(activeWord.rootEntry || activeWord.inferredRootSpaced) && (
            <div className="pt-2.5 border-t border-black/10 dark:border-white/15 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  <span>Arabic Root Origin (Jidr)</span>
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-quran text-base font-bold text-black dark:text-white" dir="rtl">
                    {activeWord.rootEntry?.rootSpaced || activeWord.inferredRootSpaced}
                  </span>
                  {(activeWord.rootEntry?.transliteration || activeWord.inferredRootTranslit) && (
                    <>
                      <span className="text-neutral-400">·</span>
                      <span className="font-mono text-[11px] font-bold text-neutral-700 dark:text-neutral-300">
                        {activeWord.rootEntry?.transliteration || activeWord.inferredRootTranslit}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {activeWord.rootEntry ? (
                <>
                  <p className="text-xs font-semibold text-black dark:text-white leading-snug">
                    Core Concept: {activeWord.rootEntry.coreConcept}
                  </p>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {activeWord.rootEntry.deepMeaning}
                  </p>

                  {activeWord.rootEntry.derivatives.length > 0 && (
                    <div className="pt-1 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                        Qur’anic Words Sharing This Root:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {activeWord.rootEntry.derivatives.slice(0, 4).map((deriv, dIdx) => (
                          <div
                            key={dIdx}
                            className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-black border border-black/10 dark:border-white/15 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-black dark:text-white block truncate text-[11px]">
                                {deriv.transliteration}
                              </span>
                              <span className="text-[10.5px] text-neutral-600 dark:text-neutral-400 block truncate">
                                {deriv.meaning}
                              </span>
                            </div>
                            <span className="font-quran text-base font-bold text-black dark:text-white shrink-0" dir="rtl">
                              {deriv.arabic}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  Root skeleton extracted morphologically
                  {activeWord.morphologyNotes.length > 0
                    ? ` (${activeWord.morphologyNotes.join(' · ')})`
                    : ''}.
                </p>
              )}
            </div>
          )}

          {/* 3. How to Pronounce (Articulation & Tajweed Tips) */}
          {(activeWord.pronunciationNote || activeWord.pronunciationTips.length > 0) && (
            <div className="pt-2.5 border-t border-black/10 dark:border-white/15 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                <Speech className="w-3 h-3" />
                <span>How to Pronounce This Word</span>
              </span>

              {activeWord.pronunciationNote && (
                <p className="text-xs font-medium text-neutral-900 dark:text-neutral-100 leading-relaxed">
                  {activeWord.pronunciationNote}
                </p>
              )}

              {activeWord.pronunciationTips.length > 0 && (
                <div className="space-y-1.5">
                  {activeWord.pronunciationTips.map((tip, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-2 rounded-xl bg-white dark:bg-black border border-black/10 dark:border-white/15 text-xs space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2 font-bold text-black dark:text-white">
                        <span className="text-[11px]">{tip.rule}</span>
                        <span className="font-quran text-sm">{tip.letter}</span>
                      </div>
                      <p className="text-[11px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {tip.howTo}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
