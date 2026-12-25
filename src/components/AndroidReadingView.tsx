import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  Search,
  Settings,
  ChevronLeft,
  ChevronRight,
  Download,
  Check,
  Play,
  Pause,
  Bookmark,
  BookOpen,
  Loader2,
  Volume2,
  Star,
  Quote,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  History,
  ScrollText,
  X,
  Repeat,
} from 'lucide-react';
import type { PostcardSeed, TadabburSeed } from './QuranMasterySuiteView';
import { ALL_SURAHS } from '../data/surahList';
import { Ayah, LastReadPosition, SurahDetail, UserProfileData, WaqfSignInfo } from '../types/quran';
import { getRelatedHadith } from '../utils/hadithDatabase';
import {
  getSurahOccasions,
  getSurahRevelationHistory,
  getVerseRevelationContext,
} from '../data/quranRevelationHistory';
import { getVerseWaqfSigns } from '../data/tajweedSigns';
import {
  getThematicSlidePages,
  ThematicSlidePage,
  getThematicParagraphs,
  ThematicParagraph,
} from '../utils/thematicQuran';
import { TajweedSignHelpDialog } from './TajweedSignHelpDialog';
import { getPreciseVerseTafsir } from '../utils/verseTafsir';
import { getCachedVerseTafsirSync, preloadSurahTafsirs } from '../utils/offlineTafsirStore';
import { transliterateUrduToRoman } from '../utils/urduTransliteration';
import {
  HighlightedText,
  getArabicWordTone,
  ARABIC_TONE_CLASS_MAP,
} from './HighlightedText';
import { markAyahsReadToday } from '../utils/offlineStorage';
import { WordInspectorPanel } from './WordInspectorPanel';
import { tokenizeAyahWords } from '../utils/wordAnalysis';
import { getCachedSurahWordsSync, getSurahWordsOffline } from '../utils/offlineWordStore';
import { wordAudioPlayer } from '../utils/wordAudioPlayer';
import { buildDeepNoteTafsir } from '../utils/deepTafsirStudy';

interface AndroidReadingViewProps {
  currentSurah: SurahDetail | null;
  isLoading: boolean;
  onBackToDashboard: () => void;
  onSelectSurah: (surahNum: number) => void;
  profile: UserProfileData;
  onUpdateProfile: (updates: Partial<UserProfileData>) => void;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  onOpenTafsir: (ayah: Ayah) => void;
  onAddBookmark: (ayahNumber: number, timestampSeconds: number) => void;
  onDownloadSurah: (surahNum: number) => Promise<void>;
  isDownloaded: boolean;
  onVerseRead: (count?: number) => void;
  onPlayAyahInReciter: (ayahNumber: number) => void;
  activePlayingAyah: number | null;
  isPlayingAudio: boolean;
  onToggleAudioPlayPause: () => void;
  onToggleFavoriteSurah: (surahNum: number) => void;
  isFavoriteSurah: boolean;
  isFavoriteReading?: boolean;
  onUpdateLastRead: (position: LastReadPosition) => void;
  initialTargetAyah?: number;
  initialFullScreen?: boolean;
  initialHifzMask?: boolean;
  onSaveTadabburNote?: (seed: TadabburSeed) => void;
  onMakeVersePostcard?: (seed: PostcardSeed) => void;
  onPracticeVerseTajweed?: () => void;
  onOpenMemorization?: (surahNumber: number, ayahNumber: number) => void;
}

