import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import { ALL_SURAHS } from '../data/surahList';
import { ARABIC_RECITERS, getAyahAudioUrlForLanguage } from '../data/reciters';
import { Ayah, SurahDetail, UserProfileData } from '../types/quran';
import { fetchSurahDetail } from '../utils/quranApi';
import {
  cacheSurahHifzAudio,
  getCachedAudioUrl,
  getLocalOnlyCachedAudioUrl,
  getSurahReciterAudioCacheStatus,
  SurahAudioCacheStatus,
} from '../utils/offlineStorage';
import { offlineSpeech } from '../utils/offlineSpeechRecitation';
import { useOnlineStatus } from '../hooks/usePWA';
import {
  HighlightedText,
  HighlightedArabicText,
  getArabicWordTone,
  ARABIC_TONE_CLASS_MAP,
} from './HighlightedText';
import {
  buildSurahBlocks,
  computeMasteredAyahCount,
  findBlockIndexForAyah,
  getOrCreateSurahSession,
  HifzBlockSize,
  HifzGlobalSettings,
  HifzMaskMode,
  HifzSurahSession,
  loadHifzStore,
  saveHifzGlobalSettings,
  saveSurahHifzSession,
  splitArabicWordsForHifz,
} from '../utils/hifzSessionStore';

interface QuranMemorizationViewProps {
  profile: UserProfileData;
  initialSurahNumber?: number;
  initialAyahNumber?: number;
  onBack: () => void;
  onOpenSurahInReader?: (surahNumber: number, ayahNumber: number) => void;
}

type HifzTab = 'learn' | 'test' | 'link';
type TestScope = 'previous' | 'cumulative' | 'current' | 'weak';

interface QueueItem {
  ayahNumber: number;
  phase: 'bridge' | 'verse_repeat' | 'block_flow' | 'link_flow';
  repeatIndex: number; // 1-indexed
  repeatTotal: number;
  label: string;
}

const BLOCK_SIZES: HifzBlockSize[] = [3, 5, 7, 10];
const VERSE_REPEATS = [1, 2, 3, 5, 7, 10];
const BLOCK_REPEATS = [1, 2, 3, 5];
const ECHO_PAUSES = [0, 2, 4, 6];
const SPEEDS = [0.75, 0.85, 1, 1.15];