export const AndroidReadingView: React.FC<AndroidReadingViewProps> = ({
  currentSurah,
  isLoading,
  onBackToDashboard,
  onSelectSurah,
  profile,
  onUpdateProfile,
  onOpenSettings,
  onOpenSearch,
  onOpenTafsir,
  onAddBookmark,
  onDownloadSurah,
  isDownloaded,
  onVerseRead,
  onPlayAyahInReciter,
  activePlayingAyah,
  isPlayingAudio,
  onToggleAudioPlayPause,
  onToggleFavoriteSurah,
  isFavoriteSurah,
  isFavoriteReading = false,
  onUpdateLastRead,
  initialTargetAyah,
  initialFullScreen = true,
  initialHifzMask = false,
  onSaveTadabburNote,
  onMakeVersePostcard,
  onPracticeVerseTajweed,
  onOpenMemorization,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [expandedHadithAyah, setExpandedHadithAyah] = useState<number | null>(null);
  const [expandedHistoryAyah, setExpandedHistoryAyah] = useState<number | null>(null);
  const [isSurahHistoryOpen, setIsSurahHistoryOpen] = useState<boolean>(false);
  const [selectedWaqfSign, setSelectedWaqfSign] = useState<WaqfSignInfo | null>(null);
  const [selectedParagraphAyah, setSelectedParagraphAyah] = useState<number | null>(null);
  const [isHifzMaskEnabled, setIsHifzMaskEnabled] = useState<boolean>(initialHifzMask);
  const [revealedAyahs, setRevealedAyahs] = useState<Record<number, boolean>>({});
  const [, setTafsirCacheRevision] = useState<number>(0);
  const [wordInspectorSheet, setWordInspectorSheet] = useState<{
    ayah: Ayah;
    wordIndex: number;
  } | null>(null);
  const [pronouncingWord, setPronouncingWord] = useState<{
    ayah: Ayah;
    wordIndex: number;
    arabic: string;
    transliteration?: string;
    translation?: string;
    audioUrl?: string;
    slowMode: boolean;
    audioKey: string;
  } | null>(null);
  const [activeWordAudioKey, setActiveWordAudioKey] = useState<string | null>(null);
  const [holdingWordKey, setHoldingWordKey] = useState<string | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const didLongPressRef = useRef<boolean>(false);
  const pressOriginRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return wordAudioPlayer.subscribe((key) => {
      setActiveWordAudioKey(key);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
    };
  }, []);

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    pressOriginRef.current = null;
    setHoldingWordKey(null);
  };

  const triggerWordPronunciation = (
    ayah: Ayah,
    wordIndex: number,
    wordArabic: string,
    slowMode = false
  ) => {
    if (!currentSurah) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(18);
      } catch {
        // ignore unsupported vibration errors
      }
    }

    const sNum = currentSurah.number;
    const aNum = ayah.numberInSurah;
    const cachedWords = getCachedSurahWordsSync(sNum);
    const token = cachedWords?.[aNum]?.[wordIndex];
    const audioKey = `lp-${sNum}-${aNum}-${wordIndex}`;

    const initialInfo = {
      ayah,
      wordIndex,
      arabic: token?.textArabic || wordArabic,
      transliteration: token?.transliteration,
      translation: token?.translation,
      audioUrl: token?.audioUrl,
      slowMode,
      audioKey,
    };
    setPronouncingWord(initialInfo);

    void wordAudioPlayer.playWord({
      key: audioKey,
      arabic: initialInfo.arabic,
      phoneticFallback: initialInfo.transliteration || initialInfo.arabic,
      audioUrl: initialInfo.audioUrl,
      slowMode,
    });

    if (!token) {
      getSurahWordsOffline(sNum)
        .then((surahMap) => {
          const fresh = surahMap?.[aNum]?.[wordIndex];
          if (!fresh) return;
          setPronouncingWord((prev) =>
            prev && prev.audioKey === audioKey
              ? {
                  ...prev,
                  arabic: fresh.textArabic || prev.arabic,
                  transliteration: fresh.transliteration,
                  translation: fresh.translation,
                  audioUrl: fresh.audioUrl,
                }
              : prev
          );
          if (fresh.audioUrl && wordAudioPlayer.getCurrentKey() === audioKey) {
            void wordAudioPlayer.playWord({
              key: audioKey,
              arabic: fresh.textArabic || wordArabic,
              phoneticFallback: fresh.transliteration || fresh.textArabic || wordArabic,
              audioUrl: fresh.audioUrl,
              slowMode,
            });
          }
        })
        .catch(() => {});
    }
  };

  const makeLongPressWordHandlers = (
    ayah: Ayah,
    wordIndex: number,
    wordArabic: string,
    isMasked: boolean
  ) => {
    if (isMasked) return {};
    return {
      onPointerDown: (e: React.PointerEvent) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        didLongPressRef.current = false;
        pressOriginRef.current = { x: e.clientX, y: e.clientY };
        clearLongPressTimer();
        const holdKey = currentSurah ? `lp-${currentSurah.number}-${ayah.numberInSurah}-${wordIndex}` : null;
        if (holdKey) setHoldingWordKey(holdKey);
        longPressTimerRef.current = window.setTimeout(() => {
          didLongPressRef.current = true;
          longPressTimerRef.current = null;
          setHoldingWordKey(null);
          triggerWordPronunciation(ayah, wordIndex, wordArabic, false);
        }, 420);
      },
      onPointerMove: (e: React.PointerEvent) => {
        if (!pressOriginRef.current) return;
        const dx = Math.abs(e.clientX - pressOriginRef.current.x);
        const dy = Math.abs(e.clientY - pressOriginRef.current.y);
        if (dx > 10 || dy > 10) {
          clearLongPressTimer();
        }
      },
      onPointerUp: () => {
        clearLongPressTimer();
      },
      onPointerLeave: () => {
        clearLongPressTimer();
      },
      onPointerCancel: () => {
        clearLongPressTimer();
      },
      onContextMenu: (e: React.MouseEvent) => {
        e.preventDefault();
      },
    };
  };

  // Sync mask toggle reset when initialHifzMask changes explicitly
  useEffect(() => {
    setIsHifzMaskEnabled(initialHifzMask);
    setRevealedAyahs({});
    setWordInspectorSheet(null);
    setPronouncingWord(null);
  }, [initialHifzMask, currentSurah?.number]);

  // Preload complete offline Tafsir & word-by-word data for current Surah whenever opened
  useEffect(() => {
    if (!currentSurah?.number) return;
    preloadSurahTafsirs(currentSurah.number, {
      includeAssamese: Boolean(profile.showAssamese && !profile.showUrdu),
      includeUrdu: Boolean(profile.showUrdu && !profile.showAssamese),
    })
      .then(() => setTafsirCacheRevision((n) => n + 1))
      .catch(() => {});
    getSurahWordsOffline(currentSurah.number).catch(() => {});
  }, [currentSurah?.number, profile.showAssamese, profile.showUrdu]);

  const toggleHifzMask = () => {
    setIsHifzMaskEnabled((prev) => !prev);
    setRevealedAyahs({});
  };

  const revealAyahForHifz = (ayahNum: number) => {
    setRevealedAyahs((prev) => ({ ...prev, [ayahNum]: !prev[ayahNum] }));
  };

  // 1. Thematic Paragraph Study Mode (Topic Names, Reflective Questions & Small Noticeable Letters)
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState<number>(0);
  const [paragraphAnimation, setParagraphAnimation] = useState<'next' | 'prev' | 'none'>('none');

  // 2. Pure Arabic Mushaf Mode
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(0);
  const [flipAnimation, setFlipAnimation] = useState<'next' | 'prev' | 'none'>('none');

  // 3. Verse-by-Verse Slide Cards Mode
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [cardAnimation, setCardAnimation] = useState<'next' | 'prev' | 'none'>('none');

  // Full Screen Mode is active by default when opening from Surah list
  const [isFullScreenMode, setIsFullScreenMode] = useState<boolean>(initialFullScreen);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const surahNum = currentSurah?.number || 1;
  const prevSurahNum = surahNum > 1 ? surahNum - 1 : 114;
  const nextSurahNum = surahNum < 114 ? surahNum + 1 : 1;

  const currentLayout = profile.readingLayout || 'thematic';
  const isThematicMode = currentLayout === 'thematic';
  const isParagraphMode = currentLayout === 'paragraph';
  const isCardsMode = currentLayout === 'cards';
  const mushafFontSize = Math.max(22, profile.mushafFontSize || 22);

  // Compute Thematic Paragraphs for the current Surah
  // Compute Thematic Slide Pages (continuously filled with ayahs of the same Surah without blank space)
  const thematicSlidePages: ThematicSlidePage[] = useMemo(() => {
    if (!currentSurah) return [];
    return getThematicSlidePages(currentSurah);
  }, [currentSurah]);

  const thematicParagraphs: ThematicParagraph[] = useMemo(() => {
    if (!currentSurah) return [];
    return getThematicParagraphs(currentSurah);
  }, [currentSurah]);

  // Chunk Surah Ayahs into discrete pages for Horizontal Page Mushaf mode
  // Target ~320 chars per page ensures no page overflows the screen vertically
  const mushafPages = useMemo(() => {
    if (!currentSurah || currentSurah.ayahs.length === 0) return [];

    if (currentSurah.ayahs.length <= 7) {
      return [currentSurah.ayahs];
    }

    const pages: Ayah[][] = [];
    let currentPage: Ayah[] = [];
    let charCount = 0;
    const TARGET_CHARS = 320;

    for (const ayah of currentSurah.ayahs) {
      const len = ayah.textArabic.length;
      if (currentPage.length > 0 && charCount + len > TARGET_CHARS) {
        pages.push(currentPage);
        currentPage = [ayah];
        charCount = len;
      } else {
        currentPage.push(ayah);
        charCount += len;
      }
    }

    if (currentPage.length > 0) {
      pages.push(currentPage);
    }

    return pages;
  }, [currentSurah]);

  // Synchronize target verse on load or Surah selection
  useEffect(() => {
    if (!currentSurah || currentSurah.ayahs.length === 0) return;
    const target = initialTargetAyah || profile.lastRead?.ayahNumber || 1;

    // Set Thematic Slide Page index
    if (thematicSlidePages.length > 0) {
      const pIdx = thematicSlidePages.findIndex(
        (p) => target >= p.fromAyah && target <= p.toAyah
      );
      setCurrentParagraphIndex(pIdx !== -1 ? pIdx : 0);
    }

    // Set Mushaf page index
    if (mushafPages.length > 0) {
      const pageIdx = mushafPages.findIndex((page) =>
        page.some((a) => a.numberInSurah === target)
      );
      setCurrentPageIndex(pageIdx !== -1 ? pageIdx : 0);
    }

    // Set Card verse index (0-indexed)
    const cardIdx = Math.max(0, Math.min(currentSurah.ayahs.length - 1, target - 1));
    setCurrentCardIndex(cardIdx);
  }, [currentSurah?.number, initialTargetAyah, thematicParagraphs, mushafPages]);

  // Synchronize audio recitation playback with slide position
  useEffect(() => {
    if (!activePlayingAyah || !currentSurah) return;

    if (isThematicMode && thematicSlidePages.length > 0) {
      const pIdx = thematicSlidePages.findIndex(
        (p) => activePlayingAyah >= p.fromAyah && activePlayingAyah <= p.toAyah
      );
      if (pIdx !== -1 && pIdx !== currentParagraphIndex) {
        setParagraphAnimation(pIdx > currentParagraphIndex ? 'next' : 'prev');
        setCurrentParagraphIndex(pIdx);
      }
    } else if (isParagraphMode && mushafPages.length > 0) {
      const pageIdx = mushafPages.findIndex((page) =>
        page.some((a) => a.numberInSurah === activePlayingAyah)
      );
      if (pageIdx !== -1 && pageIdx !== currentPageIndex) {
        setFlipAnimation(pageIdx > currentPageIndex ? 'next' : 'prev');
        setCurrentPageIndex(pageIdx);
      }
    } else if (isCardsMode) {
      const cardIdx = activePlayingAyah - 1;
      if (cardIdx >= 0 && cardIdx < currentSurah.ayahs.length && cardIdx !== currentCardIndex) {
        setCardAnimation(cardIdx > currentCardIndex ? 'next' : 'prev');
        setCurrentCardIndex(cardIdx);
      }
    }
  }, [activePlayingAyah, isThematicMode, isParagraphMode, isCardsMode, thematicParagraphs, mushafPages, currentSurah]);

  const handleAyahVisible = (ayahNum: number) => {
    if (!currentSurah) return;
    if (isFavoriteReading) {
      // Reading a favorite surah must NOT interfere with the main continue reading position
      return;
    }
    onUpdateLastRead({
      surahNumber: currentSurah.number,
      ayahNumber: ayahNum,
      surahName: currentSurah.nameEnglish,
      updatedAt: new Date().toISOString(),
    });
  };

  // Thematic Study Slide Page Navigation
  const goToNextParagraph = () => {
    if (!currentSurah) return;
    if (currentParagraphIndex < thematicSlidePages.length - 1) {
      setParagraphAnimation('next');
      const nextIdx = currentParagraphIndex + 1;
      setCurrentParagraphIndex(nextIdx);
      const firstAyah = thematicSlidePages[nextIdx]?.allAyahs[0];
      if (firstAyah) handleAyahVisible(firstAyah.numberInSurah);
    } else {
      onSelectSurah(nextSurahNum);
    }
  };

  const goToPrevParagraph = () => {
    if (!currentSurah) return;
    if (currentParagraphIndex > 0) {
      setParagraphAnimation('prev');
      const prevIdx = currentParagraphIndex - 1;
      setCurrentParagraphIndex(prevIdx);
      const firstAyah = thematicSlidePages[prevIdx]?.allAyahs[0];
      if (firstAyah) handleAyahVisible(firstAyah.numberInSurah);
    } else {
      onSelectSurah(prevSurahNum);
    }
  };

  // Mushaf Page Navigation
  const goToNextPage = () => {
    if (currentPageIndex < mushafPages.length - 1) {
      setFlipAnimation('next');
      const nextIdx = currentPageIndex + 1;
      setCurrentPageIndex(nextIdx);
      const firstAyahOnNextPage = mushafPages[nextIdx]?.[0];
      if (firstAyahOnNextPage) {
        handleAyahVisible(firstAyahOnNextPage.numberInSurah);
      }
    } else {
      onSelectSurah(nextSurahNum);
    }
  };

  const goToPrevPage = () => {
    if (currentPageIndex > 0) {
      setFlipAnimation('prev');
      const prevIdx = currentPageIndex - 1;
      setCurrentPageIndex(prevIdx);
      const firstAyahOnPrevPage = mushafPages[prevIdx]?.[0];
      if (firstAyahOnPrevPage) {
        handleAyahVisible(firstAyahOnPrevPage.numberInSurah);
      }
    } else {
      onSelectSurah(prevSurahNum);
    }
  };

  // Cards Navigation
  const goToNextCard = () => {
    if (!currentSurah) return;
    if (currentCardIndex < currentSurah.ayahs.length - 1) {
      setCardAnimation('next');
      const nextIdx = currentCardIndex + 1;
      setCurrentCardIndex(nextIdx);
      handleAyahVisible(currentSurah.ayahs[nextIdx].numberInSurah);
    } else {
      onSelectSurah(nextSurahNum);
    }
  };

  const goToPrevCard = () => {
    if (!currentSurah) return;
    if (currentCardIndex > 0) {
      setCardAnimation('prev');
      const prevIdx = currentCardIndex - 1;
      setCurrentCardIndex(prevIdx);
      handleAyahVisible(currentSurah.ayahs[prevIdx].numberInSurah);
    } else {
      onSelectSurah(prevSurahNum);
    }
  };

  // Touch Swipe Handlers for Horizontal Sliding
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchEndX - touchStartXRef.current;
    const deltaY = touchEndY - touchStartYRef.current;

    // Only register horizontal swipes, lock out vertical gestures completely
    if (Math.abs(deltaX) > 30 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
      if (isThematicMode) {
        if (deltaX < 0) goToNextParagraph();
        else goToPrevParagraph();
      } else if (isParagraphMode) {
        if (deltaX < 0) goToNextPage();
        else goToPrevPage();
      } else {
        if (deltaX < 0) goToNextCard();
        else goToPrevCard();
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const handleDownload = async () => {
    if (!currentSurah) return;
    setIsDownloading(true);
    try {
      await onDownloadSurah(currentSurah.number);
    } finally {
      setIsDownloading(false);
    }
  };

  const getGlowClass = () => {
    if (profile.arabicGlowMode === 'off') return 'arabic-glow-none';
    if (profile.arabicGlowMode === 'emerald') return 'arabic-glow-emerald';
    if (profile.arabicGlowMode === 'lunar') return 'arabic-glow-lunar';
    return profile.glowIntensity === 'intense' ? 'arabic-glow-gold-intense' : 'arabic-glow-gold';
  };

  const currentPageAyahs = mushafPages[currentPageIndex] || [];
  const currentJuz = currentPageAyahs[0]?.juz || currentSurah?.ayahs[0]?.juz || 1;

  // Active item references
  const currentThematicPage: ThematicSlidePage | undefined = thematicSlidePages[currentParagraphIndex] || thematicSlidePages[0];
  const currentParagraph: ThematicParagraph | undefined = currentThematicPage?.paragraphs[0];
  const activeVerseAyah: Ayah | undefined = currentSurah?.ayahs[currentCardIndex];
  const activeHadith = (currentSurah && activeVerseAyah)
    ? (activeVerseAyah.relatedHadith || getRelatedHadith(currentSurah.number, activeVerseAyah.numberInSurah))
    : null;
  const surahHistory = useMemo(
    () => (currentSurah ? getSurahRevelationHistory(currentSurah.number) : null),
    [currentSurah?.number]
  );
  const surahOccasions = useMemo(
    () => (currentSurah ? getSurahOccasions(currentSurah.number) : []),
    [currentSurah?.number]
  );
  const activeVerseHistory = useMemo(() => {
    if (!currentSurah || !activeVerseAyah) return null;
    return getVerseRevelationContext(currentSurah.number, activeVerseAyah.numberInSurah);
  }, [currentSurah?.number, activeVerseAyah?.numberInSurah]);
  const thematicPageOccasion = useMemo(() => {
    if (!currentSurah || !currentThematicPage) return null;
    return (
      surahOccasions.find(
        (occ) =>
          occ.fromAyah <= currentThematicPage.toAyah &&
          occ.toAyah >= currentThematicPage.fromAyah
      ) || null
    );
  }, [currentSurah?.number, currentThematicPage, surahOccasions]);

  const jumpToAyahInCurrentSurah = (targetAyahNum: number) => {
    if (!currentSurah) return;
    if (isThematicMode && thematicSlidePages.length > 0) {
      const pIdx = thematicSlidePages.findIndex(
        (p) => targetAyahNum >= p.fromAyah && targetAyahNum <= p.toAyah
      );
      if (pIdx !== -1) setCurrentParagraphIndex(pIdx);
    } else if (isParagraphMode && mushafPages.length > 0) {
      const pageIdx = mushafPages.findIndex((page) =>
        page.some((a) => a.numberInSurah === targetAyahNum)
      );
      if (pageIdx !== -1) setCurrentPageIndex(pageIdx);
    } else if (isCardsMode) {
      const cIdx = Math.max(0, Math.min(currentSurah.ayahs.length - 1, targetAyahNum - 1));
      setCurrentCardIndex(cIdx);
      setExpandedHistoryAyah(targetAyahNum);
    }
    handleAyahVisible(targetAyahNum);
    setIsSurahHistoryOpen(false);
  };

  // Credit every unique Ayah viewed/read today in Thematic, Mushaf, or Cards mode toward the main Iman level
  useEffect(() => {
    if (isLoading || !currentSurah) return;
    let visibleAyahNums: number[] = [];
    if (isThematicMode && currentThematicPage) {
      visibleAyahNums = currentThematicPage.allAyahs.map((a) => a.numberInSurah);
    } else if (isParagraphMode && currentPageAyahs.length > 0) {
      visibleAyahNums = currentPageAyahs.map((a) => a.numberInSurah);
    } else if (isCardsMode && activeVerseAyah) {
      visibleAyahNums = [activeVerseAyah.numberInSurah];
    }

    if (visibleAyahNums.length > 0) {
      const newlyRead = markAyahsReadToday(currentSurah.number, visibleAyahNums);
      if (newlyRead > 0) {
        onVerseRead(newlyRead);
      }
    }
  }, [
    isLoading,
    currentSurah?.number,
    isThematicMode,
    isParagraphMode,
    isCardsMode,
    currentParagraphIndex,
    currentPageIndex,
    currentCardIndex,
  ]);

  const readingProgressPct = (() => {
    if (!currentSurah) return 0;
    if (isThematicMode) {
      return thematicSlidePages.length > 0
        ? Math.min(100, Math.round(((currentParagraphIndex + 1) / thematicSlidePages.length) * 100))
        : 0;
    }
    if (isParagraphMode) {
      return mushafPages.length > 0
        ? Math.min(100, Math.round(((currentPageIndex + 1) / mushafPages.length) * 100))
        : 0;
    }
    return currentSurah.numberOfAyahs > 0
      ? Math.min(100, Math.round(((currentCardIndex + 1) / currentSurah.numberOfAyahs) * 100))
      : 0;
  })();

  return (
    <div
      className="flex-1 flex flex-col max-w-lg md:max-w-2xl lg:max-w-3xl w-full mx-auto paper-canvas h-full max-h-screen overflow-hidden select-none pb-1 transition-colors duration-200"
      style={{ touchAction: 'pan-x', overscrollBehavior: 'none' }}
    >
      {/* Razor-thin Top Reading Progress Bar */}
      {currentSurah && (
        <div className="shrink-0 h-[2px] w-full bg-[var(--paper-border)] overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-[var(--gold-fard)] transition-all duration-300 ease-out"
            style={{ width: `${readingProgressPct}%` }}
          />
        </div>
      )}

      {/* 1. Android App Bar (Clean & Uncluttered: Segmented Control moved to Settings as requested) */}
      {!isFullScreenMode ? (
        <header className="shrink-0 paper-surface border-b border-[var(--paper-border)] px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={onBackToDashboard}
              className="p-1.5 -ml-1 text-black dark:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              title="Back"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-bold text-black dark:text-white font-cinzel truncate">
                  {currentSurah ? `Surah ${currentSurah.nameEnglish}` : 'Holy Quran'}
                </h2>
                {currentSurah && (
                  <button
                    onClick={() => onToggleFavoriteSurah(currentSurah.number)}
                    className="p-0.5 text-black dark:text-white hover:scale-110 transition-transform"
                    title={isFavoriteSurah ? 'Remove from favorites' : 'Add to favorite Surahs'}
                  >
                    <Star className={`w-3.5 h-3.5 ${isFavoriteSurah ? 'fill-current' : ''}`} />
                  </button>
                )}
                {isFavoriteReading && (
                  <span className="text-[9.5px] font-bold text-black dark:text-white font-mono px-1.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 shrink-0">
                    Favorite
                  </span>
                )}
              </div>
              <span className="text-[11px] font-quran text-black dark:text-white block -mt-0.5">
                {currentSurah?.nameArabic}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Revelation History & Asbab al-Nuzul Drawer Trigger */}
            {currentSurah && (
              <button
                onClick={() => setIsSurahHistoryOpen(true)}
                className="p-1.5 text-black dark:text-white rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Surah Revelation History & Asbab al-Nuzul"
                aria-label="Revelation History"
              >
                <History className="w-4 h-4" />
              </button>
            )}

            {/* Hifz Memory Mask Toggle */}
            <button
              onClick={toggleHifzMask}
              className={`p-1.5 rounded-xl transition-colors ${
                isHifzMaskEnabled
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
              title={isHifzMaskEnabled ? 'Hifz Memory Mask ON (tap verse to peek)' : 'Enable Hifz Memory Masking'}
              aria-label="Toggle Hifz Memory Mask"
            >
              {isHifzMaskEnabled ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>

            {/* Fullscreen Distraction-Free Toggle */}
            <button
              onClick={() => setIsFullScreenMode(true)}
              className="p-1.5 text-black dark:text-white rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              title="Full Screen Distraction-Free Mode"
              aria-label="Full Screen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Quick Search */}
            <button
              onClick={onOpenSearch}
              className="p-1.5 text-black dark:text-white rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              title="Search Verses & Surahs"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Settings (Where Reading Format Layout & options are placed) */}
            <button
              onClick={onOpenSettings}
              className="p-1.5 text-black dark:text-white rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              title="Settings & Reading Layouts"
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>
      ) : (
        /* Minimal Floating Header when in Fullscreen Distraction-Free Mode */
        <div className="shrink-0 px-3.5 py-1.5 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={onBackToDashboard}
              className="p-1 rounded-lg text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 shrink-0"
              title="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsSurahHistoryOpen(true)}
              className="flex items-center gap-1.5 min-w-0 text-left hover:opacity-80 transition-opacity"
              title="Tap for Surah Revelation History & Historical Context"
            >
              <span className="font-cinzel font-bold text-black dark:text-white text-xs truncate">
                Surah {currentSurah?.nameEnglish}
              </span>
              {surahHistory && (
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[9.5px] font-bold text-neutral-700 dark:text-neutral-300 shrink-0">
                  #{surahHistory.revelationOrder} · {surahHistory.phase}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
              {isThematicMode
                ? `Page ${currentParagraphIndex + 1} of ${thematicSlidePages.length}`
                : isParagraphMode
                ? `Page ${currentPageIndex + 1} of ${mushafPages.length}`
                : `Ayah ${currentCardIndex + 1} of ${currentSurah?.numberOfAyahs || 1}`}
            </span>
            {currentSurah && (
              <button
                onClick={() => setIsSurahHistoryOpen(true)}
                className="p-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white transition-colors"
                title="Revelation History & Asbab al-Nuzul"
              >
                <History className="w-3.5 h-3.5" />
              </button>
            )}
            {currentSurah && onOpenMemorization && (
              <button
                type="button"
                onClick={() => onOpenMemorization(currentSurah.number, currentCardIndex + 1)}
                className="p-1 px-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white flex items-center gap-1 text-[10px] font-medium transition-colors hover:opacity-80"
                title="Memorize this Surah block-by-block with repeat & recall test"
              >
                <Repeat className="w-3 h-3" />
                <span className="hidden sm:inline">Hifz</span>
              </button>
            )}
            <button
              onClick={toggleHifzMask}
              className={`p-1 rounded-lg transition-colors ${
                isHifzMaskEnabled
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white'
              }`}
              title={isHifzMaskEnabled ? 'Hifz Memory Mask ON' : 'Hifz Memory Mask'}
            >
              {isHifzMaskEnabled ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setIsFullScreenMode(false)}
              className="p-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white transition-colors"
              title="Exit Full Screen"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Compact Surah Switcher Strip (Hidden in Full Screen Mode to maximize space and prevent vertical scrolling) */}
      {!isFullScreenMode && (
        <div className="shrink-0 px-3.5 py-1.5 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => onSelectSurah(prevSurahNum)}
              className="p-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-black dark:text-white active:scale-95 transition-all"
              title="Previous Surah"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <select
              value={surahNum}
              onChange={(e) => onSelectSurah(Number(e.target.value))}
              className="bg-neutral-50 dark:bg-neutral-800 text-black dark:text-white font-bold py-1 px-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs max-w-[155px] truncate cursor-pointer"
            >
              {ALL_SURAHS.map((s) => (
                <option key={s.number} value={s.number}>
                  {s.number}. {s.nameEnglish} ({s.numberOfAyahs}v)
                </option>
              ))}
            </select>

            <button
              onClick={() => onSelectSurah(nextSurahNum)}
              className="p-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-black dark:text-white active:scale-95 transition-all"
              title="Next Surah"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Offline Save status */}
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[10.5px] font-bold transition-colors ${
              isDownloaded
                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                : 'bg-neutral-50 dark:bg-neutral-800 text-black dark:text-white border-neutral-200 dark:border-neutral-700'
            }`}
            title={isDownloaded ? 'Downloaded for offline reading' : 'Download this Surah offline'}
          >
            {isDownloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isDownloaded ? (
              <Check className="w-3.5 h-3.5 text-white dark:text-black" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isDownloaded ? 'Offline' : 'Save'}</span>
          </button>
        </div>
      )}

      {/* 3. Calm Skeleton Shimmer Loading State */}
      {isLoading && (
        <div className="flex-1 flex flex-col p-4 sm:p-6 space-y-5 overflow-hidden" aria-label="Loading sacred verses">
          <div className="flex items-center justify-between">
            <div className="skeleton-shimmer h-4 w-32 rounded-lg" />
            <div className="skeleton-shimmer h-4 w-16 rounded-lg" />
          </div>
          <div className="flex-1 paper-canvas py-4 space-y-6">
            <div className="mx-auto skeleton-shimmer h-7 w-48 rounded-lg" />
            <div className="space-y-3" dir="rtl">
              <div className="skeleton-shimmer h-7 w-full rounded-lg" />
              <div className="skeleton-shimmer h-7 w-[92%] rounded-lg" />
              <div className="skeleton-shimmer h-7 w-[78%] rounded-lg" />
            </div>
            <div className="h-px w-full bg-[var(--paper-border)]" />
            <div className="space-y-2.5">
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
              <div className="skeleton-shimmer h-4 w-[94%] rounded-md" />
              <div className="skeleton-shimmer h-4 w-[68%] rounded-md" />
            </div>
            <div className="pt-2 space-y-2">
              <div className="skeleton-shimmer h-20 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      )}

      {/* 4A. THEMATIC STUDY MODE (CONTINUOUS FULL-PAGE SLIDES • NO BLANK SPACE • FILLED WITH AYAHS OF SAME SURAH) */}
      {!isLoading && currentSurah && isThematicMode && currentThematicPage && (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 min-h-0 flex flex-col justify-between px-3 sm:px-5 pt-2 pb-2 overflow-hidden select-none"
        >
          {/* Physical Study Page Slide Card (Borderless Open Layout) */}
          <div
            onAnimationEnd={() => setParagraphAnimation('none')}
            className={`flex-1 min-h-0 flex flex-col justify-between py-2 paper-canvas text-left overflow-hidden ${
              paragraphAnimation === 'next'
                ? 'animate-slide-next'
                : paragraphAnimation === 'prev'
                ? 'animate-slide-prev'
                : ''
            }`}
          >
            {/* Top Bar of Slide */}
            <div className="flex items-center justify-between pb-1.5 mb-1 border-b border-neutral-200 dark:border-neutral-800 text-xs shrink-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-cinzel text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                  {currentSurah.number}. {currentSurah.nameEnglish}
                </span>
                <span className="text-neutral-400">·</span>
                <span className="font-cinzel text-[11px] text-black dark:text-white font-bold truncate">
                  {currentThematicPage.fromAyah === currentThematicPage.toAyah
                    ? `Ayah ${currentThematicPage.fromAyah}`
                    : `Ayahs ${currentThematicPage.fromAyah}–${currentThematicPage.toAyah}`}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {/* Audio recitation for this page */}
                <button
                  onClick={() => {
                    onPlayAyahInReciter(currentThematicPage.fromAyah);
                    const newlyRead = markAyahsReadToday(currentSurah.number, [currentThematicPage.fromAyah]);
                    if (newlyRead > 0) onVerseRead(newlyRead);
                  }}
                  className="p-1 rounded-lg text-black dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                  title="Play recitation for this page"
                >
                  {isPlayingAudio && activePlayingAyah && activePlayingAyah >= currentThematicPage.fromAyah && activePlayingAyah <= currentThematicPage.toAyah ? (
                    <Pause className="w-3.5 h-3.5 text-black dark:text-white" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                </button>

                {/* Historical Context / Asbab al-Nuzul button */}
                <button
                  onClick={() => setIsSurahHistoryOpen(true)}
                  className="px-2 py-0.5 rounded-lg border border-black/25 dark:border-white/25 bg-white dark:bg-black text-black dark:text-white font-bold text-[10px] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-1"
                  title="View Historical Context & Asbab al-Nuzul for this Surah/Passage"
                >
                  <History className="w-3 h-3" />
                  <span>{thematicPageOccasion ? 'Nuzul' : 'History'}</span>
                </button>

                {/* Tafsir button */}
                <button
                  onClick={() => onOpenTafsir(currentThematicPage.allAyahs[0])}
                  className="px-2 py-0.5 rounded-lg bg-black text-white dark:bg-white dark:text-black font-bold text-[10px] shadow-2xs hover:opacity-90 transition-opacity"
                  title="Open In-Depth Tafsir & Verse History"
                >
                  Tafsir
                </button>
              </div>
            </div>

            {/* Slide Body: Continuously Filled with Ayahs of the same Surah (Zero blank space) */}
            <div className="flex-1 min-h-0 flex flex-col justify-start py-1 overflow-y-auto overscroll-contain space-y-4 pr-1 scrollbar-thin">
              {/* Ornamental Surah Header & Bismillah Strip on First Page */}
              {currentParagraphIndex === 0 && currentSurah.bismillahPre && (
                <div className="islamic-lattice-subtle rounded-xl px-3 py-2 text-center shrink-0">
                  <div className="flex items-center justify-center gap-3 mb-1" aria-hidden="true">
                    <span className="h-px flex-1 max-w-[48px] bg-[var(--gold-fard)]/45" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[var(--gold-fard)]/70" />
                    <span className="h-px flex-1 max-w-[48px] bg-[var(--gold-fard)]/45" />
                  </div>
                  <p className={`font-quran text-base sm:text-lg text-[var(--paper-ink)] leading-relaxed ${getGlowClass()}`}>
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </p>
                </div>
              )}

              {/* Flow all topics and continuous ayahs on this slide without blank space */}
              {currentThematicPage.paragraphs.map((paragraph, pIdx) => (
                <div
                  key={paragraph.id}
                  className={`${pIdx > 0 ? 'pt-3.5 border-t border-neutral-200/80 dark:border-neutral-800/80' : ''} space-y-2`}
                >
                  {/* Topic Title (Centered italic serif, matching printed reference) */}
                  <div className="text-center shrink-0">
                    <h3 className="font-serif italic text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100 tracking-wide">
                      {paragraph.topicTitle}
                    </h3>
                  </div>

                  {/* Specific Reflective Question for this Section */}
                  <div className="py-1 text-center shrink-0">
                    <span className="text-[9px] font-bold text-black dark:text-white uppercase tracking-wider block mb-0.5">
                      Reflective Inquiry
                    </span>
                    <p className="font-serif italic text-[11px] sm:text-xs text-neutral-800 dark:text-neutral-200 leading-snug">
                      "{paragraph.topicQuestion}"
                    </p>
                  </div>

                  {/* Sacred Arabic Verses for this Section */}
                  <div
                    className="pt-1 text-right leading-[2.3] select-text"
                    dir="rtl"
                  >
                    {paragraph.ayahs.map((ayah) => {
                      const isPlayingThis = isPlayingAudio && activePlayingAyah === ayah.numberInSurah;
                      const waqfSigns = getVerseWaqfSigns(currentSurah.number, ayah.numberInSurah, ayah.textArabic);
                      const isMasked = isHifzMaskEnabled && !revealedAyahs[ayah.numberInSurah];

                      return (
                        <span
                          key={ayah.numberInSurah}
                          onClick={() => {
                            if (didLongPressRef.current) {
                              didLongPressRef.current = false;
                              return;
                            }
                            if (isMasked) {
                              revealAyahForHifz(ayah.numberInSurah);
                              return;
                            }
                            handleAyahVisible(ayah.numberInSurah);
                            onOpenTafsir(ayah);
                          }}
                          className={`inline cursor-pointer transition-all rounded px-1 ${
                            isPlayingThis ? 'bg-neutral-200 dark:bg-neutral-800 ring-2 ring-black dark:ring-white rounded-md' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                          title={isMasked ? `Tap to reveal Ayah ${ayah.numberInSurah}` : `Ayah ${ayah.numberInSurah} · Tap for Tafsir · Hold any word to hear pronunciation`}
                        >
                          <span
                            className={`${
                              profile.calligraphyFont === 'indopak'
                                ? 'font-indopak'
                                : profile.calligraphyFont === 'scheherazade'
                                ? 'font-scheherazade'
                                : 'font-quran'
                            } text-neutral-950 dark:text-neutral-50 font-bold font-arabic-clean ${getGlowClass()} ${
                              isMasked ? 'blur-[6px] opacity-35 select-none transition-all duration-200' : 'transition-all duration-200'
                            }`}
                            style={{
                              fontSize: `${Math.max(22, profile.arabicFontSize)}px`,
                              lineHeight: '2.3',
                            }}
                          >
                            {isMasked
                              ? `${ayah.textArabic} `
                              : tokenizeAyahWords(ayah.textArabic).map((wTok, wIdx) => {
                                  const wordKey = `lp-${currentSurah.number}-${ayah.numberInSurah}-${wIdx}`;
                                  const isPronouncingThis = activeWordAudioKey === wordKey;
                                  const isHoldingThis = holdingWordKey === wordKey;
                                  const arabicTone = getArabicWordTone(wTok);
                                  return (
                                    <span
                                      key={`${ayah.numberInSurah}-${wIdx}`}
                                      {...makeLongPressWordHandlers(ayah, wIdx, wTok, false)}
                                      className={`inline rounded-md px-[2px] transition-colors ${
                                        isHoldingThis ? 'word-hold-bar ' : ''
                                      }${
                                        isPronouncingThis
                                          ? 'bg-[#F8ECC4] text-[#3A2900] dark:bg-[#D4AF37]/35 dark:text-[#FFF3C4]'
                                          : arabicTone
                                          ? `${ARABIC_TONE_CLASS_MAP[arabicTone]} active:opacity-80`
                                          : 'active:bg-black/8 dark:active:bg-white/12'
                                      }`}
                                    >
                                      {wTok}{' '}
                                    </span>
                                  );
                                })}
                          </span>

                          {profile.showTajweedSigns && waqfSigns.length > 0 && (
                            <span className="inline-flex items-center gap-0.5 mx-0.5 align-middle select-none">
                              {waqfSigns.map((sign, sIdx) => (
                                <button
                                  key={sIdx}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedWaqfSign(sign);
                                  }}
                                  className={`inline-flex items-center justify-center px-1 py-0.2 rounded border text-[9px] font-bold ${sign.badgeColor}`}
                                  title={sign.ruleSimple}
                                >
                                  <span className="font-quran text-[10px]">{sign.symbol}</span>
                                </button>
                              ))}
                            </span>
                          )}

                          <span className="inline-block text-[var(--gold-fard)] font-cinzel text-[11px] font-medium mx-1 align-middle opacity-90 select-none tabular-nums">
                            ۝{ayah.numberInSurah}
                          </span>
                          {' '}
                        </span>
                      );
                    })}
                  </div>

                  {/* English Translation for this Section */}
                  {profile.showEnglish && (
                    <div className="pt-2 border-t border-neutral-200/60 dark:border-neutral-800/60 text-left font-book-serif text-[13.5px] sm:text-[14.5px] leading-[1.75] text-neutral-900 dark:text-neutral-200 select-text">
                      {paragraph.ayahs.map((ayah) => {
                        const isPlayingThis = isPlayingAudio && activePlayingAyah === ayah.numberInSurah;
                        return (
                          <span
                            key={ayah.numberInSurah}
                            onClick={() => {
                              handleAyahVisible(ayah.numberInSurah);
                              onOpenTafsir(ayah);
                            }}
                            className={`inline cursor-pointer transition-all rounded px-0.5 ${
                              isPlayingThis
                                ? 'bg-neutral-200 dark:bg-neutral-800 font-semibold ring-1 ring-black dark:ring-white rounded'
                                : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                            }`}
                            title={`Ayah ${ayah.numberInSurah} (Tap for Tafsir)`}
                          >
                            <strong className="font-sans font-bold text-neutral-950 dark:text-white mr-1 text-[12.5px]">
                              {ayah.numberInSurah}.
                            </strong>
                            <span>
                              <HighlightedText text={ayah.textEnglish} />{' '}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Urdu Translation (English Roman Transliteration) for this Section */}
                  {profile.showUrdu && !profile.showAssamese && (
                    <div
                      className="pt-1.5 border-t border-neutral-200/60 dark:border-neutral-800/60 text-left leading-[1.7] font-book-serif text-[13px] sm:text-[14px] text-neutral-900 dark:text-neutral-100 font-semibold"
                      dir="ltr"
                    >
                      <span className="text-[10px] font-sans-ui font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block mb-0.5">
                        Urdu (Roman):
                      </span>
                      {paragraph.ayahs.map((ayah) => (
                        <span key={ayah.numberInSurah} className="inline mr-1">
                          <span className="font-sans text-[11px] font-bold text-black dark:text-white mr-0.5">
                            ({ayah.numberInSurah})
                          </span>
                          <span>
                            <HighlightedText text={transliterateUrduToRoman(ayah.textUrdu)} />{' '}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Assamese Translation for this Section (mutually exclusive with Urdu) */}
                  {profile.showAssamese && !profile.showUrdu && (
                    <div
                      className="pt-1.5 border-t border-neutral-200/60 dark:border-neutral-800/60 text-left leading-[1.8] font-assamese text-[13px] sm:text-[14px] text-neutral-900 dark:text-neutral-100 font-semibold"
                      dir="ltr"
                    >
                      {paragraph.ayahs.map((ayah) => (
                        <span key={ayah.numberInSurah} className="inline mr-1">
                          <span className="font-sans text-[11px] font-bold text-black dark:text-white mr-0.5">
                            ({ayah.numberInSurah})
                          </span>
                          <span>
                            <HighlightedText text={ayah.textAssamese || ayah.textEnglish} />{' '}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Inline Tafsir Preview when enabled */}
                  {profile.showTafsir && paragraph.ayahs[0] && (() => {
                    const firstAyah = paragraph.ayahs[0];
                    const t = getPreciseVerseTafsir(
                      currentSurah.number,
                      firstAyah.numberInSurah,
                      currentSurah.nameEnglish,
                      firstAyah.textArabic,
                      firstAyah.textEnglish,
                      firstAyah.textUrdu,
                      firstAyah.textAssamese
                    );
                    const enOffline = getCachedVerseTafsirSync(currentSurah.number, firstAyah.numberInSurah, 'en');
                    const enSnippet = enOffline
                      ? enOffline.replace(/\s+/g, ' ').slice(0, 220) + (enOffline.length > 220 ? '…' : '')
                      : t.summary;
                    const regionalTafsir =
                      profile.showAssamese && !profile.showUrdu
                        ? getCachedVerseTafsirSync(currentSurah.number, firstAyah.numberInSurah, 'as') ||
                          t.assameseExplanation
                        : profile.showUrdu && !profile.showAssamese
                        ? transliterateUrduToRoman(
                            getCachedVerseTafsirSync(currentSurah.number, firstAyah.numberInSurah, 'ur') ||
                              t.urduExplanation
                          )
                        : undefined;
                    return (
                      <div
                        onClick={() => onOpenTafsir(firstAyah)}
                        className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs space-y-1 cursor-pointer hover:border-black dark:hover:border-white transition-colors"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-black dark:text-white block">
                          Ibn Kathir Tafsir (Ayah {firstAyah.numberInSurah}) · Tap for full:
                        </span>
                        <p className="text-neutral-800 dark:text-neutral-200 font-medium leading-snug">
                          <HighlightedText text={enSnippet} />
                        </p>
                        {regionalTafsir && (
                          <p
                            className={
                              profile.showAssamese && !profile.showUrdu
                                ? 'font-assamese text-black dark:text-neutral-100 font-semibold text-[12px] pt-1 border-t border-neutral-200 dark:border-neutral-700 line-clamp-3'
                                : 'font-book-serif text-black dark:text-neutral-100 font-medium text-[12px] text-left pt-1 border-t border-neutral-200 dark:border-neutral-700 line-clamp-3'
                            }
                            dir="ltr"
                          >
                            {profile.showAssamese && !profile.showUrdu ? (
                              regionalTafsir
                            ) : (
                              <HighlightedText text={regionalTafsir} />
                            )}
                          </p>
                        )}
                      </div>
                    );
                  })()}
                </div>
              ))}
            </div>

            {/* Quick Page Scrubber Slider */}
            <div className="pt-1.5 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2 shrink-0">
              <span className="text-[10px] font-bold text-neutral-700 dark:text-neutral-300 shrink-0 font-mono">
                Page {currentParagraphIndex + 1} / {thematicSlidePages.length}
              </span>
              <input
                type="range"
                min="1"
                max={thematicSlidePages.length}
                value={currentParagraphIndex + 1}
                onChange={(e) => {
                  const idx = Number(e.target.value) - 1;
                  setCurrentParagraphIndex(idx);
                  const firstAyah = thematicSlidePages[idx]?.allAyahs[0];
                  if (firstAyah) handleAyahVisible(firstAyah.numberInSurah);
                }}
                className="w-full h-1.5 bg-neutral-300 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
              />
            </div>
          </div>

          {/* Tactile Next & Prev Page Navigation Buttons */}
          <div className="mt-1.5 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={goToPrevParagraph}
              className="flex-1 py-2 px-3 rounded-xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1"
              title="Previous Page (or swipe right)"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              <span>{currentParagraphIndex === 0 ? 'Prev Surah' : 'Prev Page'}</span>
            </button>

            <button
              onClick={goToNextParagraph}
              className="flex-1 py-2 px-3 rounded-xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1"
              title="Next Page (or swipe left)"
            >
              <span>{currentParagraphIndex === thematicSlidePages.length - 1 ? 'Next Surah' : 'Next Page'}</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      {/* 4B. MUSHAF MODE (PURE ARABIC CALLIGRAPHY PAGE-BY-PAGE SLIDING • ZERO VERTICAL SCROLL) */}
      {!isLoading && currentSurah && isParagraphMode && (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 min-h-0 flex flex-col justify-between px-3 sm:px-5 pt-2 pb-2 overflow-hidden select-none"
        >
          {/* Authentically framed physical Mushaf Page (Borderless Open Layout) */}
          <div
            onAnimationEnd={() => setFlipAnimation('none')}
            className={`flex-1 min-h-0 flex flex-col justify-between py-2 paper-canvas text-right overflow-hidden ${
              flipAnimation === 'next'
                ? 'animate-mushaf-flip-next'
                : flipAnimation === 'prev'
                ? 'animate-mushaf-flip-prev'
                : ''
            }`}
          >
            {/* Page Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--paper-border)] text-xs shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="font-cinzel text-[11px] font-medium text-[var(--paper-ink)]">
                  Juz {currentJuz}
                </span>
                <span className="text-[var(--paper-muted)]">·</span>
                <span className="font-cinzel text-[11px] text-[var(--paper-muted)] tabular-nums">
                  Page {currentPageIndex + 1} of {mushafPages.length}
                </span>
              </div>

              <span className="font-quran text-sm font-medium text-[var(--paper-ink)]">
                سُورَةُ {currentSurah.nameArabic}
              </span>
            </div>

            {/* Ornamental Bismillah Strip on Page 1 if applicable */}
            {currentPageIndex === 0 && currentSurah.bismillahPre && (
              <div className="islamic-lattice-subtle rounded-xl px-3 py-1.5 text-center mb-2 shrink-0">
                <div className="flex items-center justify-center gap-3 mb-0.5" aria-hidden="true">
                  <span className="h-px flex-1 max-w-[44px] bg-[var(--gold-fard)]/45" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[var(--gold-fard)]/70" />
                  <span className="h-px flex-1 max-w-[44px] bg-[var(--gold-fard)]/45" />
                </div>
                <p className={`font-quran text-base sm:text-lg text-[var(--paper-ink)] leading-relaxed ${getGlowClass()}`}>
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
              </div>
            )}

            {/* Mushaf Page Verses - Paragraph Flow (Scrollable if needed, zero clipping) */}
            <div
              className="flex-1 min-h-0 flex flex-col justify-start leading-[2.3] select-text text-justify px-1 overflow-y-auto overscroll-contain scrollbar-thin"
              dir="rtl"
            >
              <div>
                {currentPageAyahs.map((ayah) => {
                  const isPlayingThis = isPlayingAudio && activePlayingAyah === ayah.numberInSurah;
                  const isSelected = selectedParagraphAyah === ayah.numberInSurah;
                  const waqfSigns = getVerseWaqfSigns(currentSurah.number, ayah.numberInSurah, ayah.textArabic);
                  const isMasked = isHifzMaskEnabled && !revealedAyahs[ayah.numberInSurah];

                  return (
                    <span
                      key={ayah.numberInSurah}
                      onClick={() => {
                        if (didLongPressRef.current) {
                          didLongPressRef.current = false;
                          return;
                        }
                        if (isMasked) {
                          revealAyahForHifz(ayah.numberInSurah);
                          return;
                        }
                        setSelectedParagraphAyah(ayah.numberInSurah);
                        handleAyahVisible(ayah.numberInSurah);
                        onOpenTafsir(ayah);
                      }}
                      className={`inline transition-all rounded-md cursor-pointer px-1 py-0.5 ${
                        isPlayingThis
                          ? 'bg-neutral-200 dark:bg-neutral-800 ring-2 ring-black dark:ring-white'
                          : isSelected
                          ? 'bg-neutral-200/70 dark:bg-neutral-800'
                          : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      }`}
                    >
                      <span
                        className={`${
                          profile.calligraphyFont === 'indopak'
                            ? 'font-indopak'
                            : profile.calligraphyFont === 'scheherazade'
                            ? 'font-scheherazade'
                            : 'font-quran'
                        } text-neutral-950 dark:text-neutral-100 font-arabic-clean ${getGlowClass()} ${
                          isMasked ? 'blur-[6px] opacity-35 select-none transition-all duration-200' : 'transition-all duration-200'
                        }`}
                        style={{
                          fontSize: `${mushafFontSize}px`,
                          lineHeight: '2.3',
                        }}
                      >
                        {isMasked
                          ? `${ayah.textArabic} `
                          : tokenizeAyahWords(ayah.textArabic).map((wTok, wIdx) => {
                              const wordKey = `lp-${currentSurah.number}-${ayah.numberInSurah}-${wIdx}`;
                              const isPronouncingThis = activeWordAudioKey === wordKey;
                              const isHoldingThis = holdingWordKey === wordKey;
                              const arabicTone = getArabicWordTone(wTok);
                              return (
                                <span
                                  key={`${ayah.numberInSurah}-${wIdx}`}
                                  {...makeLongPressWordHandlers(ayah, wIdx, wTok, false)}
                                  className={`inline rounded-md px-[2px] transition-colors ${
                                    isHoldingThis ? 'word-hold-bar ' : ''
                                  }${
                                    isPronouncingThis
                                      ? 'bg-[#F8ECC4] text-[#3A2900] dark:bg-[#D4AF37]/35 dark:text-[#FFF3C4]'
                                      : arabicTone
                                      ? `${ARABIC_TONE_CLASS_MAP[arabicTone]} active:opacity-80`
                                      : 'active:bg-black/8 dark:active:bg-white/12'
                                  }`}
                                >
                                  {wTok}{' '}
                                </span>
                              );
                            })}
                      </span>

                      {/* Tajweed Stopping Signs */}
                      {profile.showTajweedSigns && (
                        <span className="inline-flex items-center gap-1 mx-0.5 align-middle select-none">
                          {waqfSigns.map((sign, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedWaqfSign(sign);
                              }}
                              className={`inline-flex items-center justify-center px-1 py-0.2 rounded border text-[10px] font-bold ${sign.badgeColor}`}
                              title={`Click for guide: ${sign.ruleSimple}`}
                            >
                              <span className="font-quran text-[11px]">{sign.symbol}</span>
                            </button>
                          ))}
                        </span>
                      )}

                      {/* Ayah End Emblem */}
                      <span
                        className="inline-block text-[var(--gold-fard)] font-cinzel text-[11px] font-medium mx-1 align-middle opacity-90 select-none tabular-nums"
                        title={`Ayah ${ayah.numberInSurah}`}
                      >
                        ۝{ayah.numberInSurah}
                      </span>
                      {'  '}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Page Bottom Details */}
            <div className="pt-1.5 mt-1 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400 shrink-0">
              <span className="text-[11px] font-medium">
                Ayahs {currentPageAyahs[0]?.numberInSurah}–
                {currentPageAyahs[currentPageAyahs.length - 1]?.numberInSurah}
              </span>
              <div className="w-5 h-5 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center font-cinzel text-[11px] font-bold text-black dark:text-white">
                {currentPageIndex + 1}
              </div>
            </div>
          </div>

          {/* Quick Page Scrubber Slider */}
          <div className="mt-2 px-3 py-1 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-bold text-neutral-700 dark:text-neutral-300 shrink-0">
              Page {currentPageIndex + 1} / {mushafPages.length}
            </span>
            <input
              type="range"
              min="1"
              max={mushafPages.length}
              value={currentPageIndex + 1}
              onChange={(e) => {
                const idx = Number(e.target.value) - 1;
                setCurrentPageIndex(idx);
                const firstAyah = mushafPages[idx]?.[0];
                if (firstAyah) handleAyahVisible(firstAyah.numberInSurah);
              }}
              className="w-full h-1.5 bg-neutral-300 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
            />
          </div>

          {/* Tactile Next & Prev Page Buttons */}
          <div className="mt-1.5 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={goToPrevPage}
              className="flex-1 py-2 px-3 rounded-xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1"
              title="Previous Page (or swipe right)"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              <span>{currentPageIndex === 0 ? 'Prev Surah' : 'Prev Page'}</span>
            </button>

            <button
              onClick={goToNextPage}
              className="flex-1 py-2 px-3 rounded-xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1"
              title="Next Page (or swipe left)"
            >
              <span>{currentPageIndex === mushafPages.length - 1 ? 'Next Surah' : 'Next Page'}</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      {/* 4C. VERSE-BY-VERSE SLIDE PAGES (CARDS MODE • ZERO VERTICAL SCROLL) */}
      {!isLoading && currentSurah && isCardsMode && activeVerseAyah && (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 min-h-0 flex flex-col justify-between px-3 sm:px-5 pt-2 pb-2 overflow-hidden select-none"
        >
          {/* Active Verse Card Slide (Borderless Open Layout) */}
          <div
            onAnimationEnd={() => setCardAnimation('none')}
            className={`flex-1 min-h-0 flex flex-col justify-between py-2 paper-canvas overflow-hidden ${
              cardAnimation === 'next'
                ? 'animate-slide-next'
                : cardAnimation === 'prev'
                ? 'animate-slide-prev'
                : ''
            }`}
          >
            {/* Slide Top Bar */}
            <div className="flex items-center justify-end pb-2 mb-1.5 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
              <div className="flex items-center gap-1">
                {/* HISTORICAL REVELATION CONTEXT BUTTON */}
                <button
                  onClick={() =>
                    setExpandedHistoryAyah(
                      expandedHistoryAyah === activeVerseAyah.numberInSurah ? null : activeVerseAyah.numberInSurah
                    )
                  }
                  className={`flex items-center gap-1 px-2 py-1 text-xs font-bold rounded-lg transition-colors border ${
                    expandedHistoryAyah === activeVerseAyah.numberInSurah
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white border-black/15 dark:border-white/15 hover:border-black dark:hover:border-white'
                  }`}
                  title="View When & Why Revealed (Asbab al-Nuzul)"
                >
                  <History className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Nuzul</span>
                </button>

                {/* IN-DEPTH TAFSIR VIEW BUTTON */}
                <button
                  onClick={() => onOpenTafsir(activeVerseAyah)}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors shadow-2xs"
                  title="View In-Depth Verse Tafsir & Historical Setting"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Tafsir</span>
                </button>

                {/* RELATED HADITH BUTTON - ONLY SHOWN IF A VERIFIED RELATED HADITH EXISTS */}
                {activeHadith && (
                  <button
                    onClick={() =>
                      setExpandedHadithAyah(
                        expandedHadithAyah === activeVerseAyah.numberInSurah ? null : activeVerseAyah.numberInSurah
                      )
                    }
                    className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg transition-colors border ${
                      expandedHadithAyah === activeVerseAyah.numberInSurah
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-2xs'
                        : 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white opacity-90 hover:opacity-100'
                    }`}
                    title="View Authenticated Prophetic Hadith"
                  >
                    <Quote className="w-3.5 h-3.5" />
                    <span>Hadith</span>
                  </button>
                )}

                {/* Play Recitation Audio */}
                <button
                  onClick={() => {
                    onPlayAyahInReciter(activeVerseAyah.numberInSurah);
                    const newlyRead = markAyahsReadToday(currentSurah.number, [activeVerseAyah.numberInSurah]);
                    if (newlyRead > 0) onVerseRead(newlyRead);
                  }}
                  className="p-1.5 bg-black text-white dark:bg-white dark:text-black rounded-lg transition-transform active:scale-95"
                  title="Play recitation"
                >
                  {isPlayingAudio && activePlayingAyah === activeVerseAyah.numberInSurah ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>

                {/* Bookmark */}
                <button
                  onClick={() => onAddBookmark(activeVerseAyah.numberInSurah, 0)}
                  className="p-1.5 bg-black text-white dark:bg-white dark:text-black rounded-lg transition-transform active:scale-95"
                  title="Bookmark verse"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Slide Body (Scrollable if verse is long, properly arranged) */}
            <div className="flex-1 min-h-0 flex flex-col justify-start py-1 space-y-3 overflow-y-auto overscroll-contain px-1 scrollbar-thin">
              {currentCardIndex === 0 && currentSurah.bismillahPre && (
                <div className="islamic-lattice-subtle rounded-xl px-3 py-2 text-center shrink-0">
                  <div className="flex items-center justify-center gap-3 mb-1" aria-hidden="true">
                    <span className="h-px flex-1 max-w-[48px] bg-[var(--gold-fard)]/45" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[var(--gold-fard)]/70" />
                    <span className="h-px flex-1 max-w-[48px] bg-[var(--gold-fard)]/45" />
                  </div>
                  <p className={`font-quran text-base sm:text-lg text-[var(--paper-ink)] leading-relaxed ${getGlowClass()}`}>
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </p>
                </div>
              )}

              {/* Arabic Calligraphy - Tappable Words for Root Meaning & Pronunciation */}
              <div className="text-right" dir="rtl">
                {(() => {
                  const isMasked =
                    isHifzMaskEnabled && !revealedAyahs[activeVerseAyah.numberInSurah];
                  const cardWords = !isMasked
                    ? tokenizeAyahWords(activeVerseAyah.textArabic)
                    : [];

                  return (
                    <>
                      <p
                        onClick={() => {
                          if (isMasked) revealAyahForHifz(activeVerseAyah.numberInSurah);
                        }}
                        className={`${
                          profile.calligraphyFont === 'indopak'
                            ? 'font-indopak'
                            : profile.calligraphyFont === 'scheherazade'
                            ? 'font-scheherazade'
                            : 'font-quran'
                        } text-black dark:text-white leading-[2.3] font-bold font-arabic-clean ${getGlowClass()} ${
                          isMasked
                            ? 'blur-[7px] opacity-35 select-none cursor-pointer transition-all duration-200'
                            : 'select-text transition-all duration-200'
                        }`}
                        style={{ fontSize: `${Math.max(26, profile.arabicFontSize)}px` }}
                      >
                        {!isMasked && cardWords.length > 0 ? (
                          cardWords.map((wordToken, wIdx) => {
                            const wordKey = `lp-${currentSurah.number}-${activeVerseAyah.numberInSurah}-${wIdx}`;
                            const isPronouncingThis = activeWordAudioKey === wordKey;
                            const isHoldingThis = holdingWordKey === wordKey;
                            const arabicTone = getArabicWordTone(wordToken);
                            return (
                              <React.Fragment key={`${wIdx}-${wordToken}`}>
                                <button
                                  type="button"
                                  {...makeLongPressWordHandlers(activeVerseAyah, wIdx, wordToken, false)}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (didLongPressRef.current) {
                                      didLongPressRef.current = false;
                                      return;
                                    }
                                    setWordInspectorSheet({
                                      ayah: activeVerseAyah,
                                      wordIndex: wIdx,
                                    });
                                  }}
                                  className={`inline px-1 rounded-lg transition-colors cursor-pointer select-none ${
                                    isHoldingThis ? 'word-hold-bar ' : ''
                                  }${
                                    isPronouncingThis
                                      ? 'bg-[#F8ECC4] text-[#3A2900] dark:bg-[#D4AF37]/35 dark:text-[#FFF3C4] ring-1 ring-[var(--gold-fard)]/60'
                                      : arabicTone
                                      ? `${ARABIC_TONE_CLASS_MAP[arabicTone]} hover:opacity-85`
                                      : 'hover:bg-black/6 dark:hover:bg-white/10 active:bg-black/12 dark:active:bg-white/18'
                                  }`}
                                  title="Tap for root meaning · Hold to hear pronunciation"
                                >
                                  {wordToken}
                                </button>{' '}
                              </React.Fragment>
                            );
                          })
                        ) : (
                          activeVerseAyah.textArabic
                        )}
                        <span className="inline-block mr-2 text-[var(--gold-fard)] font-cinzel text-[13px] font-medium align-middle opacity-90 select-none tabular-nums">
                          ۝{activeVerseAyah.numberInSurah}
                        </span>
                      </p>

                      {!isMasked && cardWords.length > 0 && (
                        <div className="mt-1 flex justify-start" dir="ltr">
                          <button
                            type="button"
                            onClick={() =>
                              setWordInspectorSheet({
                                ayah: activeVerseAyah,
                                wordIndex: 0,
                              })
                            }
                            className="text-[10.5px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
                          >
                            Tap word for root &amp; meaning · Hold word to hear pronunciation →
                          </button>
                        </div>
                      )}
                    </>
                  );
                })()}
                {isHifzMaskEnabled && (
                  <button
                    onClick={() => revealAyahForHifz(activeVerseAyah.numberInSurah)}
                    className="mt-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-bold"
                  >
                    {revealedAyahs[activeVerseAyah.numberInSurah] ? 'Hide Verse Again' : 'Tap to Reveal Masked Verse'}
                  </button>
                )}
              </div>

              {/* English Translation - Refined Book Serif Typography */}
              {profile.showEnglish && activeVerseAyah.textEnglish && (
                <div className="pt-2 text-neutral-900 dark:text-neutral-100 font-book-serif text-[15px] sm:text-[16.5px] leading-[1.85] select-text">
                  <p>
                    <HighlightedText text={activeVerseAyah.textEnglish} />
                  </p>
                </div>
              )}

              {/* Urdu Translation in Roman English Transliteration (mutually exclusive with Assamese) */}
              {profile.showUrdu && !profile.showAssamese && activeVerseAyah.textUrdu && (
                <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 text-left" dir="ltr">
                  <span className="text-[10px] font-sans-ui font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block mb-0.5">
                    Urdu (Roman Transliteration):
                  </span>
                  <p
                    className="font-book-serif text-black dark:text-neutral-100 font-medium leading-relaxed"
                    style={{ fontSize: `${Math.max(14, profile.translationFontSize)}px` }}
                  >
                    <HighlightedText text={transliterateUrduToRoman(activeVerseAyah.textUrdu)} />
                  </p>
                </div>
              )}

              {/* Assamese Translation (mutually exclusive with Urdu) */}
              {profile.showAssamese && !profile.showUrdu && activeVerseAyah.textAssamese && (
                <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 text-left" dir="ltr">
                  <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-400 block mb-0.5">
                    অসমীয়া অনুবাদ:
                  </span>
                  <p
                    className="font-assamese text-black dark:text-neutral-100 font-semibold"
                    style={{ fontSize: `${Math.max(14, profile.translationFontSize)}px` }}
                  >
                    <HighlightedText text={activeVerseAyah.textAssamese} />
                  </p>
                </div>
              )}

              {/* Inline Tafsir Commentary Preview */}
              {profile.showTafsir && (() => {
                const t = getPreciseVerseTafsir(
                  currentSurah.number,
                  activeVerseAyah.numberInSurah,
                  currentSurah.nameEnglish,
                  activeVerseAyah.textArabic,
                  activeVerseAyah.textEnglish,
                  activeVerseAyah.textUrdu,
                  activeVerseAyah.textAssamese
                );
                const enOffline = getCachedVerseTafsirSync(
                  currentSurah.number,
                  activeVerseAyah.numberInSurah,
                  'en'
                );
                const enSnippet = enOffline
                  ? enOffline.replace(/\s+/g, ' ').slice(0, 220) + (enOffline.length > 220 ? '…' : '')
                  : t.summary;
                const regionalTafsir =
                  profile.showAssamese && !profile.showUrdu
                    ? getCachedVerseTafsirSync(currentSurah.number, activeVerseAyah.numberInSurah, 'as') ||
                      t.assameseExplanation
                    : profile.showUrdu && !profile.showAssamese
                    ? transliterateUrduToRoman(
                        getCachedVerseTafsirSync(currentSurah.number, activeVerseAyah.numberInSurah, 'ur') ||
                          t.urduExplanation
                      )
                    : undefined;
                const quickStudy = buildDeepNoteTafsir({
                  surahNumber: currentSurah.number,
                  ayahNumber: activeVerseAyah.numberInSurah,
                  surahNameEnglish: currentSurah.nameEnglish,
                  verseEnglish: activeVerseAyah.textEnglish || '',
                  tafsir: t,
                  ibnKathirEn: enOffline,
                  revelationContext: activeVerseHistory,
                  hadith: activeVerseAyah.relatedHadith || getRelatedHadith(currentSurah.number, activeVerseAyah.numberInSurah),
                });
                return (
                  <div
                    onClick={() => onOpenTafsir(activeVerseAyah)}
                    className="p-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-2 text-xs shrink-0 cursor-pointer hover:border-black dark:hover:border-white transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-black dark:text-white">
                        Note-Style Tafsir · To-the-Point Answer
                      </span>
                      <span className="text-[9.5px] font-semibold text-neutral-600 dark:text-neutral-300 shrink-0">
                        {quickStudy.questions.length} Q&amp;A · {quickStudy.crossReferences.length} Cross-Refs
                      </span>
                    </div>
                    <p className="text-neutral-900 dark:text-neutral-100 font-semibold leading-snug">
                      <HighlightedText text={quickStudy.oneLineAnswer} />
                    </p>
                    <p className="text-[11px] text-neutral-700 dark:text-neutral-300 leading-snug line-clamp-2">
                      <HighlightedText text={enSnippet} />
                    </p>
                    {regionalTafsir && (
                      <p
                        className={
                          profile.showAssamese && !profile.showUrdu
                            ? 'font-assamese text-black dark:text-neutral-100 font-semibold text-xs pt-1 border-t border-neutral-200 dark:border-neutral-700 line-clamp-2'
                            : 'font-book-serif text-black dark:text-neutral-100 font-medium text-xs text-left pt-1 border-t border-neutral-200 dark:border-neutral-700 line-clamp-2'
                        }
                        dir="ltr"
                      >
                        {profile.showAssamese && !profile.showUrdu ? (
                          regionalTafsir
                        ) : (
                          <HighlightedText text={regionalTafsir} />
                        )}
                      </p>
                    )}
                    <div className="pt-0.5 flex items-center justify-between text-[10px] font-bold text-black dark:text-white">
                      <span>Open full deep notes, Q&amp;A &amp; linked Ayahs →</span>
                    </div>
                  </div>
                );
              })()}

              {/* Expandable Historical Situation & Asbab al-Nuzul */}
              {expandedHistoryAyah === activeVerseAyah.numberInSurah && activeVerseHistory && (
                <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/20 dark:border-white/20 space-y-2 text-xs shrink-0 animate-in fade-in">
                  <div className="flex items-center justify-between gap-2 text-black dark:text-white font-bold">
                    <div className="flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5" />
                      <span>
                        {activeVerseHistory.verseOccasion
                          ? activeVerseHistory.verseOccasion.title
                          : `Revealed #${activeVerseHistory.surahHistory.revelationOrder} · ${activeVerseHistory.surahHistory.phase}`}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-400 shrink-0">
                      {activeVerseHistory.verseOccasion
                        ? activeVerseHistory.verseOccasion.whenRevealed
                        : activeVerseHistory.surahHistory.approximateEra.split('·')[0]}
                    </span>
                  </div>

                  {activeVerseHistory.verseOccasion ? (
                    <>
                      <p className="text-neutral-900 dark:text-neutral-100 leading-relaxed font-normal">
                        <HighlightedText text={activeVerseHistory.verseOccasion.situation} />
                      </p>
                      <div className="p-2 rounded-lg bg-white dark:bg-black border border-black/10 dark:border-white/15 text-[11px] text-neutral-900 dark:text-neutral-200 space-y-1">
                        <p>
                          <strong>Study Insight:</strong>{' '}
                          <HighlightedText text={activeVerseHistory.verseOccasion.studyInsight} />
                        </p>
                        <span className="block text-[10px] font-mono text-neutral-600 dark:text-neutral-400">
                          {activeVerseHistory.verseOccasion.hadithSource}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-neutral-900 dark:text-neutral-100 leading-relaxed font-medium">
                        <HighlightedText text={activeVerseHistory.surahHistory.prophetSituation} />
                      </p>
                      <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-[11.5px]">
                        <HighlightedText text={activeVerseHistory.surahHistory.historicalSummary} />
                      </p>
                    </>
                  )}
                </div>
              )}

              {/* Expandable Related Hadith */}
              {expandedHadithAyah === activeVerseAyah.numberInSurah && activeHadith && (
                <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 space-y-1 text-xs shrink-0 animate-in fade-in">
                  <div className="flex items-center justify-between text-black dark:text-white font-bold">
                    <div className="flex items-center gap-1.5">
                      <Quote className="w-3.5 h-3.5" />
                      <span>Authentic Prophetic Hadith:</span>
                    </div>
                    <span className="text-[10px] font-mono">{activeHadith.source}</span>
                  </div>

                  <p className="text-neutral-900 dark:text-neutral-100 italic leading-snug font-medium">
                    "<HighlightedText text={activeHadith.textEnglish} />"
                  </p>

                  <div className="p-1 rounded-lg bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 text-[10.5px] text-neutral-900 dark:text-neutral-200">
                    <strong>Connection to Verse:</strong>{' '}
                    <HighlightedText text={activeHadith.relevance} />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Ayah Scrubber Slider + Subtle Slide Indicator Dots */}
            <div className="pt-2 border-t border-[var(--paper-border)] space-y-1.5 shrink-0">
              {currentSurah.numberOfAyahs <= 18 && (
                <div className="flex items-center justify-center gap-1" aria-hidden="true">
                  {Array.from({ length: currentSurah.numberOfAyahs }).map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className={`h-1 rounded-full transition-all duration-200 ${
                        dotIdx === currentCardIndex
                          ? 'w-4 bg-[var(--gold-fard)]'
                          : 'w-1 bg-[var(--paper-border)]'
                      }`}
                    />
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-medium text-[var(--paper-muted)] tabular-nums shrink-0">
                  Ayah {currentCardIndex + 1} / {currentSurah.numberOfAyahs}
                </span>
                <input
                  type="range"
                  min="1"
                  max={currentSurah.numberOfAyahs}
                  value={currentCardIndex + 1}
                  onChange={(e) => {
                    const idx = Number(e.target.value) - 1;
                    setCurrentCardIndex(idx);
                    handleAyahVisible(idx + 1);
                  }}
                  className="w-full h-1 bg-[var(--paper-border)] rounded-lg appearance-none cursor-pointer accent-[#C59B27] dark:accent-[#D4AF37]"
                />
              </div>
            </div>
          </div>

          {/* Tactile Next & Prev Verse Buttons */}
          <div className="mt-1.5 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={goToPrevCard}
              className="flex-1 py-2 px-3 rounded-xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1"
              title="Previous Verse (or swipe right)"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              <span>{currentCardIndex === 0 ? 'Prev Surah' : 'Prev Verse'}</span>
            </button>

            <button
              onClick={goToNextCard}
              className="flex-1 py-2 px-3 rounded-xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1"
              title="Next Verse (or swipe left)"
            >
              <span>{currentCardIndex === currentSurah.numberOfAyahs - 1 ? 'Next Surah' : 'Next Verse'}</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Bottom Mini-Player if audio is active */}
      {activePlayingAyah && (
        <div className="shrink-0 max-w-md mx-auto w-full p-2 bg-white dark:bg-black border-t border-neutral-200 dark:border-neutral-800 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Volume2 className="w-4 h-4 text-black dark:text-white shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold text-black dark:text-white flex items-center gap-1.5 truncate">
                <span>Reciting Ayah {activePlayingAyah}</span>
                {(profile.recitationLanguageMode === 'urdu' || profile.recitationLanguageMode === 'arabic_urdu') && (
                  <span className="text-[9px] px-1.5 py-0.2 bg-black text-white dark:bg-white dark:text-black rounded font-bold">
                    UR
                  </span>
                )}
                {(profile.recitationLanguageMode === 'english' || profile.recitationLanguageMode === 'arabic_english') && (
                  <span className="text-[9px] px-1.5 py-0.2 bg-black text-white dark:bg-white dark:text-black rounded font-bold">
                    EN
                  </span>
                )}
              </div>
              <span className="text-[10px] text-neutral-600 dark:text-neutral-400 truncate block font-medium">
                {currentSurah?.nameEnglish} •{' '}
                {profile.recitationLanguageMode === 'urdu'
                  ? 'Urdu Voice (Offline)'
                  : profile.recitationLanguageMode === 'english'
                  ? 'English Voice (Offline)'
                  : profile.recitationLanguageMode === 'both' || profile.recitationLanguageMode === 'arabic_urdu'
                  ? 'Arabic + Urdu'
                  : profile.recitationLanguageMode === 'arabic_english'
                  ? 'Arabic + English'
                  : 'Arabic Qari'}
              </span>
            </div>
          </div>

          <button
            onClick={onToggleAudioPlayPause}
            className="w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shadow-md active:scale-95 transition-all"
            title={isPlayingAudio ? 'Pause' : 'Play'}
          >
            {isPlayingAudio ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>
        </div>
      )}

      {/* Tajweed Stopping Sign Help Dialog */}
      <TajweedSignHelpDialog
        isOpen={Boolean(selectedWaqfSign)}
        onClose={() => setSelectedWaqfSign(null)}
        sign={selectedWaqfSign}
      />

      {/* Interactive Word-by-Word Root & Pronunciation Bottom Sheet */}
      {wordInspectorSheet && currentSurah && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in"
          onClick={() => {
            wordAudioPlayer.stop();
            setWordInspectorSheet(null);
          }}
        >
          <div
            className="w-full max-w-md max-h-[88vh] bg-white dark:bg-black text-black dark:text-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-black/20 dark:border-white/20 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-neutral-300 dark:bg-neutral-700 rounded-full mx-auto mt-2.5 mb-1 sm:hidden shrink-0" />
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <WordInspectorPanel
                surahNumber={currentSurah.number}
                ayahNumber={wordInspectorSheet.ayah.numberInSurah}
                textArabic={wordInspectorSheet.ayah.textArabic}
                initialWordIndex={wordInspectorSheet.wordIndex}
                compact
                onClose={() => {
                  wordAudioPlayer.stop();
                  setWordInspectorSheet(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Surah Revelation History & Asbab al-Nuzul Drawer Modal */}
      {isSurahHistoryOpen && currentSurah && surahHistory && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in"
          onClick={() => setIsSurahHistoryOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[90vh] bg-white dark:bg-black text-black dark:text-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-black/20 dark:border-white/20 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-black/15 dark:border-white/15 flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <History className="w-3.5 h-3.5 text-black dark:text-white" />
                  <span>
                    Revealed #{surahHistory.revelationOrder} · {surahHistory.phase}
                  </span>
                </div>
                <h3 className="text-base font-bold font-cinzel text-black dark:text-white leading-tight truncate">
                  Surah {currentSurah.nameEnglish} · Historical Setting
                </h3>
                <p className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 truncate">
                  {surahHistory.approximateEra}
                </p>
              </div>
              <button
                onClick={() => setIsSurahHistoryOpen(false)}
                className="p-2 rounded-xl bg-black text-white dark:bg-white dark:text-black shrink-0 active:scale-95 transition-transform"
                aria-label="Close revelation history"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 select-text">
              <div className="p-3.5 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-black/15 dark:border-white/15 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block">
                  Prophetic Situation at Revelation
                </span>
                <p className="text-xs sm:text-[13px] font-bold text-black dark:text-white leading-relaxed">
                  {surahHistory.prophetSituation}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 block">
                  Why This Surah Came Down
                </span>
                <p className="text-xs sm:text-[13px] text-neutral-800 dark:text-neutral-200 leading-relaxed">
                  {surahHistory.historicalSummary}
                </p>
                <div className="pt-1 text-[11px] text-neutral-600 dark:text-neutral-400 font-semibold">
                  Themes: {surahHistory.keyThemes} · ({surahHistory.sourceReference})
                </div>
              </div>

              {surahOccasions.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-black/10 dark:border-white/15">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-black dark:text-white flex items-center gap-1.5">
                      <ScrollText className="w-3.5 h-3.5" />
                      <span>Specific Occasions (Asbab al-Nuzul)</span>
                    </span>
                    <span className="text-[10px] font-bold text-neutral-500">
                      {surahOccasions.length} {surahOccasions.length === 1 ? 'Event' : 'Events'}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {surahOccasions.map((occ) => (
                      <div
                        key={occ.id}
                        className="p-3.5 rounded-2xl bg-white dark:bg-neutral-950 border border-black/20 dark:border-white/20 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold">
                            Ayah {occ.fromAyah}
                            {occ.toAyah > occ.fromAyah ? `–${occ.toAyah}` : ''}
                          </span>
                          <span className="text-[10px] font-semibold text-neutral-500 dark:text-neutral-400 text-right">
                            {occ.whenRevealed}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-[13px] font-bold text-black dark:text-white leading-snug">
                          {occ.title}
                        </h4>
                        <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                          {occ.situation}
                        </p>
                        <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-[11px] text-neutral-900 dark:text-neutral-200 leading-relaxed">
                          <strong>Study Key:</strong> {occ.studyInsight}
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-400 truncate">
                            {occ.hadithSource}
                          </span>
                          <button
                            onClick={() => jumpToAyahInCurrentSurah(occ.fromAyah)}
                            className="px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black text-[10.5px] font-bold shrink-0 active:scale-95 transition-transform"
                          >
                            Read Ayah {occ.fromAyah}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Frosted Glass Floating Long-Press Word Pronunciation Toast with 3-Bar Equalizer */}
      {pronouncingWord && (() => {
        const isWordPlaying = activeWordAudioKey === pronouncingWord.audioKey;
        return (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,440px)] overflow-hidden rounded-2xl bg-[#111113]/88 dark:bg-[#F7F7F8]/92 backdrop-blur-xl text-[#FAFAFA] dark:text-[#111113] border border-white/15 dark:border-black/10 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] animate-in fade-in slide-in-from-bottom-3">
            <div className="px-3.5 py-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  triggerWordPronunciation(
                    pronouncingWord.ayah,
                    pronouncingWord.wordIndex,
                    pronouncingWord.arabic,
                    pronouncingWord.slowMode
                  )
                }
                className="shrink-0 w-10 h-10 rounded-xl bg-[#F8ECC4] text-[#4E3A08] dark:bg-[#D4AF37]/25 dark:text-[#4E3A08] flex items-center justify-center gap-[3px] active:scale-95 transition-transform"
                aria-label="Replay pronunciation"
              >
                <span className={`eq-bar ${isWordPlaying ? 'eq-bar-playing-1' : 'h-2 opacity-60'}`} />
                <span className={`eq-bar ${isWordPlaying ? 'eq-bar-playing-2' : 'h-3.5 opacity-80'}`} />
                <span className={`eq-bar ${isWordPlaying ? 'eq-bar-playing-3' : 'h-2.5 opacity-60'}`} />
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span
                    className={`${
                      profile.calligraphyFont === 'indopak'
                        ? 'font-indopak'
                        : profile.calligraphyFont === 'scheherazade'
                        ? 'font-scheherazade'
                        : 'font-quran'
                    } text-2xl leading-none font-normal`}
                    dir="rtl"
                  >
                    {pronouncingWord.arabic}
                  </span>
                  {pronouncingWord.transliteration && (
                    <span className="text-[11.5px] font-medium opacity-80 truncate">
                      {pronouncingWord.transliteration}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-book-serif italic opacity-75 truncate mt-0.5">
                  {pronouncingWord.translation ||
                    (isWordPlaying ? 'Playing pronunciation…' : 'Tap waveform to replay')}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    triggerWordPronunciation(
                      pronouncingWord.ayah,
                      pronouncingWord.wordIndex,
                      pronouncingWord.arabic,
                      !pronouncingWord.slowMode
                    )
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-white/12 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/16 text-[10.5px] font-medium tabular-nums transition-colors"
                  title="Toggle slow pronunciation"
                >
                  {pronouncingWord.slowMode ? '1×' : '0.7×'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = pronouncingWord;
                    setPronouncingWord(null);
                    setWordInspectorSheet({ ayah: target.ayah, wordIndex: target.wordIndex });
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white/12 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/16 text-[10.5px] font-medium transition-colors"
                >
                  Details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    wordAudioPlayer.stop();
                    setPronouncingWord(null);
                  }}
                  className="p-1.5 rounded-lg opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="Close pronunciation"
                >
                  <X className="w-3.5 h-3.5 stroke-[1.75]" />
                </button>
              </div>
            </div>
            {/* Sleek replay shimmer line */}
            <div className="h-[2px] w-full bg-white/10 dark:bg-black/8 overflow-hidden" aria-hidden="true">
              {isWordPlaying && (
                <div className="h-full w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-pulse" />
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
};