export const QuranMemorizationView: React.FC<QuranMemorizationViewProps> = ({
  profile,
  initialSurahNumber,
  initialAyahNumber,
  onBack,
  onOpenSurahInReader,
}) => {
  const initialStore = useMemo(() => loadHifzStore(), []);

  const [settings, setSettings] = useState<HifzGlobalSettings>(() => {
    if (initialStore.settings.reciterId) return initialStore.settings;
    return { ...initialStore.settings, reciterId: profile.preferredReciter || 'husary_muallim' };
  });

  const [surahNumber, setSurahNumber] = useState<number>(() => {
    if (initialSurahNumber && initialSurahNumber >= 1 && initialSurahNumber <= 114) {
      return initialSurahNumber;
    }
    return initialStore.settings.activeSurahNumber || profile.lastRead?.surahNumber || 1;
  });

  const isOnline = useOnlineStatus();
  const [surahDetail, setSurahDetail] = useState<SurahDetail | null>(null);
  const [isLoadingSurah, setIsLoadingSurah] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  // Offline Surah audio pack state
  const [audioCacheStatus, setAudioCacheStatus] = useState<SurahAudioCacheStatus>({
    cached: 0,
    total: 1,
    isComplete: false,
  });
  const [isDownloadingPack, setIsDownloadingPack] = useState<boolean>(false);
  const [usingOfflineVoice, setUsingOfflineVoice] = useState<boolean>(false);
  const downloadAbortRef = useRef<AbortController | null>(null);

  const [sessionMap, setSessionMap] = useState<Record<number, HifzSurahSession>>(
    () => initialStore.sessions
  );

  // Active UI views/panels
  const [activeTab, setActiveTab] = useState<HifzTab>('learn');
  const [isSurahPickerOpen, setIsSurahPickerOpen] = useState<boolean>(false);
  const [surahSearch, setSurahSearch] = useState<string>('');
  const [surahFilter, setSurahFilter] = useState<'all' | 'juz30' | 'progress' | 'mastered'>('all');
  const [isSettingsDrawerOpen, setIsSettingsDrawerOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [showAllBlocksGrid, setShowAllBlocksGrid] = useState<boolean>(false);

  // Learn mode script visibility
  const [learnMaskMode, setLearnMaskMode] = useState<HifzMaskMode>('full');
  const [showTranslationInLearn, setShowTranslationInLearn] = useState<boolean>(true);

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const echoTimerRef = useRef<number | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);
  const shouldPlayNextRef = useRef<boolean>(false);

  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [queueIndex, setQueueIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isAudioLoading, setIsAudioLoading] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [echoSecondsLeft, setEchoSecondsLeft] = useState<number>(0);
  const [cycleFinished, setCycleFinished] = useState<boolean>(false);
  const [previewPlayingAyah, setPreviewPlayingAyah] = useState<number | null>(null);

  // Test mode state
  const [testScope, setTestScope] = useState<TestScope>('previous');
  const [testMaskMode, setTestMaskMode] = useState<HifzMaskMode>('first_word');
  const [revealedWordCounts, setRevealedWordCounts] = useState<Record<number, number>>({});
  const [revealedFullAyahs, setRevealedFullAyahs] = useState<Record<number, boolean>>({});
  const [testGrades, setTestGrades] = useState<Record<number, 'pass' | 'miss'>>({});

  // Mastered banner feedback
  const [justMasteredBlock, setJustMasteredBlock] = useState<{
    fromAyah: number;
    toAyah: number;
    nextFromAyah?: number;
    nextToAyah?: number;
    surahComplete: boolean;
  } | null>(null);

  const surahMeta = useMemo(
    () => ALL_SURAHS.find((s) => s.number === surahNumber) || ALL_SURAHS[0],
    [surahNumber]
  );

  // Current Surah session (auto-initialized)
  const session: HifzSurahSession = useMemo(() => {
    const existing = sessionMap[surahNumber];
    if (existing) {
      const blocks = buildSurahBlocks(surahMeta.numberOfAyahs, existing.blockSize);
      return {
        ...existing,
        currentBlockIndex: Math.max(0, Math.min(existing.currentBlockIndex, blocks.length - 1)),
        weakAyahs: existing.weakAyahs || {},
      };
    }
    const startIdx =
      initialAyahNumber && surahNumber === initialSurahNumber
        ? findBlockIndexForAyah(initialAyahNumber, surahMeta.numberOfAyahs, settings.blockSize)
        : 0;
    return {
      surahNumber,
      blockSize: settings.blockSize,
      currentBlockIndex: startIdx,
      masteredBlocks: [],
      weakAyahs: {},
      lastStudiedAt: new Date().toISOString(),
    };
  }, [sessionMap, surahNumber, surahMeta.numberOfAyahs, settings.blockSize, initialAyahNumber, initialSurahNumber]);

  const blocks = useMemo(
    () => buildSurahBlocks(surahMeta.numberOfAyahs, session.blockSize),
    [surahMeta.numberOfAyahs, session.blockSize]
  );
  const currentBlock = blocks[session.currentBlockIndex] || blocks[0];
  const previousBlock = session.currentBlockIndex > 0 ? blocks[session.currentBlockIndex - 1] : null;
  const nextBlock =
    session.currentBlockIndex < blocks.length - 1 ? blocks[session.currentBlockIndex + 1] : null;

  const masteredAyahCount = useMemo(
    () => computeMasteredAyahCount(session, surahMeta.numberOfAyahs),
    [session, surahMeta.numberOfAyahs]
  );
  const surahProgressPct = Math.round(
    (masteredAyahCount / Math.max(1, surahMeta.numberOfAyahs)) * 100
  );

  // Stop audio helper (stops both HTML audio and offline TTS engine)
  const stopAudio = useCallback(() => {
    shouldPlayNextRef.current = false;
    if (echoTimerRef.current !== null) {
      window.clearInterval(echoTimerRef.current);
      echoTimerRef.current = null;
    }
    offlineSpeech.stop();
    setUsingOfflineVoice(false);
    setEchoSecondsLeft(0);
    setIsPlaying(false);
    setIsAudioLoading(false);
    setPreviewPlayingAyah(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      downloadAbortRef.current?.abort();
      offlineSpeech.stop();
      if (echoTimerRef.current !== null) window.clearInterval(echoTimerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
        activeBlobUrlRef.current = null;
      }
    };
  }, []);

  // Check local offline audio pack status for this Surah + reciter
  useEffect(() => {
    let cancelled = false;
    getSurahReciterAudioCacheStatus(surahNumber, surahMeta.numberOfAyahs, settings.reciterId).then(
      (st) => {
        if (!cancelled) setAudioCacheStatus(st);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [surahNumber, surahMeta.numberOfAyahs, settings.reciterId]);

  // One-tap Save Surah Audio Offline handler
  const handleToggleDownloadSurahAudio = async () => {
    if (isDownloadingPack) {
      downloadAbortRef.current?.abort();
      downloadAbortRef.current = null;
      setIsDownloadingPack(false);
      return;
    }
    if (!isOnline) return;
    const ctrl = new AbortController();
    downloadAbortRef.current = ctrl;
    setIsDownloadingPack(true);
    setAudioError(null);
    try {
      const result = await cacheSurahHifzAudio(
        surahNumber,
        surahMeta.numberOfAyahs,
        settings.reciterId,
        (cached, total) => setAudioCacheStatus({ cached, total, isComplete: cached >= total }),
        ctrl.signal
      );
      setAudioCacheStatus(result);
    } finally {
      if (downloadAbortRef.current === ctrl) {
        downloadAbortRef.current = null;
      }
      setIsDownloadingPack(false);
    }
  };

  // Load full Surah text (IndexedDB -> local precached JSON -> bundled core)
  useEffect(() => {
    let cancelled = false;
    stopAudio();
    setIsLoadingSurah(true);
    setLoadError(null);
    setCycleFinished(false);
    setJustMasteredBlock(null);
    setShowAllBlocksGrid(false);
    setTestGrades({});
    setRevealedWordCounts({});
    setRevealedFullAyahs({});

    fetchSurahDetail(surahNumber)
      .then((detail) => {
        if (cancelled) return;
        setSurahDetail(detail);
        setIsLoadingSurah(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError('Could not load this Surah offline. Please retry.');
        setIsLoadingSurah(false);
      });

    return () => {
      cancelled = true;
    };
  }, [surahNumber, reloadTick, stopAudio]);

  // Adjust default test scope when switching blocks
  useEffect(() => {
    if (previousBlock) {
      setTestScope('previous');
    } else {
      setTestScope('current');
    }
    setTestGrades({});
    setRevealedWordCounts({});
    setRevealedFullAyahs({});
    setCycleFinished(false);
    setQueue([]);
    setQueueIndex(0);
    stopAudio();
  }, [session.currentBlockIndex, session.blockSize, surahNumber, previousBlock?.index, stopAudio]);

  // Persist helper
  const updateSession = useCallback(
    (updater: (prev: HifzSurahSession) => HifzSurahSession, settingsUpdates?: Partial<HifzGlobalSettings>) => {
      const store = loadHifzStore();
      const base = getOrCreateSurahSession(store, surahNumber, surahMeta.numberOfAyahs, settings.blockSize);
      const next = updater(base);
      const saved = saveSurahHifzSession(surahNumber, next, surahMeta.numberOfAyahs, settingsUpdates);
      setSessionMap(saved.sessions);
      if (settingsUpdates) {
        setSettings(saved.settings);
      }
    },
    [surahNumber, surahMeta.numberOfAyahs, settings.blockSize]
  );

  const updateGlobalSettings = useCallback((updates: Partial<HifzGlobalSettings>) => {
    const next = saveHifzGlobalSettings(updates);
    setSettings(next);
    if (audioRef.current && updates.playbackSpeed) {
      audioRef.current.playbackRate = updates.playbackSpeed;
    }
  }, []);

  const handleChangeBlockSize = (newSize: HifzBlockSize) => {
    stopAudio();
    updateSession(
      (prev) => {
        const currentStartAyah = buildSurahBlocks(surahMeta.numberOfAyahs, prev.blockSize)[
          prev.currentBlockIndex
        ]?.fromAyah || 1;
        const newIdx = findBlockIndexForAyah(currentStartAyah, surahMeta.numberOfAyahs, newSize);
        return {
          ...prev,
          blockSize: newSize,
          currentBlockIndex: newIdx,
          masteredBlocks: [],
        };
      },
      { blockSize: newSize }
    );
  };

  // Ayah lookup helpers
  const ayahByNumber = useMemo(() => {
    const map = new Map<number, Ayah>();
    surahDetail?.ayahs.forEach((a) => map.set(a.numberInSurah, a));
    return map;
  }, [surahDetail]);

  const currentBlockAyahs = useMemo(() => {
    const list: Ayah[] = [];
    for (let i = currentBlock.fromAyah; i <= currentBlock.toAyah; i++) {
      const a = ayahByNumber.get(i);
      if (a) list.push(a);
    }
    return list;
  }, [currentBlock, ayahByNumber]);

  const weakAyahNumbers = useMemo(
    () =>
      Object.entries(session.weakAyahs || {})
        .filter(([, count]) => count > 0)
        .map(([num]) => Number(num))
        .filter((n) => n >= 1 && n <= surahMeta.numberOfAyahs)
        .sort((a, b) => a - b),
    [session.weakAyahs, surahMeta.numberOfAyahs]
  );

  const testAyahs = useMemo(() => {
    if (!surahDetail) return [];
    if (testScope === 'previous' && previousBlock) {
      return surahDetail.ayahs.filter(
        (a) => a.numberInSurah >= previousBlock.fromAyah && a.numberInSurah <= previousBlock.toAyah
      );
    }
    if (testScope === 'cumulative') {
      return surahDetail.ayahs.filter((a) => a.numberInSurah <= currentBlock.toAyah);
    }
    if (testScope === 'weak') {
      return surahDetail.ayahs.filter((a) => weakAyahNumbers.includes(a.numberInSurah));
    }
    return currentBlockAyahs;
  }, [surahDetail, testScope, previousBlock, currentBlock, currentBlockAyahs, weakAyahNumbers]);

  // Build playback queue for Learn or Link mode
  const buildLearnQueue = useCallback((): QueueItem[] => {
    const items: QueueItem[] = [];
    if (settings.linkPreviousAyah && previousBlock) {
      items.push({
        ayahNumber: previousBlock.toAyah,
        phase: 'bridge',
        repeatIndex: 1,
        repeatTotal: 1,
        label: `Bridge from Verse ${previousBlock.toAyah}`,
      });
    }
    for (let a = currentBlock.fromAyah; a <= currentBlock.toAyah; a++) {
      for (let r = 1; r <= settings.repeatPerAyah; r++) {
        items.push({
          ayahNumber: a,
          phase: 'verse_repeat',
          repeatIndex: r,
          repeatTotal: settings.repeatPerAyah,
          label: `Verse ${a} · Repeat ${r} of ${settings.repeatPerAyah}`,
        });
      }
    }
    for (let br = 1; br <= settings.blockRepeatCount; br++) {
      for (let a = currentBlock.fromAyah; a <= currentBlock.toAyah; a++) {
        items.push({
          ayahNumber: a,
          phase: 'block_flow',
          repeatIndex: br,
          repeatTotal: settings.blockRepeatCount,
          label: `Connected flow ${br}/${settings.blockRepeatCount} · Verse ${a}`,
        });
      }
    }
    return items;
  }, [settings.linkPreviousAyah, settings.repeatPerAyah, settings.blockRepeatCount, previousBlock, currentBlock]);

  const buildLinkQueue = useCallback((): QueueItem[] => {
    const items: QueueItem[] = [];
    const startAyah = previousBlock ? previousBlock.fromAyah : currentBlock.fromAyah;
    const endAyah = currentBlock.toAyah;
    for (let a = startAyah; a <= endAyah; a++) {
      items.push({
        ayahNumber: a,
        phase: 'link_flow',
        repeatIndex: 1,
        repeatTotal: 1,
        label: `Combined run · Verse ${a} (${startAyah}–${endAyah})`,
      });
    }
    return items;
  }, [previousBlock, currentBlock]);

  // Helper to advance queue after a verse finishes (shared by MP3 and offline voice fallback)
  const advanceAfterVerse = useCallback(
    (items: QueueItem[], idx: number) => {
      if (!shouldPlayNextRef.current) return;
      const item = items[idx];
      const hasNext = idx + 1 < items.length;
      if (!hasNext) {
        setIsPlaying(false);
        setUsingOfflineVoice(false);
        setCycleFinished(true);
        return;
      }
      const pauseSec =
        item.phase === 'verse_repeat' ? settings.echoPauseSeconds : item.phase === 'bridge' ? 1 : 0;
      if (pauseSec > 0) {
        setEchoSecondsLeft(pauseSec);
        let remaining = pauseSec;
        if (echoTimerRef.current !== null) window.clearInterval(echoTimerRef.current);
        echoTimerRef.current = window.setInterval(() => {
          remaining -= 1;
          if (!shouldPlayNextRef.current) {
            if (echoTimerRef.current !== null) window.clearInterval(echoTimerRef.current);
            echoTimerRef.current = null;
            setEchoSecondsLeft(0);
            return;
          }
          if (remaining <= 0) {
            if (echoTimerRef.current !== null) window.clearInterval(echoTimerRef.current);
            echoTimerRef.current = null;
            setEchoSecondsLeft(0);
            playQueueItemRef.current(items, idx + 1);
          } else {
            setEchoSecondsLeft(remaining);
          }
        }, 1000);
      } else {
        playQueueItemRef.current(items, idx + 1);
      }
    },
    [settings.echoPauseSeconds]
  );

  // Core audio playback function for a single queue item (offline-first with on-device Arabic TTS fallback)
  const playQueueItemRef = useRef<(items: QueueItem[], idx: number) => void>(() => {});

  const playQueueItem = useCallback(
    async (items: QueueItem[], idx: number) => {
      if (idx < 0 || idx >= items.length) {
        setIsPlaying(false);
        setUsingOfflineVoice(false);
        setCycleFinished(true);
        return;
      }
      const item = items[idx];
      setQueueIndex(idx);
      setAudioError(null);
      setIsAudioLoading(true);
      setEchoSecondsLeft(0);
      setPreviewPlayingAyah(null);
      offlineSpeech.stop();

      const fallbackToOfflineVoice = () => {
        const arabicText = ayahByNumber.get(item.ayahNumber)?.textArabic || '';
        setIsAudioLoading(false);
        setIsPlaying(true);
        setUsingOfflineVoice(true);
        offlineSpeech.start(arabicText, settings.playbackSpeed, {
          language: 'ar',
          onProgress: () => {},
          onEnded: () => advanceAfterVerse(items, idx),
        });
      };

      try {
        const url = getAyahAudioUrlForLanguage(
          surahNumber,
          item.ayahNumber,
          'ar',
          settings.reciterId
        );

        // 1. Check local CacheStorage first (zero network latency & 100% offline)
        const localOnlyUrl = await getLocalOnlyCachedAudioUrl(url);
        const offline = typeof navigator !== 'undefined' && !navigator.onLine;

        if (!localOnlyUrl && offline) {
          fallbackToOfflineVoice();
          return;
        }

        const resolvedUrl = localOnlyUrl || (await getCachedAudioUrl(url));
        if (!audioRef.current) {
          audioRef.current = new Audio();
        }
        const audio = audioRef.current;

        if (activeBlobUrlRef.current && activeBlobUrlRef.current.startsWith('blob:')) {
          URL.revokeObjectURL(activeBlobUrlRef.current);
        }
        activeBlobUrlRef.current = resolvedUrl.startsWith('blob:') ? resolvedUrl : null;

        audio.src = resolvedUrl;
        audio.playbackRate = settings.playbackSpeed;
        setUsingOfflineVoice(false);

        audio.onended = () => advanceAfterVerse(items, idx);

        audio.onerror = () => {
          if (shouldPlayNextRef.current) {
            fallbackToOfflineVoice();
          }
        };

        await audio.play();
        setIsAudioLoading(false);
        setIsPlaying(true);
      } catch {
        if (shouldPlayNextRef.current) {
          fallbackToOfflineVoice();
        } else {
          setIsAudioLoading(false);
          setIsPlaying(false);
        }
      }
    },
    [surahNumber, settings.reciterId, settings.playbackSpeed, ayahByNumber, advanceAfterVerse]
  );

  playQueueItemRef.current = playQueueItem;

  // One-tap single verse audio hint / preview (offline-first + Arabic TTS fallback)
  const playSingleAyahPreview = useCallback(
    async (ayahNumber: number) => {
      if (previewPlayingAyah === ayahNumber) {
        stopAudio();
        return;
      }
      stopAudio();
      setAudioError(null);
      setPreviewPlayingAyah(ayahNumber);
      setIsAudioLoading(true);

      const fallbackPreview = () => {
        const arabicText = ayahByNumber.get(ayahNumber)?.textArabic || '';
        setIsAudioLoading(false);
        setUsingOfflineVoice(true);
        offlineSpeech.start(arabicText, settings.playbackSpeed, {
          language: 'ar',
          onProgress: () => {},
          onEnded: () => {
            setPreviewPlayingAyah(null);
            setUsingOfflineVoice(false);
          },
        });
      };

      try {
        const url = getAyahAudioUrlForLanguage(surahNumber, ayahNumber, 'ar', settings.reciterId);
        const localOnlyUrl = await getLocalOnlyCachedAudioUrl(url);
        const offline = typeof navigator !== 'undefined' && !navigator.onLine;
        if (!localOnlyUrl && offline) {
          fallbackPreview();
          return;
        }
        const resolvedUrl = localOnlyUrl || (await getCachedAudioUrl(url));
        if (!audioRef.current) audioRef.current = new Audio();
        const audio = audioRef.current;
        if (activeBlobUrlRef.current && activeBlobUrlRef.current.startsWith('blob:')) {
          URL.revokeObjectURL(activeBlobUrlRef.current);
        }
        activeBlobUrlRef.current = resolvedUrl.startsWith('blob:') ? resolvedUrl : null;
        audio.src = resolvedUrl;
        audio.playbackRate = settings.playbackSpeed;
        setUsingOfflineVoice(false);
        audio.onended = () => {
          setPreviewPlayingAyah(null);
          setIsAudioLoading(false);
        };
        audio.onerror = () => {
          fallbackPreview();
        };
        await audio.play();
        setIsAudioLoading(false);
      } catch {
        fallbackPreview();
      }
    },
    [previewPlayingAyah, stopAudio, surahNumber, settings.reciterId, settings.playbackSpeed, ayahByNumber]
  );

  const handleToggleLearnPlay = (mode: 'learn' | 'link' = 'learn') => {
    if (isPlaying || echoSecondsLeft > 0) {
      stopAudio();
      return;
    }
    setCycleFinished(false);
    shouldPlayNextRef.current = true;

    const currentItems =
      queue.length > 0 && !cycleFinished && ((mode === 'link') === (queue[0]?.phase === 'link_flow'))
        ? queue
        : mode === 'link'
        ? buildLinkQueue()
        : buildLearnQueue();

    const startIdx = queue.length > 0 && currentItems === queue && queueIndex < queue.length ? queueIndex : 0;
    setQueue(currentItems);
    void playQueueItem(currentItems, startIdx);
  };

  const handleRestartCycle = (mode: 'learn' | 'link' = 'learn') => {
    stopAudio();
    const fresh = mode === 'link' ? buildLinkQueue() : buildLearnQueue();
    setQueue(fresh);
    setQueueIndex(0);
    setCycleFinished(false);
    shouldPlayNextRef.current = true;
    void playQueueItem(fresh, 0);
  };

  const handleSkipQueue = (delta: number) => {
    if (queue.length === 0) return;
    if (echoTimerRef.current !== null) {
      window.clearInterval(echoTimerRef.current);
      echoTimerRef.current = null;
      setEchoSecondsLeft(0);
    }
    const nextIdx = Math.max(0, Math.min(queue.length - 1, queueIndex + delta));
    shouldPlayNextRef.current = true;
    void playQueueItem(queue, nextIdx);
  };

  const handleJumpToAyahInQueue = (ayahNumber: number) => {
    const fresh = queue.length > 0 ? queue : buildLearnQueue();
    const targetIdx = fresh.findIndex((item) => item.ayahNumber === ayahNumber && item.phase === 'verse_repeat');
    const resolvedIdx = targetIdx >= 0 ? targetIdx : 0;
    setQueue(fresh);
    setCycleFinished(false);
    shouldPlayNextRef.current = true;
    void playQueueItem(fresh, resolvedIdx);
  };

  const activeQueueItem = queue[queueIndex] || null;
  const activePlayingAyah =
    previewPlayingAyah || (isPlaying || echoSecondsLeft > 0 ? activeQueueItem?.ayahNumber : null) || null;

  // Test grading handlers
  const handleGradeAyah = (ayahNumber: number, grade: 'pass' | 'miss') => {
    setTestGrades((prev) => ({ ...prev, [ayahNumber]: grade }));
    updateSession((prev) => {
      const nextWeak = { ...(prev.weakAyahs || {}) };
      if (grade === 'miss') {
        nextWeak[ayahNumber] = (nextWeak[ayahNumber] || 0) + 1;
      } else if (nextWeak[ayahNumber]) {
        const decremented = nextWeak[ayahNumber] - 1;
        if (decremented <= 0) delete nextWeak[ayahNumber];
        else nextWeak[ayahNumber] = decremented;
      }
      return { ...prev, weakAyahs: nextWeak };
    });
  };

  const testPassedCount = testAyahs.filter((a) => testGrades[a.numberInSurah] === 'pass').length;
  const testMissedCount = testAyahs.filter((a) => testGrades[a.numberInSurah] === 'miss').length;
  const testGradedCount = testPassedCount + testMissedCount;

  const handleSaveTestScore = () => {
    if (testGradedCount === 0) return;
    updateSession((prev) => ({
      ...prev,
      lastPassedTestScore: {
        blockIndex: session.currentBlockIndex,
        passed: testPassedCount,
        total: testAyahs.length,
        scope: testScope,
        dateISO: new Date().toISOString().slice(0, 10),
      },
    }));
  };

  const handleMarkCurrentBlockMastered = () => {
    stopAudio();
    const isLast = !nextBlock;
    updateSession((prev) => {
      const masteredSet = new Set(prev.masteredBlocks);
      masteredSet.add(prev.currentBlockIndex);
      return {
        ...prev,
        masteredBlocks: Array.from(masteredSet).sort((a, b) => a - b),
      };
    });
    setJustMasteredBlock({
      fromAyah: currentBlock.fromAyah,
      toAyah: currentBlock.toAyah,
      nextFromAyah: nextBlock?.fromAyah,
      nextToAyah: nextBlock?.toAyah,
      surahComplete: isLast,
    });
  };

  const handleAdvanceToNextBlock = () => {
    if (!nextBlock) return;
    setJustMasteredBlock(null);
    updateSession((prev) => ({
      ...prev,
      currentBlockIndex: prev.currentBlockIndex + 1,
    }));
    setActiveTab('learn');
  };

  const handleAdvanceToNextSurah = () => {
    setJustMasteredBlock(null);
    const nextNum = surahNumber >= 114 ? 1 : surahNumber + 1;
    setSurahNumber(nextNum);
    setActiveTab('learn');
  };

  // Word-by-word reveal for Test tab
  const handleRevealNextWord = (ayahNumber: number, totalWords: number) => {
    setRevealedWordCounts((prev) => {
      const current = prev[ayahNumber] ?? (testMaskMode === 'first_word' ? 1 : 0);
      const next = Math.min(totalWords, current + 1);
      return { ...prev, [ayahNumber]: next };
    });
  };

  const handleToggleRevealFull = (ayahNumber: number) => {
    setRevealedFullAyahs((prev) => ({ ...prev, [ayahNumber]: !prev[ayahNumber] }));
  };

  // Filtered Surahs for Surah Browser
  const filteredSurahs = useMemo(() => {
    const q = surahSearch.trim().toLowerCase();
    return ALL_SURAHS.filter((s) => {
      if (surahFilter === 'juz30' && s.number < 78) return false;
      const sSess = sessionMap[s.number];
      const mCount = computeMasteredAyahCount(sSess, s.numberOfAyahs);
      if (surahFilter === 'progress' && (mCount === 0 || mCount >= s.numberOfAyahs)) return false;
      if (surahFilter === 'mastered' && mCount < s.numberOfAyahs) return false;
      if (!q) return true;
      return (
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameArabic.includes(q) ||
        String(s.number).includes(q) ||
        (s.englishTranslation || '').toLowerCase().includes(q)
      );
    });
  }, [surahSearch, surahFilter, sessionMap]);

  const activeReciterName =
    ARABIC_RECITERS.find((r) => r.id === settings.reciterId)?.name || 'Al-Husary (Muallim Clarity)';

  const renderArabicText = (arabic: string, ayahNum: number, mask: HifzMaskMode, allowWordReveal = false) => {
    const words = splitArabicWordsForHifz(arabic);
    const isForceFull = revealedFullAyahs[ayahNum];
    if (mask === 'full' || isForceFull) {
      return (
        <p
          dir="rtl"
          className="font-quran text-[24px] sm:text-[28px] leading-[2.3] text-[var(--paper-ink)] text-right select-text break-words max-w-full"
        >
          <HighlightedArabicText text={arabic} />{' '}
          <span className="inline-block text-[var(--gold-fard)] font-cinzel text-sm align-middle mr-1">
            ۝ {ayahNum}
          </span>
        </p>
      );
    }

    const visibleCount = revealedWordCounts[ayahNum] ?? (mask === 'first_word' ? 1 : 0);
    return (
      <div className="space-y-2.5 max-w-full overflow-hidden">
        <p
          dir="rtl"
          className="font-quran text-[24px] sm:text-[28px] leading-[2.35] text-[var(--paper-ink)] text-right break-words max-w-full"
        >
          {words.map((word, idx) => {
            const shown = idx < visibleCount;
            const tone = shown ? getArabicWordTone(word) : null;
            return (
              <React.Fragment key={`${ayahNum}-${idx}`}>
                {shown ? (
                  <span className={tone ? `${ARABIC_TONE_CLASS_MAP[tone]} inline` : 'text-[var(--paper-ink)]'}>
                    {word}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="inline-block mx-0.5 align-middle h-[0.72em] rounded-md bg-black/[0.08] dark:bg-white/[0.12] select-none max-w-full"
                    style={{ width: `${Math.max(2.2, Math.min(4.8, word.length * 0.55))}ch` }}
                  />
                )}{' '}
              </React.Fragment>
            );
          })}
          <span className="inline-block text-[var(--gold-fard)] font-cinzel text-sm align-middle mr-1">
            ۝ {ayahNum}
          </span>
        </p>

        {allowWordReveal && (
          <div className="flex flex-wrap items-center justify-end gap-2 text-[11.5px] font-medium">
            {visibleCount < words.length && (
              <button
                type="button"
                onClick={() => handleRevealNextWord(ayahNum, words.length)}
                className="min-h-[36px] px-2.5 rounded-lg text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                Reveal next word ({visibleCount}/{words.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => handleToggleRevealFull(ayahNum)}
              className="min-h-[36px] px-2.5 rounded-lg text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            >
              Show full verse
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col w-full h-full paper-canvas text-[var(--paper-ink)] overflow-hidden">
      {/* Compact Sticky Top Bar */}
      <header className="shrink-0 px-4 sm:px-6 h-14 border-b border-[var(--paper-border)] flex items-center justify-between gap-2 paper-canvas">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopAudio();
              onBack();
            }}
            className="min-h-[44px] min-w-[44px] -ml-2 rounded-xl flex items-center justify-center text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5 stroke-[1.75]" />
          </button>
          <div className="min-w-0">
            <h1 className="text-[15px] font-semibold font-cinzel truncate leading-tight">
              Memorize Qur’an
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setIsGuideOpen(true)}
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            title="Hifz Method Guide & Tips"
            aria-label="Hifz Guide"
          >
            <HelpCircle className="w-[18px] h-[18px] stroke-[1.75]" />
          </button>
          <button
            type="button"
            onClick={() => setIsSettingsDrawerOpen(true)}
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            title="Repeat, Speed & Reciter Settings"
            aria-label="Memorization settings"
          >
            <SlidersHorizontal className="w-[18px] h-[18px] stroke-[1.75]" />
          </button>
        </div>
      </header>

      {/* Main Scrollable Content (Strict Zero Horizontal Overflow) */}
      <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden scroll-smooth-touch">
        <div className="w-full max-w-3xl mx-auto min-w-0 px-4 sm:px-6 py-5 pb-28 space-y-6">
          {/* Surah Header Selector + Progress */}
          <section className="space-y-3.5 pb-5 border-b border-[var(--paper-border)]">
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setIsSurahPickerOpen(true)}
                className="group text-left min-w-0 space-y-1 hover:opacity-85 transition-opacity"
              >
                <div className="flex items-center gap-2 text-xs text-[var(--paper-muted)] tabular-nums">
                  <span>Surah {surahMeta.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{surahMeta.numberOfAyahs} verses</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--paper-ink)] font-medium">Switch Surah</span>
                  <ChevronRight className="w-3.5 h-3.5 stroke-[1.75] text-[var(--paper-muted)] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h2 className="text-[22px] sm:text-[26px] font-semibold font-cinzel tracking-tight leading-tight">
                    {surahMeta.nameEnglish}
                  </h2>
                  <span className="font-quran text-xl text-[var(--paper-muted)]">
                    {surahMeta.nameArabic}
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleDownloadSurahAudio}
                  disabled={!isOnline && !isDownloadingPack && !audioCacheStatus.isComplete}
                  className={`shrink-0 min-h-[40px] px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    audioCacheStatus.isComplete
                      ? 'text-[var(--gold-fard)]'
                      : isDownloadingPack
                      ? 'bg-[var(--gold-fard-soft)] text-[var(--paper-ink)]'
                      : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-50'
                  }`}
                  title={
                    audioCacheStatus.isComplete
                      ? 'All verses of this Surah are saved offline'
                      : isDownloadingPack
                      ? 'Tap to stop saving offline'
                      : 'Save this Surah reciter audio for 100% offline memorization'
                  }
                >
                  {isDownloadingPack ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span className="tabular-nums">
                        {audioCacheStatus.cached}/{audioCacheStatus.total}
                      </span>
                    </>
                  ) : audioCacheStatus.isComplete ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[2.25]" />
                      <span className="hidden sm:inline">Offline ready</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 stroke-[1.75]" />
                      <span className="hidden sm:inline">
                        {audioCacheStatus.cached > 0
                          ? `Save (${audioCacheStatus.cached}/${audioCacheStatus.total})`
                          : 'Save offline'}
                      </span>
                    </>
                  )}
                </button>

                {onOpenSurahInReader && (
                  <button
                    type="button"
                    onClick={() => {
                      stopAudio();
                      onOpenSurahInReader(surahNumber, currentBlock.fromAyah);
                    }}
                    className="shrink-0 min-h-[40px] px-3 rounded-xl text-xs font-medium text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5 stroke-[1.75]" />
                    <span>Read</span>
                  </button>
                )}
              </div>
            </div>

            {!isOnline && (
              <div className="flex items-center gap-2 text-xs text-[var(--paper-muted)]">
                <WifiOff className="w-3.5 h-3.5 stroke-[1.75] shrink-0" />
                <span>
                  Offline mode · Surah text &amp; Tafsir are local
                  {audioCacheStatus.isComplete
                    ? ' · Saved reciter MP3s ready'
                    : usingOfflineVoice
                    ? ' · Using on-device Arabic voice'
                    : audioCacheStatus.cached > 0
                    ? ` · ${audioCacheStatus.cached}/${audioCacheStatus.total} MP3s saved, voice fallback ready`
                    : ' · On-device Arabic voice ready'}
                </span>
              </div>
            )}

            {/* Clean Hairline Surah Progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs tabular-nums text-[var(--paper-muted)]">
                <span>
                  {session.masteredBlocks.length} of {blocks.length} blocks mastered · {masteredAyahCount} of {surahMeta.numberOfAyahs} verses
                </span>
                <span className="font-medium text-[var(--paper-ink)]">{surahProgressPct}%</span>
              </div>
              <div className="h-[3px] w-full bg-black/[0.08] dark:bg-white/[0.1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--gold-fard)] rounded-full transition-all duration-300"
                  style={{ width: `${surahProgressPct}%` }}
                />
              </div>
            </div>

            {/* Block Size Selector + Block Timeline */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs text-[var(--paper-muted)]">
                  Verses per block
                </span>
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06]">
                  {BLOCK_SIZES.map((size) => {
                    const active = session.blockSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleChangeBlockSize(size)}
                        className={`min-h-[32px] px-2.5 rounded-md text-xs font-medium tabular-nums transition-colors ${
                          active
                            ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                            : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Zero-Horizontal-Scroll Block Stepper & Responsive Grid */}
              {(() => {
                const useCompactWindow = blocks.length > 8 && !showAllBlocksGrid;
                const windowStart = Math.max(
                  0,
                  Math.min(blocks.length - 4, session.currentBlockIndex - 1)
                );
                const visibleBlocks = useCompactWindow
                  ? blocks.slice(windowStart, windowStart + 4)
                  : blocks;
                return (
                  <div className="space-y-2">
                    {blocks.length > 1 && (
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1 min-w-0">
                          <button
                            type="button"
                            disabled={session.currentBlockIndex <= 0}
                            onClick={() => {
                              setJustMasteredBlock(null);
                              updateSession((prev) => ({
                                ...prev,
                                currentBlockIndex: Math.max(0, prev.currentBlockIndex - 1),
                              }));
                            }}
                            className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)] disabled:opacity-30 transition-colors"
                            aria-label="Previous block"
                          >
                            <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
                          </button>
                          <span className="px-1.5 font-medium tabular-nums text-[var(--paper-ink)] truncate">
                            Block {session.currentBlockIndex + 1} of {blocks.length}
                          </span>
                          <button
                            type="button"
                            disabled={session.currentBlockIndex >= blocks.length - 1}
                            onClick={() => {
                              setJustMasteredBlock(null);
                              updateSession((prev) => ({
                                ...prev,
                                currentBlockIndex: Math.min(blocks.length - 1, prev.currentBlockIndex + 1),
                              }));
                            }}
                            className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)] disabled:opacity-30 transition-colors"
                            aria-label="Next block"
                          >
                            <ChevronRight className="w-4 h-4 stroke-[1.75]" />
                          </button>
                        </div>

                        {blocks.length > 8 && (
                          <button
                            type="button"
                            onClick={() => setShowAllBlocksGrid((v) => !v)}
                            className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-[var(--paper-ink)] bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] transition-colors shrink-0"
                          >
                            {showAllBlocksGrid ? 'Compact view' : `All ${blocks.length} blocks`}
                          </button>
                        )}
                      </div>
                    )}

                    <div
                      className={`grid gap-1.5 ${
                        useCompactWindow
                          ? 'grid-cols-2 sm:grid-cols-4'
                          : 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6'
                      }`}
                    >
                      {visibleBlocks.map((block) => {
                        const isCurrent = block.index === session.currentBlockIndex;
                        const isMastered = session.masteredBlocks.includes(block.index);
                        return (
                          <button
                            key={block.index}
                            type="button"
                            onClick={() => {
                              setJustMasteredBlock(null);
                              updateSession((prev) => ({ ...prev, currentBlockIndex: block.index }));
                            }}
                            className={`min-h-[38px] px-2 rounded-xl text-xs font-medium tabular-nums flex items-center justify-center gap-1 transition-colors ${
                              isCurrent
                                ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                                : isMastered
                                ? 'bg-[var(--gold-fard-soft)] text-[var(--paper-ink)]'
                                : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                            }`}
                          >
                            {isMastered && (
                              <Check className="w-3 h-3 stroke-[2.25] text-[var(--gold-fard)] shrink-0" />
                            )}
                            <span>
                              {block.fromAyah}–{block.toAyah}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          </section>

          {/* Block Mastered Completion Banner */}
          {justMasteredBlock && (
            <section className="p-5 rounded-2xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] space-y-3">
              <div className="space-y-1">
                <div className="text-xs font-medium text-[#E8CA68] dark:text-[#8A690A]">
                  {justMasteredBlock.surahComplete ? 'Surah complete' : 'Block mastered'}
                </div>
                <h3 className="text-lg font-semibold font-cinzel leading-snug">
                  {justMasteredBlock.surahComplete
                    ? `MashaAllah — Surah ${surahMeta.nameEnglish} completed`
                    : `Verses ${justMasteredBlock.fromAyah}–${justMasteredBlock.toAyah} locked in`}
                </h3>
                <p className="text-xs opacity-80 leading-relaxed">
                  {justMasteredBlock.surahComplete
                    ? `You have worked through all ${surahMeta.numberOfAyahs} verses. Continue to the next Surah or review weak verses anytime.`
                    : `Next up: memorize verses ${justMasteredBlock.nextFromAyah}–${justMasteredBlock.nextToAyah}, and we will automatically queue verses ${justMasteredBlock.fromAyah}–${justMasteredBlock.toAyah} for recall testing.`}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {justMasteredBlock.surahComplete ? (
                  <button
                    type="button"
                    onClick={handleAdvanceToNextSurah}
                    className="min-h-[44px] px-4 rounded-xl bg-[#C59B27] text-white dark:text-[#15120A] text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <span>Start next Surah</span>
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAdvanceToNextBlock}
                    className="min-h-[44px] px-4 rounded-xl bg-[#C59B27] text-white dark:text-[#15120A] text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <span>
                      Learn verses {justMasteredBlock.nextFromAyah}–{justMasteredBlock.nextToAyah}
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setJustMasteredBlock(null)}
                  className="min-h-[44px] px-3 rounded-xl text-xs font-medium opacity-80 hover:opacity-100"
                >
                  Stay on this block
                </button>
              </div>
            </section>
          )}

          {/* 3-Step Cumulative Workflow Segmented Control (Clean 2-line layout prevents clipping/overflow) */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.06]">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setActiveTab('learn');
              }}
              className={`min-h-[48px] px-1.5 py-1.5 rounded-lg flex flex-col items-center justify-center leading-tight transition-colors ${
                activeTab === 'learn'
                  ? 'bg-[var(--paper-surface)] text-[var(--paper-ink)] shadow-xs'
                  : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
              }`}
            >
              <span className="text-xs font-semibold">1. Learn</span>
              <span className="text-[10.5px] opacity-75 tabular-nums">
                {currentBlock.fromAyah}–{currentBlock.toAyah}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setActiveTab('test');
              }}
              className={`min-h-[48px] px-1.5 py-1.5 rounded-lg flex flex-col items-center justify-center leading-tight transition-colors ${
                activeTab === 'test'
                  ? 'bg-[var(--paper-surface)] text-[var(--paper-ink)] shadow-xs'
                  : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
              }`}
            >
              <span className="text-xs font-semibold">2. Test</span>
              <span className="text-[10.5px] opacity-75 tabular-nums">
                {previousBlock ? `Prev ${previousBlock.fromAyah}–${previousBlock.toAyah}` : 'Recall'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setActiveTab('link');
              }}
              className={`min-h-[48px] px-1.5 py-1.5 rounded-lg flex flex-col items-center justify-center leading-tight transition-colors ${
                activeTab === 'link'
                  ? 'bg-[var(--paper-surface)] text-[var(--paper-ink)] shadow-xs'
                  : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
              }`}
            >
              <span className="text-xs font-semibold">3. Link</span>
              <span className="text-[10.5px] opacity-75">Finish block</span>
            </button>
          </div>

          {/* Loading / Error states */}
          {isLoadingSurah ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-sm text-[var(--paper-muted)]">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Loading Surah {surahMeta.nameEnglish}…</span>
            </div>
          ) : loadError ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-[var(--paper-muted)]">{loadError}</p>
              <button
                type="button"
                onClick={() => setReloadTick((t) => t + 1)}
                className="min-h-[44px] px-4 rounded-xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] text-xs font-medium"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              {/* ============ TAB 1: LEARN (REPEATED RECITATION) ============ */}
              {activeTab === 'learn' && (
                <section className="space-y-5">
                  {/* Playback Summary & Controls */}
                  <div className="pb-4 border-b border-[var(--paper-border)] space-y-4">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-[var(--paper-ink)]">
                          {activeQueueItem && (isPlaying || echoSecondsLeft > 0 || queueIndex > 0)
                            ? activeQueueItem.label
                            : `Block ${currentBlock.index + 1} · Verses ${currentBlock.fromAyah}–${currentBlock.toAyah}`}
                        </div>
                        <div className="text-xs text-[var(--paper-muted)] tabular-nums">
                          {activeReciterName.split(' ')[0]} · {settings.repeatPerAyah}× per verse · {settings.blockRepeatCount}× block flow · {settings.echoPauseSeconds}s pause
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setLearnMaskMode((m) =>
                              m === 'full' ? 'first_word' : m === 'first_word' ? 'hidden' : 'full'
                            )
                          }
                          className="min-h-[38px] px-2.5 rounded-lg text-xs font-medium text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] flex items-center gap-1.5 transition-colors"
                          title="Cycle script visibility"
                        >
                          {learnMaskMode === 'full' ? (
                            <Eye className="w-3.5 h-3.5 stroke-[1.75]" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 stroke-[1.75]" />
                          )}
                          <span>
                            {learnMaskMode === 'full'
                              ? 'Full text'
                              : learnMaskMode === 'first_word'
                              ? 'First words'
                              : 'Hidden'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Echo Pause Live Indicator */}
                    {echoSecondsLeft > 0 && (
                      <div className="py-2.5 px-3.5 rounded-xl bg-[var(--gold-fard-soft)] flex items-center justify-between text-xs">
                        <span className="font-medium text-[var(--paper-ink)]">
                          Your turn — repeat Verse {activeQueueItem?.ayahNumber} aloud
                        </span>
                        <span className="font-semibold tabular-nums text-[var(--gold-fard)]">
                          {echoSecondsLeft}s
                        </span>
                      </div>
                    )}

                    {/* Cycle finished prompt */}
                    {cycleFinished && (
                      <div className="py-3 px-4 rounded-xl bg-[var(--paper-subtle)] flex items-center justify-between gap-3 flex-wrap">
                        <span className="text-xs font-medium text-[var(--paper-ink)]">
                          Repeat cycle finished for verses {currentBlock.fromAyah}–{currentBlock.toAyah}.
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleRestartCycle('learn')}
                            className="min-h-[38px] px-3 rounded-lg text-xs font-medium text-[var(--paper-ink)] hover:bg-black/[0.06] dark:hover:bg-white/[0.08]"
                          >
                            Repeat again
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab('test')}
                            className="min-h-[38px] px-3 rounded-lg bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] text-xs font-medium"
                          >
                            {previousBlock
                              ? `Test previous ${previousBlock.fromAyah}–${previousBlock.toAyah}`
                              : 'Test yourself'}
                          </button>
                        </div>
                      </div>
                    )}

                    {audioError && (
                      <div className="text-xs text-red-700 dark:text-red-300 flex items-center justify-between gap-2">
                        <span>{audioError}</span>
                        <button
                          type="button"
                          onClick={() => handleSkipQueue(1)}
                          className="underline font-medium shrink-0"
                        >
                          Skip
                        </button>
                      </div>
                    )}

                    {/* Primary Transport Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleSkipQueue(-1)}
                          disabled={queue.length === 0 || queueIndex === 0}
                          className="min-h-[44px] min-w-[40px] rounded-xl flex items-center justify-center text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition-colors"
                          aria-label="Previous repeat step"
                        >
                          <SkipBack className="w-4 h-4 stroke-[1.75]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleLearnPlay('learn')}
                          className="min-h-[46px] px-4 rounded-xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] text-sm font-medium flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
                        >
                          {isAudioLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : isPlaying || echoSecondsLeft > 0 ? (
                            <Pause className="w-4 h-4 stroke-[2]" />
                          ) : (
                            <Play className="w-4 h-4 stroke-[2] fill-current" />
                          )}
                          <span>
                            {isPlaying || echoSecondsLeft > 0
                              ? 'Pause'
                              : queue.length > 0 && !cycleFinished && queueIndex > 0
                              ? 'Resume'
                              : 'Start Repeat'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSkipQueue(1)}
                          disabled={queue.length === 0 || queueIndex >= queue.length - 1}
                          className="min-h-[44px] min-w-[40px] rounded-xl flex items-center justify-center text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] disabled:opacity-30 transition-colors"
                          aria-label="Next repeat step"
                        >
                          <SkipForward className="w-4 h-4 stroke-[1.75]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleRestartCycle('learn')}
                          className="min-h-[44px] min-w-[40px] rounded-xl flex items-center justify-center text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
                          title="Restart block cycle"
                          aria-label="Restart block cycle"
                        >
                          <RotateCcw className="w-4 h-4 stroke-[1.75]" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsSettingsDrawerOpen(true)}
                        className="min-h-[40px] px-2.5 rounded-xl text-xs font-medium tabular-nums text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] flex items-center gap-1.5 transition-colors"
                      >
                        <Repeat className="w-3.5 h-3.5 stroke-[1.75]" />
                        <span>{settings.repeatPerAyah}×</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Inline Settings Strip */}
                  <div className="flex items-center justify-between gap-2 flex-wrap text-xs text-[var(--paper-muted)]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span>Repeat each:</span>
                      {[2, 3, 5, 7].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => updateGlobalSettings({ repeatPerAyah: r })}
                          className={`min-h-[30px] px-2 rounded-md tabular-nums font-medium transition-colors ${
                            settings.repeatPerAyah === r
                              ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                              : 'hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[var(--paper-ink)]'
                          }`}
                        >
                          {r}×
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowTranslationInLearn((v) => !v)}
                      className="min-h-[30px] px-2 rounded-md hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[var(--paper-ink)] font-medium transition-colors"
                    >
                      {showTranslationInLearn ? 'Hide meaning' : 'Show meaning'}
                    </button>
                  </div>

                  {/* Verses in Current Block (Open Editorial List) */}
                  <div className="divide-y divide-[var(--paper-border)] border-t border-[var(--paper-border)]">
                    {currentBlockAyahs.map((ayah) => {
                      const isActive = activePlayingAyah === ayah.numberInSurah;
                      const isWeak = Boolean(session.weakAyahs?.[ayah.numberInSurah]);
                      return (
                        <div
                          key={ayah.numberInSurah}
                          className={`py-5 space-y-2.5 transition-colors ${
                            isActive ? 'bg-[var(--gold-fard-soft)]/50 px-3 rounded-xl' : ''
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5 text-[var(--paper-muted)] tabular-nums min-w-0">
                              <span className={isActive ? 'font-semibold text-[var(--paper-ink)]' : ''}>
                                Verse {ayah.numberInSurah}
                              </span>
                              {isActive && activeQueueItem?.phase === 'verse_repeat' && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[var(--gold-fard)] font-medium">
                                    Repeat {activeQueueItem.repeatIndex}/{activeQueueItem.repeatTotal}
                                  </span>
                                </>
                              )}
                              {isWeak && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-amber-700 dark:text-amber-300 font-medium">
                                    Needs practice
                                  </span>
                                </>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => playSingleAyahPreview(ayah.numberInSurah)}
                                className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] flex items-center gap-1.5 transition-colors"
                              >
                                <Volume2 className="w-3.5 h-3.5 stroke-[1.75]" />
                                <span>{previewPlayingAyah === ayah.numberInSurah ? 'Stop' : 'Listen'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleJumpToAyahInQueue(ayah.numberInSurah)}
                                className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
                              >
                                From here
                              </button>
                            </div>
                          </div>

                          {renderArabicText(ayah.textArabic, ayah.numberInSurah, learnMaskMode, learnMaskMode !== 'full')}

                          {showTranslationInLearn && ayah.textEnglish && (
                            <p className="text-[13px] font-book-serif text-[var(--paper-muted)] leading-relaxed break-words">
                              <HighlightedText text={ayah.textEnglish} />
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Smooth Handoff CTA to Step 2 */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        stopAudio();
                        setActiveTab('test');
                      }}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] hover:border-black/25 dark:hover:border-white/25 text-sm font-medium text-[var(--paper-ink)] flex items-center justify-between gap-3 text-left transition-colors"
                    >
                      <span className="min-w-0">
                        {previousBlock
                          ? `Next: Test previous verses (${previousBlock.fromAyah}–${previousBlock.toAyah})`
                          : `Next: Test verses ${currentBlock.fromAyah}–${currentBlock.toAyah} from memory`}
                      </span>
                      <ArrowRight className="w-4 h-4 stroke-[1.75] shrink-0" />
                    </button>
                  </div>
                </section>
              )}

              {/* ============ TAB 2: TEST PREVIOUS / CUMULATIVE RECALL ============ */}
              {activeTab === 'test' && (
                <section className="space-y-5">
                  <div className="pb-4 border-b border-[var(--paper-border)] space-y-3.5">
                    <div className="space-y-1">
                      <h3 className="text-[16px] font-semibold font-cinzel">
                        Recall Test
                      </h3>
                      <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                        Recite aloud from memory before revealing words. Use first-word hints or tap one word at a time when you hesitate.
                      </p>
                    </div>

                    {/* Scope Selector */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {previousBlock && (
                        <button
                          type="button"
                          onClick={() => {
                            setTestScope('previous');
                            setTestGrades({});
                            setRevealedWordCounts({});
                            setRevealedFullAyahs({});
                          }}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                            testScope === 'previous'
                              ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                              : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                          }`}
                        >
                          Previous ({previousBlock.fromAyah}–{previousBlock.toAyah})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setTestScope('current');
                          setTestGrades({});
                          setRevealedWordCounts({});
                          setRevealedFullAyahs({});
                        }}
                        className={`min-h-[38px] px-3 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                          testScope === 'current'
                            ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                            : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                        }`}
                      >
                        Current ({currentBlock.fromAyah}–{currentBlock.toAyah})
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTestScope('cumulative');
                          setTestGrades({});
                          setRevealedWordCounts({});
                          setRevealedFullAyahs({});
                        }}
                        className={`min-h-[38px] px-3 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                          testScope === 'cumulative'
                            ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                            : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                        }`}
                      >
                        All so far (1–{currentBlock.toAyah})
                      </button>
                      {weakAyahNumbers.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setTestScope('weak');
                            setTestGrades({});
                            setRevealedWordCounts({});
                            setRevealedFullAyahs({});
                          }}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                            testScope === 'weak'
                              ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                              : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                          }`}
                        >
                          Weak verses ({weakAyahNumbers.length})
                        </button>
                      )}
                    </div>

                    {/* Mask Mode & Score Summary */}
                    <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                      <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06]">
                        {(
                          [
                            { id: 'hidden', label: 'All hidden' },
                            { id: 'first_word', label: 'First word' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setTestMaskMode(opt.id);
                              setRevealedWordCounts({});
                              setRevealedFullAyahs({});
                            }}
                            className={`min-h-[32px] px-2.5 rounded-md font-medium transition-colors ${
                              testMaskMode === opt.id
                                ? 'bg-[var(--paper-surface)] text-[var(--paper-ink)] shadow-xs'
                                : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      <div className="text-[var(--paper-muted)] tabular-nums">
                        {testGradedCount > 0 ? (
                          <span>
                            <span className="font-medium text-[var(--paper-ink)]">
                              {testPassedCount}/{testAyahs.length}
                            </span>{' '}
                            recalled{testMissedCount > 0 ? ` · ${testMissedCount} need practice` : ''}
                          </span>
                        ) : (
                          <span>{testAyahs.length} verses to test</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Test Ayah List */}
                  {testAyahs.length === 0 ? (
                    <div className="py-10 text-center text-sm text-[var(--paper-muted)]">
                      No weak verses flagged in this Surah right now.
                    </div>
                  ) : (
                    <div className="divide-y divide-[var(--paper-border)] border-t border-[var(--paper-border)]">
                      {testAyahs.map((ayah) => {
                        const grade = testGrades[ayah.numberInSurah];
                        return (
                          <div key={ayah.numberInSurah} className="py-5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-medium text-[var(--paper-muted)] tabular-nums">
                                Verse {ayah.numberInSurah}
                                {grade === 'pass' ? ' · Recalled' : grade === 'miss' ? ' · Needs practice' : ''}
                              </span>
                              <button
                                type="button"
                                onClick={() => playSingleAyahPreview(ayah.numberInSurah)}
                                className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-[var(--paper-ink)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] flex items-center gap-1.5 transition-colors shrink-0"
                              >
                                <Volume2 className="w-3.5 h-3.5 stroke-[1.75]" />
                                <span>{previewPlayingAyah === ayah.numberInSurah ? 'Stop' : 'Audio hint'}</span>
                              </button>
                            </div>

                            {renderArabicText(ayah.textArabic, ayah.numberInSurah, testMaskMode, true)}

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => handleGradeAyah(ayah.numberInSurah, 'pass')}
                                className={`min-h-[42px] px-4 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors ${
                                  grade === 'pass'
                                    ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                                    : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)] hover:bg-black/[0.08] dark:hover:bg-white/[0.1]'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5 stroke-[2]" />
                                <span>Recalled</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGradeAyah(ayah.numberInSurah, 'miss')}
                                className={`min-h-[42px] px-4 rounded-xl text-xs font-medium transition-colors ${
                                  grade === 'miss'
                                    ? 'bg-amber-700 text-white dark:bg-amber-300 dark:text-black'
                                    : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                                }`}
                              >
                                Needs practice
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Save Score & Continue */}
                  {testAyahs.length > 0 && (
                    <div className="pt-2 space-y-2.5">
                      {testGradedCount === testAyahs.length && (
                        <div className="p-4 rounded-xl bg-[var(--paper-subtle)] flex items-center justify-between gap-3 flex-wrap">
                          <div className="text-xs leading-relaxed">
                            <span className="font-semibold text-[var(--paper-ink)] tabular-nums">
                              Result: {testPassedCount} of {testAyahs.length} recalled cleanly
                            </span>
                            {testMissedCount > 0 && (
                              <span className="text-[var(--paper-muted)]">
                                {' '}· {testMissedCount} saved to Weak verses
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              handleSaveTestScore();
                              setActiveTab('link');
                            }}
                            className="min-h-[42px] px-4 rounded-xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] text-xs font-medium flex items-center gap-1.5"
                          >
                            <span>Save &amp; continue to Link</span>
                            <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
                          </button>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveTab('link')}
                        className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] hover:border-black/25 dark:hover:border-white/25 text-sm font-medium text-[var(--paper-ink)] flex items-center justify-between gap-3 text-left transition-colors"
                      >
                        <span className="min-w-0">Next: Link previous &amp; new block together</span>
                        <ArrowRight className="w-4 h-4 stroke-[1.75] shrink-0" />
                      </button>
                    </div>
                  )}
                </section>
              )}

              {/* ============ TAB 3: LINK & ADVANCE ============ */}
              {activeTab === 'link' && (
                <section className="space-y-5">
                  <div className="pb-4 border-b border-[var(--paper-border)] space-y-2">
                    <h3 className="text-[16px] font-semibold font-cinzel">
                      Connect &amp; Lock In
                    </h3>
                    <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                      {previousBlock
                        ? `Recite verses ${previousBlock.fromAyah}–${currentBlock.toAyah} straight through without stopping to weld the transition between Block ${previousBlock.index + 1} and Block ${currentBlock.index + 1}.`
                        : `Recite verses ${currentBlock.fromAyah}–${currentBlock.toAyah} straight through to lock in your opening block before advancing.`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handleToggleLearnPlay('link')}
                      className="min-h-[48px] px-5 rounded-xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] text-sm font-medium flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
                    >
                      {isAudioLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isPlaying ? (
                        <Pause className="w-4 h-4 stroke-[2]" />
                      ) : (
                        <Play className="w-4 h-4 stroke-[2] fill-current" />
                      )}
                      <span>
                        {isPlaying
                          ? 'Pause run'
                          : `Play verses ${previousBlock ? previousBlock.fromAyah : currentBlock.fromAyah}–${currentBlock.toAyah}`}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTestScope(previousBlock ? 'cumulative' : 'current');
                        setActiveTab('test');
                      }}
                      className="min-h-[48px] px-4 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-sm font-medium text-[var(--paper-ink)] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] transition-colors"
                    >
                      Full recall check
                    </button>
                  </div>

                  {/* Checklist summary */}
                  <div className="divide-y divide-[var(--paper-border)] border-t border-b border-[var(--paper-border)] text-sm">
                    <div className="py-3.5 flex items-center justify-between gap-2">
                      <span className="text-[var(--paper-muted)]">Current block</span>
                      <span className="font-medium tabular-nums">
                        Verses {currentBlock.fromAyah}–{currentBlock.toAyah}
                      </span>
                    </div>
                    {previousBlock && (
                      <div className="py-3.5 flex items-center justify-between gap-2">
                        <span className="text-[var(--paper-muted)]">Previous block tested</span>
                        <span className="font-medium tabular-nums">
                          Verses {previousBlock.fromAyah}–{previousBlock.toAyah}
                        </span>
                      </div>
                    )}
                    <div className="py-3.5 flex items-center justify-between gap-2">
                      <span className="text-[var(--paper-muted)]">Weak verses flagged</span>
                      <span className="font-medium tabular-nums">
                        {weakAyahNumbers.length === 0 ? 'None' : `${weakAyahNumbers.length} verses`}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleMarkCurrentBlockMastered}
                    className="w-full min-h-[52px] px-5 rounded-xl bg-[#C59B27] text-white dark:text-[#15120A] text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-92 active:scale-[0.99] transition-all"
                  >
                    <Check className="w-4 h-4 stroke-[2.25]" />
                    <span>
                      {nextBlock
                        ? `Mark Verses ${currentBlock.fromAyah}–${currentBlock.toAyah} Mastered`
                        : `Complete Surah ${surahMeta.nameEnglish}`}
                    </span>
                  </button>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      {/* ============ SURAH PICKER OVERLAY ============ */}
      {isSurahPickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIsSurahPickerOpen(false)}
        >
          <div
            className="w-full max-w-xl h-[86vh] sm:h-[82vh] paper-canvas rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-black/20 dark:bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" />
            <div className="px-5 py-3.5 border-b border-[var(--paper-border)] flex items-center justify-between">
              <h3 className="text-[15px] font-semibold font-cinzel">Choose a Surah to Memorize</h3>
              <button
                type="button"
                onClick={() => setIsSurahPickerOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                aria-label="Close Surah picker"
              >
                <X className="w-5 h-5 stroke-[1.75]" />
              </button>
            </div>

            <div className="px-5 pt-3 pb-2 space-y-2.5 border-b border-[var(--paper-border)]">
              <div className="relative">
                <Search className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={surahSearch}
                  onChange={(e) => setSurahSearch(e.target.value)}
                  placeholder="Search Surah name or number…"
                  className="w-full h-11 pl-9 pr-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-sm text-[var(--paper-ink)] placeholder:text-[var(--paper-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--paper-ink)]/30"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                {(
                  [
                    { id: 'all', label: 'All 114' },
                    { id: 'juz30', label: 'Juz Amma (78–114)' },
                    { id: 'progress', label: 'In progress' },
                    { id: 'mastered', label: 'Mastered' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSurahFilter(f.id)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-medium transition-colors ${
                      surahFilter === f.id
                        ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                        : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[var(--paper-border)] px-5">
              {filteredSurahs.length === 0 ? (
                <div className="py-12 text-center text-sm text-[var(--paper-muted)]">
                  No Surahs match this filter.
                </div>
              ) : (
                filteredSurahs.map((s) => {
                  const sSess = sessionMap[s.number];
                  const mAyahs = computeMasteredAyahCount(sSess, s.numberOfAyahs);
                  const pct = Math.round((mAyahs / Math.max(1, s.numberOfAyahs)) * 100);
                  const active = s.number === surahNumber;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => {
                        setSurahNumber(s.number);
                        setIsSurahPickerOpen(false);
                      }}
                      className={`w-full py-3.5 flex items-center justify-between gap-3 text-left hover:opacity-80 transition-opacity ${
                        active ? 'text-[var(--paper-ink)]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 text-xs tabular-nums text-[var(--paper-muted)] shrink-0">
                          {s.number}.
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">
                            {s.nameEnglish}{' '}
                            {active && (
                              <span className="text-[11px] text-[var(--gold-fard)] font-medium ml-1">
                                Current
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[var(--paper-muted)] tabular-nums">
                            {s.numberOfAyahs} verses
                            {mAyahs > 0 ? ` · ${mAyahs} memorized (${pct}%)` : ''}
                          </div>
                        </div>
                      </div>
                      <span className="font-quran text-lg text-[var(--paper-muted)] shrink-0">
                        {s.nameArabic}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============ SETTINGS DRAWER ============ */}
      {isSettingsDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIsSettingsDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[85vh] paper-canvas rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-black/20 dark:bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" />
            <div className="px-5 py-3.5 border-b border-[var(--paper-border)] flex items-center justify-between">
              <h3 className="text-[15px] font-semibold font-cinzel">Recitation &amp; Repeat Settings</h3>
              <button
                type="button"
                onClick={() => setIsSettingsDrawerOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                aria-label="Close settings"
              >
                <X className="w-5 h-5 stroke-[1.75]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 text-sm">
              {/* Reciter */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-[var(--paper-muted)] block">
                  Reciter (Al-Husary Muallim is ideal for memorization)
                </label>
                <select
                  value={settings.reciterId}
                  onChange={(e) => updateGlobalSettings({ reciterId: e.target.value })}
                  className="w-full h-11 px-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-sm text-[var(--paper-ink)] focus:outline-none"
                >
                  {ARABIC_RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Repeat per ayah */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--paper-muted)] block">
                  Repeat each verse
                </span>
                <div className="grid grid-cols-6 gap-1.5">
                  {VERSE_REPEATS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => updateGlobalSettings({ repeatPerAyah: n })}
                      className={`min-h-[40px] rounded-xl text-xs font-medium tabular-nums transition-colors ${
                        settings.repeatPerAyah === n
                          ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                          : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)]'
                      }`}
                    >
                      {n}×
                    </button>
                  ))}
                </div>
              </div>

              {/* Block repeat */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--paper-muted)] block">
                  Repeat whole block connected
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {BLOCK_REPEATS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => updateGlobalSettings({ blockRepeatCount: n })}
                      className={`min-h-[40px] rounded-xl text-xs font-medium tabular-nums transition-colors ${
                        settings.blockRepeatCount === n
                          ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                          : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)]'
                      }`}
                    >
                      {n}×
                    </button>
                  ))}
                </div>
              </div>

              {/* Echo pause */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--paper-muted)] block">
                  Echo pause after each verse (to repeat aloud)
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {ECHO_PAUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => updateGlobalSettings({ echoPauseSeconds: s })}
                      className={`min-h-[40px] rounded-xl text-xs font-medium tabular-nums transition-colors ${
                        settings.echoPauseSeconds === s
                          ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                          : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)]'
                      }`}
                    >
                      {s === 0 ? 'None' : `${s}s`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Speed */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--paper-muted)] block">
                  Recitation speed
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {SPEEDS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => updateGlobalSettings({ playbackSpeed: spd })}
                      className={`min-h-[40px] rounded-xl text-xs font-medium tabular-nums transition-colors ${
                        settings.playbackSpeed === spd
                          ? 'bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113]'
                          : 'bg-black/[0.04] dark:bg-white/[0.06] text-[var(--paper-ink)]'
                      }`}
                    >
                      {spd}×
                    </button>
                  ))}
                </div>
              </div>

              {/* Bridge toggle */}
              <button
                type="button"
                onClick={() =>
                  updateGlobalSettings({ linkPreviousAyah: !settings.linkPreviousAyah })
                }
                className="w-full py-3.5 border-t border-[var(--paper-border)] flex items-center justify-between gap-3 text-left"
              >
                <div className="space-y-0.5">
                  <div className="text-sm font-medium">Bridge from previous block</div>
                  <div className="text-xs text-[var(--paper-muted)]">
                    Play the last verse of the previous block before starting the new block
                  </div>
                </div>
                <div
                  className={`w-10 h-6 rounded-full p-0.5 shrink-0 transition-colors ${
                    settings.linkPreviousAyah ? 'bg-[var(--gold-fard)]' : 'bg-black/15 dark:bg-white/20'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      settings.linkPreviousAyah ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============ HIFZ METHOD GUIDE DRAWER ============ */}
      {isGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIsGuideOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[82vh] paper-canvas rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-black/20 dark:bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" />
            <div className="px-5 py-3.5 border-b border-[var(--paper-border)] flex items-center justify-between">
              <h3 className="text-[15px] font-semibold font-cinzel">How to Memorize Effectively</h3>
              <button
                type="button"
                onClick={() => setIsGuideOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                aria-label="Close guide"
              >
                <X className="w-5 h-5 stroke-[1.75]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[var(--paper-border)] text-sm">
              <div className="pb-3.5 space-y-1">
                <div className="font-medium">01. Repeat with an echo pause</div>
                <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                  Use Al-Husary (Muallim Clarity) at 3× per verse with a 2–4 second pause so you repeat aloud immediately after hearing each verse.
                </p>
              </div>
              <div className="py-3.5 space-y-1">
                <div className="font-medium">02. Always test the previous 5 verses</div>
                <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                  After learning verses 6–10, switch to the Test tab to recall verses 1–5 from memory before moving forward. This prevents forgetting older blocks.
                </p>
              </div>
              <div className="py-3.5 space-y-1">
                <div className="font-medium">03. Unlock one word at a time</div>
                <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                  During testing, start with First word or All hidden. If you hesitate, reveal only the next word instead of showing the entire verse.
                </p>
              </div>
              <div className="py-3.5 space-y-1">
                <div className="font-medium">04. Bridge transitions between blocks</div>
                <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                  Keep Bridge enabled so the final verse of Block 1 flows right into Block 2. Most recitation slips happen at block boundaries.
                </p>
              </div>
              <div className="pt-3.5 space-y-1">
                <div className="font-medium">05. Follow Sabaq · Sabqi · Manzil</div>
                <p className="text-xs text-[var(--paper-muted)] leading-relaxed">
                  Learn one new block (Sabaq), test the previous block (Sabqi), and occasionally test All so far (Manzil) in one sitting. Flagged verses appear in Weak verses until recalled cleanly.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
