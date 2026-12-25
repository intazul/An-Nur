import React, { Suspense, lazy, useState, useEffect, useRef, useCallback } from 'react';
import { AndroidDashboard } from './components/AndroidDashboard';
import { WelcomeSalamIntro } from './components/WelcomeSalamIntro';
import type { SacredHubTab } from './components/SacredCompanionsView';
import type { WorshipSuiteTab } from './components/WorshipToolsSuiteView';
import type {
  QuranMasteryTab,
  PostcardSeed,
  TadabburSeed,
} from './components/QuranMasterySuiteView';
import type { SeerahAtlasTab } from './components/SeerahAtlasSuiteView';
import type { LifeToolsTab } from './components/LifeToolsSuiteView';
import type { ChronologicalRevelationNode } from './data/chronologicalRevelationTimeline';

const AndroidReadingView = lazy(() =>
  import('./components/AndroidReadingView').then((m) => ({ default: m.AndroidReadingView }))
);
const AndroidRecitationView = lazy(() =>
  import('./components/AndroidRecitationView').then((m) => ({ default: m.AndroidRecitationView }))
);
const AndroidSettingsSheet = lazy(() =>
  import('./components/AndroidSettingsSheet').then((m) => ({ default: m.AndroidSettingsSheet }))
);
const FavoriteSurahsModal = lazy(() =>
  import('./components/FavoriteSurahsModal').then((m) => ({ default: m.FavoriteSurahsModal }))
);
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
);
const ImanTrackerModal = lazy(() =>
  import('./components/ImanTrackerModal').then((m) => ({ default: m.ImanTrackerModal }))
);
const UserProfileModal = lazy(() =>
  import('./components/UserProfileModal').then((m) => ({ default: m.UserProfileModal }))
);
const AudioBookmarkDialog = lazy(() =>
  import('./components/AudioBookmarkDialog').then((m) => ({ default: m.AudioBookmarkDialog }))
);
const TafsirModal = lazy(() =>
  import('./components/TafsirModal').then((m) => ({ default: m.TafsirModal }))
);
const QiblaFinderView = lazy(() =>
  import('./components/QiblaFinderView').then((m) => ({ default: m.QiblaFinderView }))
);
const SurahListView = lazy(() =>
  import('./components/SurahListView').then((m) => ({ default: m.SurahListView }))
);
const HadithLibraryView = lazy(() =>
  import('./components/HadithLibraryView').then((m) => ({ default: m.HadithLibraryView }))
);
const HadithJourneyView = lazy(() =>
  import('./components/HadithJourneyView').then((m) => ({ default: m.HadithJourneyView }))
);
const SmartTasbihView = lazy(() =>
  import('./components/SmartTasbihView').then((m) => ({ default: m.SmartTasbihView }))
);
const DailyInspirationView = lazy(() =>
  import('./components/DailyInspirationView').then((m) => ({ default: m.DailyInspirationView }))
);
const KhatmahPlannerView = lazy(() =>
  import('./components/KhatmahPlannerView').then((m) => ({ default: m.KhatmahPlannerView }))
);
const ImanAnalysisView = lazy(() =>
  import('./components/ImanAnalysisView').then((m) => ({ default: m.ImanAnalysisView }))
);
const FavoriteSurahsView = lazy(() =>
  import('./components/FavoriteSurahsView').then((m) => ({ default: m.FavoriteSurahsView }))
);
const PrayerTimesModal = lazy(() =>
  import('./components/PrayerTimesModal').then((m) => ({ default: m.PrayerTimesModal }))
);
const ProphetsTimelineView = lazy(() =>
  import('./components/ProphetsTimelineView').then((m) => ({ default: m.ProphetsTimelineView }))
);
const SacredCompanionsView = lazy(() =>
  import('./components/SacredCompanionsView').then((m) => ({ default: m.SacredCompanionsView }))
);
const IslamChronicleView = lazy(() =>
  import('./components/IslamChronicleView').then((m) => ({ default: m.IslamChronicleView }))
);
const IslamicCalendarView = lazy(() =>
  import('./components/IslamicCalendarView').then((m) => ({ default: m.IslamicCalendarView }))
);
const IslamicDayDetailView = lazy(() =>
  import('./components/IslamicDayDetailView').then((m) => ({ default: m.IslamicDayDetailView }))
);
const RamadanSanctuaryView = lazy(() =>
  import('./components/RamadanSanctuaryView').then((m) => ({ default: m.RamadanSanctuaryView }))
);
const SunnahDayTimelineView = lazy(() =>
  import('./components/SunnahDayTimelineView').then((m) => ({ default: m.SunnahDayTimelineView }))
);
const RevelationChronologyView = lazy(() =>
  import('./components/RevelationChronologyView').then((m) => ({
    default: m.RevelationChronologyView,
  }))
);
const RevelationVerseDetailView = lazy(() =>
  import('./components/RevelationVerseDetailView').then((m) => ({
    default: m.RevelationVerseDetailView,
  }))
);
const NotificationCenterModal = lazy(() =>
  import('./components/NotificationCenterModal').then((m) => ({
    default: m.NotificationCenterModal,
  }))
);
const PropheticFavoritesView = lazy(() =>
  import('./components/PropheticFavoritesView').then((m) => ({ default: m.PropheticFavoritesView }))
);
const WorshipToolsSuiteView = lazy(() =>
  import('./components/WorshipToolsSuiteView').then((m) => ({ default: m.WorshipToolsSuiteView }))
);
const QuranMasterySuiteView = lazy(() =>
  import('./components/QuranMasterySuiteView').then((m) => ({ default: m.QuranMasterySuiteView }))
);
const SeerahAtlasSuiteView = lazy(() =>
  import('./components/SeerahAtlasSuiteView').then((m) => ({ default: m.SeerahAtlasSuiteView }))
);
const LifeToolsSuiteView = lazy(() =>
  import('./components/LifeToolsSuiteView').then((m) => ({ default: m.LifeToolsSuiteView }))
);
const SalahEncyclopediaView = lazy(() =>
  import('./components/SalahEncyclopediaView').then((m) => ({ default: m.SalahEncyclopediaView }))
);
const QuranMemorizationView = lazy(() =>
  import('./components/QuranMemorizationView').then((m) => ({ default: m.QuranMemorizationView }))
);
import { ALL_SURAHS } from './data/surahList';
import {
  AudioBookmark,
  Ayah,
  DailyPrayers,
  DownloadedSurahInfo,
  ImanDayRecord,
  LastReadPosition,
  SurahDetail,
  UserProfileData,
} from './types/quran';
import {
  calculateStreak,
  deleteAudioBookmark,
  deleteOfflineSurah,
  getCachedAudioUrl,
  getDownloadedSurahsList,
  getLocalOnlyCachedAudioUrl,
  getRecitationAudioCacheProgress,
  getUrduAudioCacheProgress,
  isAudioUrlCachedSync,
  isSurahArabicAudioOfflineSync,
  isSurahDualAudioOfflineSync,
  isSurahOffline,
  isSurahUrduAudioOfflineSync,
  loadAudioBookmarks,
  loadImanRecord,
  loadUserProfile,
  markAyahsReadToday,
  prefetchAyahAudioBatch,
  RecitationAudioSyncProgress,
  saveAudioBookmark,
  saveImanRecord,
  saveSurahOffline,
  saveUserProfile,
  subscribeRecitationAudioProgress,
  subscribeUrduAudioProgress,
  UrduAudioSyncProgress,
  warmAudioCacheIndex,
} from './utils/offlineStorage';
import { fetchSurahDetail } from './utils/quranApi';
import { getDailyPrayerTimes, isPrayerTickLocked, PrayerStatus } from './utils/prayerTimes';
import { getAyahAudioUrlForLanguage } from './data/reciters';
import { offlineSpeech } from './utils/offlineSpeechRecitation';
import { audioClarity } from './utils/audioClarity';
import {
  AppNotificationPayload,
  evaluateDueReminders,
  playGentleChime,
  subscribeNotificationToasts,
} from './utils/notifications';
import { useOnlineStatus } from './hooks/usePWA';

type ActiveView =
  | 'dashboard'
  | 'surah_list'
  | 'reading'
  | 'recitation'
  | 'qibla'
  | 'settings'
  | 'hadith_library'
  | 'hadith_journey'
  | 'tasbih'
  | 'inspiration'
  | 'khatmah'
  | 'iman'
  | 'favorites'
  | 'timeline'
  | 'sacred_hub'
  | 'islam_chronicle'
  | 'islamic_calendar'
  | 'islamic_day_detail'
  | 'ramadan_sanctuary'
  | 'sunnah_day'
  | 'revelation_timeline'
  | 'revelation_detail'
  | 'prophetic_favorites'
  | 'worship_suite'
  | 'quran_mastery'
  | 'seerah_atlas'
  | 'life_tools'
  | 'salah_encyclopedia'
  | 'memorization';

export default function App() {
  // Active Screen
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [startInFullScreen, setStartInFullScreen] = useState<boolean>(true);
  const [isFavoriteReading, setIsFavoriteReading] = useState<boolean>(false);
  const [targetAyahOverride, setTargetAyahOverride] = useState<number | null>(null);
  const [initialHifzMaskOverride, setInitialHifzMaskOverride] = useState<boolean>(false);
  const [timelineJumpActive, setTimelineJumpActive] = useState<boolean>(false);
  const [hubJumpActive, setHubJumpActive] = useState<boolean>(false);
  const [chronicleJumpActive, setChronicleJumpActive] = useState<boolean>(false);
  const [calendarJumpActive, setCalendarJumpActive] = useState<boolean>(false);
  const [dayDetailJumpActive, setDayDetailJumpActive] = useState<boolean>(false);
  const [ramadanJumpActive, setRamadanJumpActive] = useState<boolean>(false);
  const [sunnahDayJumpActive, setSunnahDayJumpActive] = useState<boolean>(false);
  const [revelationJumpActive, setRevelationJumpActive] = useState<boolean>(false);
  const [propheticFavJumpActive, setPropheticFavJumpActive] = useState<boolean>(false);
  const [suiteJumpOrigin, setSuiteJumpOrigin] = useState<
    'quran_mastery' | 'seerah_atlas' | 'life_tools' | null
  >(null);
  const [suiteReturnView, setSuiteReturnView] = useState<'sacred_hub' | 'dashboard' | 'reading'>(
    'sacred_hub'
  );
  const [worshipSuiteTab, setWorshipSuiteTab] = useState<WorshipSuiteTab>('guide');
  const [quranMasteryTab, setQuranMasteryTab] = useState<QuranMasteryTab>('makharij');
  const [seerahAtlasTab, setSeerahAtlasTab] = useState<SeerahAtlasTab>('sahabah');
  const [lifeToolsTab, setLifeToolsTab] = useState<LifeToolsTab>('heart_rescue');
  const [sacredHubTab, setSacredHubTab] = useState<SacredHubTab>('hub');
  const [salahReturnView, setSalahReturnView] = useState<
    'dashboard' | 'sacred_hub' | 'worship_suite'
  >('sacred_hub');
  const [memorizationSeed, setMemorizationSeed] = useState<{
    surahNumber?: number;
    ayahNumber?: number;
    returnView: 'dashboard' | 'reading';
  }>({ returnView: 'dashboard' });
  const [postcardSeed, setPostcardSeed] = useState<PostcardSeed | null>(null);
  const [tadabburSeed, setTadabburSeed] = useState<TadabburSeed | null>(null);
  const [selectedRevelationNode, setSelectedRevelationNode] =
    useState<ChronologicalRevelationNode | null>(null);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<{
    year: number;
    month: number;
    day: number;
  } | null>(null);
  const [calendarViewState, setCalendarViewState] = useState<{
    year: number;
    month: number;
  } | null>(null);
  const [selectedHadithTopicId, setSelectedHadithTopicId] = useState<string | undefined>(undefined);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const previousViewRef = useRef<ActiveView>('dashboard');

  const handleOpenSettings = () => {
    previousViewRef.current = activeView === 'settings' ? 'dashboard' : activeView;
    setActiveView('settings');
  };

  const handleCloseSettings = () => {
    setActiveView(previousViewRef.current || 'dashboard');
    setIsSettingsOpen(false);
  };

  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('annur_theme');
    if (saved) return saved === 'dark';
    return false; // default to clean light mode
  });

  // User Profile & Settings (includes showUrdu, showEnglish, favoriteSurahs, lastRead)
  const [profile, setProfile] = useState<UserProfileData>(() => loadUserProfile());

  // Iman Tracker for today
  const [imanRecord, setImanRecord] = useState<ImanDayRecord>(() => loadImanRecord());
  const [streakInfo, setStreakInfo] = useState(() => calculateStreak());

  // Bookmarks & Downloads
  const [bookmarks, setBookmarks] = useState<AudioBookmark[]>(() => loadAudioBookmarks());
  const [downloadedSurahs, setDownloadedSurahs] = useState<DownloadedSurahInfo[]>(() =>
    getDownloadedSurahsList()
  );

  // Prayer Times dynamic status
  const [prayerStatus, setPrayerStatus] = useState<PrayerStatus>(() => getDailyPrayerTimes());

  // Active Surah & Loading State - ALWAYS START FROM LAST READ
  const [currentSurahNumber, setCurrentSurahNumber] = useState<number>(() => {
    const saved = loadUserProfile();
    return saved.lastRead?.surahNumber || 1;
  });
  const [currentSurah, setCurrentSurah] = useState<SurahDetail | null>(null);
  const [isLoadingSurah, setIsLoadingSurah] = useState<boolean>(true);

  // Audio Playback State
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeAyahNumber, setActiveAyahNumber] = useState<number>(() => {
    const saved = loadUserProfile();
    return saved.lastRead?.ayahNumber || 1;
  });
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [repeatVerse, setRepeatVerse] = useState<boolean>(false);
  const [ayahLoopRange, setAyahLoopRange] = useState<{ enabled: boolean; fromAyah: number; toAyah: number }>({
    enabled: false,
    fromAyah: 1,
    toAyah: 5,
  });
  const [currentAudioPhase, setCurrentAudioPhase] = useState<'arabic' | 'urdu' | 'english'>('arabic');
  const [surahAudioDownloadProgress, setSurahAudioDownloadProgress] = useState<{ current: number; total: number } | null>(null);
  const [urduAudioSyncProgress, setUrduAudioSyncProgress] = useState<UrduAudioSyncProgress | null>(null);
  const [recitationSyncProgress, setRecitationSyncProgress] = useState<RecitationAudioSyncProgress | null>(null);
  const [offlineSpeechReady, setOfflineSpeechReady] = useState<boolean>(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isSpeechPausedRef = useRef<boolean>(false);
  const usingSpeechForPhaseRef = useRef<boolean>(false);
  const isPlayingAudioRef = useRef<boolean>(false);
  const activeObjectUrlRef = useRef<string | null>(null);
  const handleAudioEndedRef = useRef<() => void>(() => {});
  isPlayingAudioRef.current = isPlayingAudio;

  // Modals & Sheets
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isImanTrackerOpen, setIsImanTrackerOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileInitialTab, setProfileInitialTab] = useState<'profile' | 'bookmarks' | 'offline' | 'reminders'>('profile');
  const [isTafsirOpen, setIsTafsirOpen] = useState(false);
  const [selectedTafsirAyah, setSelectedTafsirAyah] = useState<Ayah | null>(null);

  // New Feature Modals
  const [isPrayerTimesOpen, setIsPrayerTimesOpen] = useState(false);
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false);
  const [activeNotificationToast, setActiveNotificationToast] =
    useState<AppNotificationPayload | null>(null);

  // Audio Bookmark Dialog State
  const [isBookmarkDialogOpen, setIsBookmarkDialogOpen] = useState(false);
  const [pendingBookmark, setPendingBookmark] = useState<{
    ayahNumber: number;
    timestampSeconds: number;
  } | null>(null);

  // Sync dark class & paper theme surface to <html> element
  useEffect(() => {
    const chosenPaper = profile.paperTheme || (darkMode ? 'obsidian' : 'light');
    document.documentElement.setAttribute('data-paper-theme', chosenPaper);
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('annur_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('annur_theme', 'light');
    }
  }, [darkMode, profile.paperTheme]);

  // Sync selected Arabic script style (Amiri, Scheherazade, or Indo-Pak) globally
  useEffect(() => {
    document.documentElement.setAttribute('data-arabic-font', profile.calligraphyFont || 'amiri');
  }, [profile.calligraphyFont]);

  // Update prayer times every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setPrayerStatus(getDailyPrayerTimes());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Subscribe to in-app push toast alerts & evaluate scheduled Namaz / Hadith / Ayah / Event reminders every 20s
  useEffect(() => {
    let dismissTimer: ReturnType<typeof setTimeout> | null = null;
    const unsubscribe = subscribeNotificationToasts((payload) => {
      setActiveNotificationToast(payload);
      if (dismissTimer) clearTimeout(dismissTimer);
      dismissTimer = setTimeout(() => {
        setActiveNotificationToast((curr) => (curr?.id === payload.id ? null : curr));
      }, 9500);
    });

    return () => {
      unsubscribe();
      if (dismissTimer) clearTimeout(dismissTimer);
    };
  }, []);

  useEffect(() => {
    evaluateDueReminders(profile, prayerStatus);
    const interval = setInterval(() => {
      evaluateDueReminders(profile, prayerStatus);
    }, 20000);
    return () => clearInterval(interval);
  }, [profile, prayerStatus]);

  // Load active Surah detail
  useEffect(() => {
    let isCancelled = false;
    setIsLoadingSurah(true);
    setAyahLoopRange((prev) => ({ ...prev, enabled: false, fromAyah: 1, toAyah: 5 }));

    fetchSurahDetail(currentSurahNumber)
      .then((detail) => {
        if (!isCancelled) {
          setCurrentSurah(detail);
          setIsLoadingSurah(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load Surah:', err);
        if (!isCancelled) {
          setIsLoadingSurah(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [currentSurahNumber]);

  // Online / Offline tracking
  const isOnline = useOnlineStatus();

  // Determine effective active audio phase for current recitation mode
  const getActiveAudioPhase = useCallback((): 'arabic' | 'urdu' | 'english' => {
    const recMode = profile.recitationLanguageMode || 'arabic';
    if (recMode === 'english') return 'english';
    if (recMode === 'urdu') return 'urdu';
    if (recMode === 'arabic') return 'arabic';
    if (recMode === 'arabic_english') return currentAudioPhase === 'english' ? 'english' : 'arabic';
    return currentAudioPhase === 'urdu' ? 'urdu' : 'arabic';
  }, [profile.recitationLanguageMode, currentAudioPhase]);

  const getSecondaryPhaseForDualMode = (recMode: string): 'urdu' | 'english' | null => {
    if (recMode === 'both' || recMode === 'arabic_urdu') return 'urdu';
    if (recMode === 'arabic_english') return 'english';
    return null;
  };

  const getStartingPhaseForMode = (recMode: string): 'arabic' | 'urdu' | 'english' => {
    if (recMode === 'urdu') return 'urdu';
    if (recMode === 'english') return 'english';
    return 'arabic';
  };

  // Reset phase when switching recitation audio mode and ensure clean speech shutdown on unmount
  useEffect(() => {
    setCurrentAudioPhase(getStartingPhaseForMode(profile.recitationLanguageMode || 'arabic'));
  }, [profile.recitationLanguageMode]);

  useEffect(() => {
    offlineSpeech.warmUp();
    const unsubUrdu = subscribeUrduAudioProgress((snap) => {
      setUrduAudioSyncProgress(snap);
    });
    const unsubRecitation = subscribeRecitationAudioProgress((snap) => {
      setRecitationSyncProgress(snap);
    });

    warmAudioCacheIndex()
      .then(() =>
        Promise.all([
          getUrduAudioCacheProgress(),
          getRecitationAudioCacheProgress(profile.preferredReciter),
        ])
      )
      .then(([urduSnap, recSnap]) => {
        setUrduAudioSyncProgress(urduSnap);
        setRecitationSyncProgress(recSnap);
      })
      .catch(() => {});

    // On-demand offline caching: Surahs & Tafsirs are already bundled locally in /data
    // and load into IndexedDB as opened; MP3 audio packs download when you play a verse
    // or tap "Save offline" (preventing aggressive startup requests / 429 rate limits).
    return () => {
      unsubUrdu();
      unsubRecitation();
      offlineSpeech.stop();
    };
  }, []);

  // Refresh local cache progress snapshots when reciter or connectivity changes (no network blast)
  useEffect(() => {
    Promise.all([
      getUrduAudioCacheProgress(),
      getRecitationAudioCacheProgress(profile.preferredReciter),
    ])
      .then(([urduSnap, recSnap]) => {
        setUrduAudioSyncProgress(urduSnap);
        setRecitationSyncProgress(recSnap);
      })
      .catch(() => {});
  }, [isOnline, currentSurah?.number, profile.preferredReciter]);

  // Sync clarity EQ preference
  useEffect(() => {
    audioClarity.setEnabled(profile.vocalClarityEnhancer !== false);
  }, [profile.vocalClarityEnhancer]);

  // Helper to resolve current Ayah text for offline Arabic, English, or Urdu fallback
  const getSpokenTextForActiveAyah = useCallback(
    (phase: 'arabic' | 'english' | 'urdu', surahObj: SurahDetail | null, ayahNum: number) => {
      if (!surahObj) return '';
      const ayahObj =
        surahObj.ayahs.find((a) => a.numberInSurah === ayahNum) || surahObj.ayahs[0];
      if (phase === 'arabic') return ayahObj?.textArabic || '';
      return phase === 'urdu'
        ? ayahObj?.textUrdu || ayahObj?.textEnglish || ''
        : ayahObj?.textEnglish || '';
    },
    []
  );

  // Sync Audio Element / 100% Offline English & Urdu Playback
  useEffect(() => {
    if (!currentSurah) return;
    let isCancelled = false;
    const activePhase = getActiveAudioPhase();
    offlineSpeech.stop();
    isSpeechPausedRef.current = false;

    const langCode: 'ar' | 'ur' | 'en' =
      activePhase === 'urdu' ? 'ur' : activePhase === 'english' ? 'en' : 'ar';

    const rawUrl = getAyahAudioUrlForLanguage(
      currentSurah.number,
      activeAyahNumber,
      langCode,
      profile.preferredReciter,
      profile.preferredUrduReciter || 'shamshad'
    );

    const playBlobOrRemoteAudio = (resolvedUrl: string) => {
      if (isCancelled || !audioRef.current) {
        if (resolvedUrl.startsWith('blob:')) URL.revokeObjectURL(resolvedUrl);
        return;
      }
      usingSpeechForPhaseRef.current = false;
      if (activeObjectUrlRef.current && activeObjectUrlRef.current !== resolvedUrl) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
      activeObjectUrlRef.current = resolvedUrl.startsWith('blob:') ? resolvedUrl : null;
      audioClarity.applyPitchPreservation(audioRef.current);
      audioClarity.setEnabled(profile.vocalClarityEnhancer !== false);
      audioRef.current.src = resolvedUrl;
      audioRef.current.playbackRate = playbackSpeed;
      audioRef.current.load();
      if (isPlayingAudioRef.current) {
        audioClarity.attach(audioRef.current);
        audioRef.current.play().catch(() => setIsPlayingAudio(false));
      }
    };

    const startBuiltInOfflineVoice = (spokenLang: 'ar' | 'en' | 'ur') => {
      usingSpeechForPhaseRef.current = true;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
      }
      const phaseName: 'arabic' | 'english' | 'urdu' =
        spokenLang === 'ar' ? 'arabic' : spokenLang === 'ur' ? 'urdu' : 'english';
      const spokenText = getSpokenTextForActiveAyah(phaseName, currentSurah, activeAyahNumber);
      const charsPerSec = spokenLang === 'en' ? 13.5 : spokenLang === 'ar' ? 11.5 : 10.5;
      const estDur = Math.max(2.6, spokenText.length / charsPerSec) / (playbackSpeed || 1);
      setCurrentTime(0);
      setDuration(estDur);
      setOfflineSpeechReady(
        offlineSpeech.hasWorkingSpeech(spokenLang, profile.preferredUrduReciter || 'shamshad')
      );

      if (isPlayingAudioRef.current) {
        offlineSpeech.start(spokenText, playbackSpeed, {
          language: spokenLang,
          urduReciterId: profile.preferredUrduReciter || 'shamshad',
          onProgress: (cur, dur) => {
            setCurrentTime(cur);
            setDuration(dur);
          },
          onEnded: () => {
            handleAudioEndedRef.current();
          },
        });
      }
    };

    const resolveAndPlayHumanMp3 = async () => {
      setOfflineSpeechReady(true);
      const localBlobUrl = await getLocalOnlyCachedAudioUrl(rawUrl);
      if (isCancelled) {
        if (localBlobUrl) URL.revokeObjectURL(localBlobUrl);
        return;
      }
      if (localBlobUrl) {
        playBlobOrRemoteAudio(localBlobUrl);
        return;
      }

      // Always prefer real human studio MP3 (Arabic Qari / Shamshad Ali Khan Urdu / Ibrahim Walk English)
      // when online and simultaneously write-through cache it for offline listening.
      if (isOnline) {
        const resolved = await getCachedAudioUrl(rawUrl);
        playBlobOrRemoteAudio(resolved);
        return;
      }

      // Emergency fallback when genuinely offline AND this verse's MP3 hasn't been cached yet.
      startBuiltInOfflineVoice(langCode);
    };

    resolveAndPlayHumanMp3().catch(() => {});

    // Prefetch upcoming verses in active language AND secondary dual-mode language (e.g., Urdu Shamshad MP3s)
    const prefetchUrls: string[] = [];
    const secondary = getSecondaryPhaseForDualMode(profile.recitationLanguageMode || 'arabic');
    const secondaryCode: 'ur' | 'en' | null =
      secondary === 'urdu' ? 'ur' : secondary === 'english' ? 'en' : null;

    if (secondaryCode) {
      prefetchUrls.push(
        getAyahAudioUrlForLanguage(
          currentSurah.number,
          activeAyahNumber,
          secondaryCode,
          profile.preferredReciter,
          'shamshad'
        )
      );
    }

    for (let offset = 1; offset <= 3; offset++) {
      const nextAyah = activeAyahNumber + offset;
      if (nextAyah <= currentSurah.ayahs.length) {
        prefetchUrls.push(
          getAyahAudioUrlForLanguage(
            currentSurah.number,
            nextAyah,
            langCode,
            profile.preferredReciter,
            'shamshad'
          )
        );
        if (secondaryCode) {
          prefetchUrls.push(
            getAyahAudioUrlForLanguage(
              currentSurah.number,
              nextAyah,
              secondaryCode,
              profile.preferredReciter,
              'shamshad'
            )
          );
        }
      }
    }
    if (prefetchUrls.length > 0) {
      prefetchAyahAudioBatch(prefetchUrls).catch(() => {});
    }

    return () => {
      isCancelled = true;
    };
  }, [
    currentSurah?.number,
    activeAyahNumber,
    profile.preferredReciter,
    profile.preferredUrduReciter,
    profile.recitationLanguageMode,
    currentAudioPhase,
    isOnline,
    getSpokenTextForActiveAyah,
  ]);

  // Update Profile helper with strict Urdu/Assamese mutual exclusivity invariant
  const handleUpdateProfile = useCallback((updates: Partial<UserProfileData>) => {
    setProfile((prev) => {
      const updated = { ...prev, ...updates };
      if ('showAssamese' in updates && updates.showAssamese) {
        updated.showUrdu = false;
        if (
          updated.recitationLanguageMode === 'urdu' ||
          updated.recitationLanguageMode === 'both' ||
          updated.recitationLanguageMode === 'arabic_urdu'
        ) {
          updated.recitationLanguageMode = 'arabic';
        }
        if (updated.recitationLyricsLanguage === 'urdu') {
          updated.recitationLyricsLanguage = 'assamese';
        }
      } else if ('showUrdu' in updates && updates.showUrdu) {
        updated.showAssamese = false;
        if (updated.recitationLyricsLanguage === 'assamese') {
          updated.recitationLyricsLanguage = 'urdu';
        }
      }

      if ('recitationLanguageMode' in updates && updates.recitationLanguageMode) {
        const m = updates.recitationLanguageMode;
        if (m === 'urdu' || m === 'both' || m === 'arabic_urdu') {
          updated.showUrdu = true;
          updated.showAssamese = false;
          if (updated.recitationLyricsLanguage === 'assamese') {
            updated.recitationLyricsLanguage = 'urdu';
          }
        }
      }

      if ('recitationLyricsLanguage' in updates && updates.recitationLyricsLanguage) {
        if (updates.recitationLyricsLanguage === 'urdu') {
          updated.showUrdu = true;
          updated.showAssamese = false;
        } else if (updates.recitationLyricsLanguage === 'assamese') {
          updated.showAssamese = true;
          updated.showUrdu = false;
        }
      }

      // Guarantee both are never active at the same time
      if (updated.showUrdu && updated.showAssamese) {
        updated.showUrdu = false;
      }
      saveUserProfile(updated);
      return updated;
    });
  }, []);

  // Update Last Read Position persistently (isolated when reading favorites)
  const handleUpdateLastRead = useCallback(
    (position: LastReadPosition) => {
      if (isFavoriteReading) {
        // Reading any favorite surah does NOT interfere with continue reading
        return;
      }
      handleUpdateProfile({ lastRead: position });
    },
    [handleUpdateProfile, isFavoriteReading]
  );

  // Toggle Favorite Surah
  const handleToggleFavoriteSurah = (surahNum: number) => {
    const currentFavs = profile.favoriteSurahs || [];
    let updated: number[];
    if (currentFavs.includes(surahNum)) {
      updated = currentFavs.filter((n) => n !== surahNum);
    } else {
      updated = [...currentFavs, surahNum];
    }
    handleUpdateProfile({ favoriteSurahs: updated });
    playGentleChime();
  };

  // Audio Events
  const handleAudioEnded = () => {
    const recMode = profile.recitationLanguageMode || 'arabic';
    const secondary = getSecondaryPhaseForDualMode(recMode);
    const activePhase = getActiveAudioPhase();

    if (repeatVerse) {
      if (secondary) {
        if (activePhase === 'arabic') {
          setCurrentAudioPhase(secondary);
        } else {
          setCurrentAudioPhase('arabic');
        }
      } else if (usingSpeechForPhaseRef.current && currentSurah) {
        const spokenText = getSpokenTextForActiveAyah(activePhase, currentSurah, activeAyahNumber);
        offlineSpeech.start(spokenText, playbackSpeed, {
          language: activePhase === 'arabic' ? 'ar' : activePhase === 'urdu' ? 'ur' : 'en',
          urduReciterId: profile.preferredUrduReciter || 'shamshad',
          onProgress: (cur, dur) => {
            setCurrentTime(cur);
            setDuration(dur);
          },
          onEnded: () => handleAudioEndedRef.current(),
        });
      } else if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
      return;
    }

    // In dual mode (Arabic + Urdu / Arabic + English): play secondary translation for SAME ayah
    if (secondary && activePhase === 'arabic') {
      setCurrentAudioPhase(secondary);
      return;
    }

    // If we just finished secondary phase in dual mode, reset to Arabic for next ayah
    if (secondary && activePhase === secondary) {
      setCurrentAudioPhase('arabic');
    }

    if (currentSurah && ayahLoopRange.enabled) {
      const loopStart = Math.max(1, Math.min(ayahLoopRange.fromAyah, ayahLoopRange.toAyah, currentSurah.ayahs.length));
      const loopEnd = Math.max(loopStart, Math.min(ayahLoopRange.toAyah, currentSurah.ayahs.length));
      if (activeAyahNumber >= loopEnd || activeAyahNumber < loopStart) {
        setActiveAyahNumber(loopStart);
        const newlyRead = markAyahsReadToday(currentSurah.number, [loopStart]);
        if (newlyRead > 0) handleVerseRead(newlyRead);
        return;
      }
    }

    if (currentSurah && activeAyahNumber < currentSurah.ayahs.length) {
      const nextAyah = activeAyahNumber + 1;
      setActiveAyahNumber(nextAyah);
      const newlyRead = markAyahsReadToday(currentSurah.number, [nextAyah]);
      if (newlyRead > 0) handleVerseRead(newlyRead);
      handleUpdateLastRead({
        surahNumber: currentSurah.number,
        ayahNumber: nextAyah,
        surahName: currentSurah.nameEnglish,
        updatedAt: new Date().toISOString(),
      });
    } else {
      setIsPlayingAudio(false);
    }
  };

  handleAudioEndedRef.current = handleAudioEnded;

  const handleBackupRestored = useCallback(() => {
    setProfile(loadUserProfile());
    setImanRecord(loadImanRecord());
    setStreakInfo(calculateStreak());
    setBookmarks(loadAudioBookmarks());
    setDownloadedSurahs(getDownloadedSurahsList());
  }, []);

  const handleTogglePlayPause = () => {
    offlineSpeech.warmUp();
    const activePhase = getActiveAudioPhase();
    const speechLang: 'ar' | 'en' | 'ur' =
      activePhase === 'arabic' ? 'ar' : activePhase === 'urdu' ? 'ur' : 'en';
    const rawUrl = currentSurah
      ? getAyahAudioUrlForLanguage(
          currentSurah.number,
          activeAyahNumber,
          speechLang,
          profile.preferredReciter,
          profile.preferredUrduReciter || 'shamshad'
        )
      : '';

    const shouldUseSpeech =
      usingSpeechForPhaseRef.current || (!isOnline && !isAudioUrlCachedSync(rawUrl));

    if (shouldUseSpeech) {
      usingSpeechForPhaseRef.current = true;
      if (isPlayingAudio) {
        offlineSpeech.pause();
        isSpeechPausedRef.current = true;
        setIsPlayingAudio(false);
      } else {
        if (isSpeechPausedRef.current) {
          offlineSpeech.resume();
          isSpeechPausedRef.current = false;
          setIsPlayingAudio(true);
        } else if (currentSurah) {
          const spokenText = getSpokenTextForActiveAyah(
            activePhase,
            currentSurah,
            activeAyahNumber
          );
          setIsPlayingAudio(true);
          {
            const newlyRead = markAyahsReadToday(currentSurah.number, [activeAyahNumber]);
            if (newlyRead > 0) handleVerseRead(newlyRead);
          }
          offlineSpeech.start(spokenText, playbackSpeed, {
            language: speechLang,
            urduReciterId: 'shamshad',
            onProgress: (cur, dur) => {
              setCurrentTime(cur);
              setDuration(dur);
            },
            onEnded: () => handleAudioEndedRef.current(),
          });
        }
      }
      return;
    }

    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      const startHtmlAudio = async () => {
        if (!audioRef.current) return;
        if (!audioRef.current.getAttribute('src') && rawUrl) {
          const resolved = await getCachedAudioUrl(rawUrl);
          if (!audioRef.current) return;
          audioClarity.applyPitchPreservation(audioRef.current);
          audioRef.current.src = resolved;
          audioRef.current.playbackRate = playbackSpeed;
          audioRef.current.load();
        }
        audioClarity.attach(audioRef.current);
        audioClarity.setEnabled(profile.vocalClarityEnhancer !== false);
        await audioRef.current.play();
        setIsPlayingAudio(true);
        if (currentSurah) {
          const newlyRead = markAyahsReadToday(currentSurah.number, [activeAyahNumber]);
          if (newlyRead > 0) handleVerseRead(newlyRead);
        }
      };

      startHtmlAudio().catch((err) => {
        console.warn('Playback error:', err);
        setIsPlayingAudio(false);
      });
    }
  };

  const handlePlayAyahInReciter = (ayahNum: number) => {
    offlineSpeech.warmUp();
    const recMode = profile.recitationLanguageMode || 'arabic';
    const targetPhase: 'arabic' | 'urdu' | 'english' =
      recMode === 'urdu'
        ? 'urdu'
        : recMode === 'english'
        ? 'english'
        : 'arabic';

    if (activeAyahNumber === ayahNum && getActiveAudioPhase() === targetPhase) {
      handleTogglePlayPause();
      return;
    }

    offlineSpeech.stop();
    isSpeechPausedRef.current = false;
    isPlayingAudioRef.current = true;
    setIsPlayingAudio(true);
    setActiveAyahNumber(ayahNum);
    setCurrentAudioPhase(targetPhase);
    if (currentSurah) {
      const newlyRead = markAyahsReadToday(currentSurah.number, [ayahNum]);
      if (newlyRead > 0) handleVerseRead(newlyRead);
    }
  };

  const handleNextAyah = () => {
    if (!currentSurah) return;
    if (activeAyahNumber < currentSurah.ayahs.length) {
      const next = activeAyahNumber + 1;
      const recMode = profile.recitationLanguageMode || 'arabic';
      setActiveAyahNumber(next);
      setCurrentAudioPhase(
        recMode === 'urdu' ? 'urdu' : recMode === 'english' ? 'english' : 'arabic'
      );
      handleUpdateLastRead({
        surahNumber: currentSurah.number,
        ayahNumber: next,
        surahName: currentSurah.nameEnglish,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const handlePrevAyah = () => {
    if (activeAyahNumber > 1) {
      const prev = activeAyahNumber - 1;
      const recMode = profile.recitationLanguageMode || 'arabic';
      setActiveAyahNumber(prev);
      setCurrentAudioPhase(
        recMode === 'urdu' ? 'urdu' : recMode === 'english' ? 'english' : 'arabic'
      );
      if (currentSurah) {
        handleUpdateLastRead({
          surahNumber: currentSurah.number,
          ayahNumber: prev,
          surahName: currentSurah.nameEnglish,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  };

  const handleSeekAudio = (seconds: number) => {
    if (usingSpeechForPhaseRef.current) {
      offlineSpeech.seekTo(seconds);
      return;
    }
    if (audioRef.current && isFinite(seconds)) {
      audioRef.current.currentTime = seconds;
      setCurrentTime(seconds);
    }
  };

  // Toggle Dark Mode
  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Toggle Prayer check in Iman Record
  const handleTogglePrayer = (prayerKey: keyof DailyPrayers) => {
    if (isPrayerTickLocked(prayerKey, prayerStatus, Boolean(imanRecord.prayers[prayerKey]))) {
      return;
    }

    const updatedPrayers: DailyPrayers = {
      ...imanRecord.prayers,
      [prayerKey]: !imanRecord.prayers[prayerKey],
    };

    const updatedRecord: ImanDayRecord = {
      ...imanRecord,
      prayers: updatedPrayers,
    };

    setImanRecord(updatedRecord);
    saveImanRecord(updatedRecord);
    setStreakInfo(calculateStreak());

    if (updatedPrayers[prayerKey]) {
      playGentleChime();
    }
  };

  // Update Iman Record
  const handleUpdateImanRecord = (record: ImanDayRecord) => {
    const sanitizedPrayers: DailyPrayers = { ...record.prayers };
    (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as (keyof DailyPrayers)[]).forEach((k) => {
      if (!imanRecord.prayers[k] && sanitizedPrayers[k] && isPrayerTickLocked(k, prayerStatus, false)) {
        sanitizedPrayers[k] = false;
      }
    });
    const safeRecord: ImanDayRecord = { ...record, prayers: sanitizedPrayers };
    setImanRecord(safeRecord);
    saveImanRecord(safeRecord);
    setStreakInfo(calculateStreak());
  };

  // Track verse reading progress (functional update prevents lost increments)
  const handleVerseRead = (count: number = 1) => {
    if (count <= 0) return;
    setImanRecord((prev) => {
      const updated: ImanDayRecord = {
        ...prev,
        versesRead: (prev.versesRead || 0) + count,
      };
      saveImanRecord(updated);
      setStreakInfo(calculateStreak());
      return updated;
    });
  };

  // Track Dhikr / Tasbih / Adhkar / Salawat increments cleanly
  const handleIncrementDhikr = (delta: number = 1) => {
    if (delta <= 0) return;
    setImanRecord((prev) => {
      const updated: ImanDayRecord = {
        ...prev,
        dhikrCount: (prev.dhikrCount || 0) + delta,
      };
      saveImanRecord(updated);
      setStreakInfo(calculateStreak());
      return updated;
    });
  };

  // Track Hadith lesson studied today cleanly
  const handleHadithStudied = (_hadithId: string) => {
    setImanRecord((prev) => {
      const updated: ImanDayRecord = {
        ...prev,
        hadithsStudied: (prev.hadithsStudied || 0) + 1,
      };
      saveImanRecord(updated);
      setStreakInfo(calculateStreak());
      return updated;
    });
  };

  // Trigger Bookmark Dialog
  const handleInitiateBookmark = (ayahNumber: number, timestampSeconds: number) => {
    setPendingBookmark({ ayahNumber, timestampSeconds });
    setIsBookmarkDialogOpen(true);
  };

  // Save Bookmark
  const handleConfirmSaveBookmark = (note: string) => {
    if (!currentSurah || !pendingBookmark) return;
    const newBm: AudioBookmark = {
      id: `bm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      surahNumber: currentSurah.number,
      surahName: currentSurah.nameEnglish,
      ayahNumber: pendingBookmark.ayahNumber,
      timestampSeconds: pendingBookmark.timestampSeconds,
      reciterId: profile.preferredReciter,
      reciterName: profile.preferredReciter === 'alafasy' ? 'Mishary Alafasy' : 'Abdul Basit',
      note: note.trim(),
      createdAt: new Date().toISOString(),
    };

    const updated = saveAudioBookmark(newBm);
    setBookmarks(updated);
    playGentleChime();
  };

  // Delete Bookmark
  const handleDeleteBookmark = (id: string) => {
    const updated = deleteAudioBookmark(id);
    setBookmarks(updated);
  };

  // Play bookmark
  const handlePlayBookmark = (bm: AudioBookmark) => {
    setCurrentSurahNumber(bm.surahNumber);
    setActiveAyahNumber(bm.ayahNumber);
    setActiveView('recitation');
    if (audioRef.current) {
      audioRef.current.currentTime = bm.timestampSeconds;
      audioRef.current.play().then(() => setIsPlayingAudio(true)).catch(() => {});
    }
  };

  // Download Surah Offline (Arabic Qari MP3s + full Assamese/Urdu/English text; English & Urdu recitations are already 100% built-in offline)
  const handleDownloadSurah = async (_surahNum: number) => {
    if (!currentSurah || surahAudioDownloadProgress) return;
    const total = currentSurah.ayahs.length;
    setSurahAudioDownloadProgress({ current: 0, total });
    try {
      await saveSurahOffline(
        currentSurah,
        true,
        profile.preferredReciter,
        profile.preferredUrduReciter || 'shamshad',
        (current, tot) => setSurahAudioDownloadProgress({ current, total: tot })
      );
      setDownloadedSurahs(getDownloadedSurahsList());
      playGentleChime();
    } finally {
      setSurahAudioDownloadProgress(null);
    }
  };

  // Delete Downloaded Surah
  const handleDeleteDownloadedSurah = async (surahNum: number) => {
    const updated = await deleteOfflineSurah(surahNum);
    setDownloadedSurahs(updated);
  };

  // Open Tafsir Modal
  const handleOpenTafsir = (ayah: Ayah) => {
    setSelectedTafsirAyah(ayah);
    setIsTafsirOpen(true);
  };

  const isCurrentSurahOffline = isSurahOffline(currentSurahNumber);
  const currentSurahAyahTotal =
    currentSurah?.ayahs.length ||
    ALL_SURAHS.find((s) => s.number === currentSurahNumber)?.numberOfAyahs ||
    0;
  const isCurrentSurahUrduAudioOffline = isSurahUrduAudioOfflineSync(
    currentSurahNumber,
    currentSurahAyahTotal
  );
  const isCurrentSurahAudioOffline =
    isSurahArabicAudioOfflineSync(currentSurahNumber, currentSurahAyahTotal, profile.preferredReciter) ||
    downloadedSurahs.some((s) => s.surahNumber === currentSurahNumber && s.hasAudio);
  const isCurrentSurahDualAudioOffline = isSurahDualAudioOfflineSync(
    currentSurahNumber,
    currentSurahAyahTotal,
    profile.preferredReciter
  );
  const isFavorite = (profile.favoriteSurahs || []).includes(currentSurahNumber);

  return (
    <div className="h-[100dvh] w-full paper-canvas flex flex-col items-stretch justify-start transition-colors overflow-hidden">
      {/* Seamless Full-Viewport Container */}
      <div className="w-full flex-1 min-h-0 paper-canvas text-[var(--paper-ink)] flex flex-col overflow-hidden relative safe-top-zone safe-bottom-zone">
        {/* Offline Mode Status Banner (visible when disconnected from network) */}
        {!isOnline && (
          <div className="w-full bg-black text-white dark:bg-white dark:text-black px-4 py-1.5 text-[11px] font-semibold flex items-center justify-between border-b border-black/15 dark:border-white/15 shrink-0 select-none z-50">
            <span>Offline Mode Active · Saved Qur’an & Recitations Ready</span>
            <span className="text-[10px] opacity-80 tabular-nums">Offline</span>
          </div>
        )}

        {/* Interactive Push / Spiritual Reminder In-App Toast Banner */}
        {activeNotificationToast && (
          <div
            role="status"
            aria-live="polite"
            className="mx-3 mt-2 p-3 rounded-2xl border-[1.5px] border-[#D4AF37] bg-black text-white dark:bg-neutral-950 dark:text-white shadow-xl z-50 shrink-0 animate-in fade-in"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E5C158]">
                  <span>
                    {activeNotificationToast.category === 'namaz'
                      ? 'Namaz Alert'
                      : activeNotificationToast.category === 'hadith'
                      ? 'Hadith Reminder'
                      : activeNotificationToast.category === 'ayah'
                      ? "Qur'an Ayah"
                      : 'Sacred Event'}
                  </span>
                  {activeNotificationToast.subtitle && (
                    <span className="truncate opacity-85">
                      · {activeNotificationToast.subtitle}
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold leading-snug">{activeNotificationToast.title}</p>
                {activeNotificationToast.arabicSnippet && (
                  <p
                    dir="rtl"
                    className="font-quran text-sm text-[#E5C158] [letter-spacing:0] leading-relaxed line-clamp-1"
                  >
                    {activeNotificationToast.arabicSnippet}
                  </p>
                )}
                <p className="text-[11px] text-neutral-300 leading-relaxed line-clamp-2">
                  {activeNotificationToast.body}
                </p>
              </div>
              <button
                onClick={() => setActiveNotificationToast(null)}
                className="px-2 py-1 rounded-lg bg-white/10 text-[10px] font-bold text-white shrink-0"
              >
                Close
              </button>
            </div>

            <div className="flex items-center gap-2 mt-2">
              {activeNotificationToast.surahNumber && (
                <button
                  onClick={() => {
                    const sNum = activeNotificationToast.surahNumber!;
                    const aNum = activeNotificationToast.ayahNumber || 1;
                    setActiveNotificationToast(null);
                    setIsFavoriteReading(false);
                    setCurrentSurahNumber(sNum);
                    setTargetAyahOverride(aNum);
                    setActiveAyahNumber(aNum);
                    setStartInFullScreen(true);
                    setActiveView('reading');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-black text-[11px] font-bold active:scale-95"
                >
                  Open in Qur’an
                </button>
              )}
              {activeNotificationToast.category === 'hadith' && (
                <button
                  onClick={() => {
                    setActiveNotificationToast(null);
                    setActiveView('hadith_library');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-black text-[11px] font-bold active:scale-95"
                >
                  Open Hadith Library
                </button>
              )}
              {activeNotificationToast.category === 'namaz' && (
                <button
                  onClick={() => {
                    setActiveNotificationToast(null);
                    setIsPrayerTimesOpen(true);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-black text-[11px] font-bold active:scale-95"
                >
                  View Prayer Schedule
                </button>
              )}
              {activeNotificationToast.category === 'event' &&
                activeNotificationToast.hijriMonth && (
                  <button
                    onClick={() => {
                      setSelectedCalendarDay({
                        year: activeNotificationToast.hijriYear || 1446,
                        month: activeNotificationToast.hijriMonth!,
                        day: activeNotificationToast.hijriDay || 1,
                      });
                      setActiveNotificationToast(null);
                      setActiveView('islamic_day_detail');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white text-black text-[11px] font-bold active:scale-95"
                  >
                    Event Details
                  </button>
                )}
            </div>
          </div>
        )}

        {/* Hidden Audio Reciter Element */}
        <audio
          ref={audioRef}
          crossOrigin="anonymous"
          onTimeUpdate={() => {
            if (audioRef.current) {
              setCurrentTime(audioRef.current.currentTime);
              setDuration(audioRef.current.duration || 0);
            }
          }}
          onEnded={handleAudioEnded}
          onError={() => {
            const activePhase = getActiveAudioPhase();
            if (
              isPlayingAudioRef.current &&
              currentSurah &&
              typeof navigator !== 'undefined' &&
              !navigator.onLine
            ) {
              usingSpeechForPhaseRef.current = true;
              const spokenText = getSpokenTextForActiveAyah(
                activePhase,
                currentSurah,
                activeAyahNumber
              );
              offlineSpeech.start(spokenText, playbackSpeed, {
                language: activePhase === 'arabic' ? 'ar' : activePhase === 'urdu' ? 'ur' : 'en',
                urduReciterId: 'shamshad',
                onProgress: (cur, dur) => {
                  setCurrentTime(cur);
                  setDuration(dur);
                },
                onEnded: () => handleAudioEndedRef.current(),
              });
              return;
            }
            setIsPlayingAudio(false);
          }}
        />

        {/* 0. Animated Full Salam App Introduction (Zero vertical scroll) */}
        {showIntro && <WelcomeSalamIntro onContinue={() => setShowIntro(false)} />}

        {/* 1. Android Dashboard (No notification bar, fluid Iman circle, favorites in dedicated tab, always start from last read) */}
        {activeView === 'dashboard' && (
          <AndroidDashboard
            imanRecord={imanRecord}
            profile={profile}
            prayerStatus={prayerStatus}
            streak={streakInfo.currentStreak}
            lastRead={profile.lastRead}
            onStartReading={() => {
              // Directly resume sequential Quran journey without favorite mode
              setIsFavoriteReading(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setChronicleJumpActive(false);
              setDayDetailJumpActive(false);
              setCalendarJumpActive(false);
              setRamadanJumpActive(false);
              setSunnahDayJumpActive(false);
              setInitialHifzMaskOverride(false);
              setTargetAyahOverride(null);
              if (profile.lastRead?.surahNumber) {
                setCurrentSurahNumber(profile.lastRead.surahNumber);
                setActiveAyahNumber(profile.lastRead.ayahNumber || 1);
                setStartInFullScreen(true);
                setActiveView('reading');
              } else {
                setActiveView('surah_list');
              }
            }}
            onStartRecitation={() => {
              // Always start recitation from last read
              setIsFavoriteReading(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setChronicleJumpActive(false);
              setDayDetailJumpActive(false);
              setCalendarJumpActive(false);
              setRamadanJumpActive(false);
              setSunnahDayJumpActive(false);
              setInitialHifzMaskOverride(false);
              setTargetAyahOverride(null);
              setCurrentSurahNumber(profile.lastRead?.surahNumber || 1);
              setActiveAyahNumber(profile.lastRead?.ayahNumber || 1);
              setActiveView('recitation');
            }}
            onStartHadithReading={() => setActiveView('hadith_library')}
            onStartHadithJourney={() => {
              setSelectedHadithTopicId(undefined);
              setActiveView('hadith_journey');
            }}
            onOpenSettings={handleOpenSettings}
            onTogglePrayer={handleTogglePrayer}
            onOpenImanTracker={() => setActiveView('iman')}
            onOpenFavoritesTab={() => setActiveView('favorites')}
            onSelectFavoriteSurah={(sNum) => {
              setIsFavoriteReading(true);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setChronicleJumpActive(false);
              setDayDetailJumpActive(false);
              setCalendarJumpActive(false);
              setRamadanJumpActive(false);
              setSunnahDayJumpActive(false);
              setInitialHifzMaskOverride(false);
              setTargetAyahOverride(null);
              setCurrentSurahNumber(sNum);
              setActiveAyahNumber(1);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onOpenFavoritesModal={() => setActiveView('favorites')}
            onOpenQibla={() => setActiveView('qibla')}
            onOpenPrayerTimes={() => setIsPrayerTimesOpen(true)}
            onOpenSmartTasbih={() => setActiveView('tasbih')}
            onOpenDailyInspiration={() => setActiveView('inspiration')}
            onOpenKhatmahPlanner={() => setActiveView('khatmah')}
            onOpenProphetsTimeline={() => setActiveView('timeline')}
            onOpenSacredHub={() => {
              setSacredHubTab('hub');
              setActiveView('sacred_hub');
            }}
            onOpenIslamChronicle={() => setActiveView('islam_chronicle')}
            onOpenIslamicCalendar={() => setActiveView('islamic_calendar')}
            onOpenRamadanSanctuary={() => setActiveView('ramadan_sanctuary')}
            onOpenSunnahDay={() => setActiveView('sunnah_day')}
            onOpenRevelationTimeline={() => setActiveView('revelation_timeline')}
            onOpenNotifications={() => setIsNotificationCenterOpen(true)}
            onOpenPropheticFavorites={() => setActiveView('prophetic_favorites')}
            onOpenSalahEncyclopedia={() => {
              setSalahReturnView('dashboard');
              setActiveView('salah_encyclopedia');
            }}
            onOpenMemorization={() => {
              if (audioRef.current) {
                audioRef.current.pause();
              }
              offlineSpeech.stop();
              setIsPlayingAudio(false);
              setMemorizationSeed({ returnView: 'dashboard' });
              setActiveView('memorization');
            }}
          />
        )}

        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] dark:bg-[#0D0D0F] text-sm font-medium text-black/60 dark:text-white/60">
              Loading...
            </div>
          }
        >
        {/* 2. Complete List of 114 Surahs (Opens before reading, tapping a Surah launches full screen) */}
        {activeView === 'surah_list' && (
          <SurahListView
            onBackToDashboard={() => setActiveView('dashboard')}
            onSelectSurah={(num, fullScreen = true) => {
              setIsFavoriteReading(false);
              setCurrentSurahNumber(num);
              setActiveAyahNumber(1);
              setStartInFullScreen(fullScreen);
              setActiveView('reading');
              handleUpdateLastRead({
                surahNumber: num,
                ayahNumber: 1,
                surahName: ALL_SURAHS.find((s) => s.number === num)?.nameEnglish || `Surah ${num}`,
                updatedAt: new Date().toISOString(),
              });
            }}
            onOpenSettings={handleOpenSettings}
            profile={profile}
            onToggleFavoriteSurah={handleToggleFavoriteSurah}
            lastRead={profile.lastRead}
          />
        )}

        {/* 3. Android Quran Reading View (Zero vertical scrolling, horizontal page/slide reading) */}
        {activeView === 'reading' && (
          <AndroidReadingView
            currentSurah={currentSurah}
            isLoading={isLoadingSurah}
            onBackToDashboard={() => {
              setTargetAyahOverride(null);
              setInitialHifzMaskOverride(false);
              if (suiteJumpOrigin) {
                const target = suiteJumpOrigin;
                setSuiteJumpOrigin(null);
                setIsFavoriteReading(false);
                setActiveView(target);
              } else if (propheticFavJumpActive) {
                setPropheticFavJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('prophetic_favorites');
              } else if (revelationJumpActive) {
                setRevelationJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('revelation_detail');
              } else if (sunnahDayJumpActive) {
                setSunnahDayJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('sunnah_day');
              } else if (dayDetailJumpActive) {
                setDayDetailJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('islamic_day_detail');
              } else if (ramadanJumpActive) {
                setRamadanJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('ramadan_sanctuary');
              } else if (calendarJumpActive) {
                setCalendarJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('islamic_calendar');
              } else if (chronicleJumpActive) {
                setChronicleJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('islam_chronicle');
              } else if (hubJumpActive) {
                setHubJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('sacred_hub');
              } else if (timelineJumpActive) {
                setTimelineJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('timeline');
              } else if (isFavoriteReading) {
                setActiveView('favorites');
              } else {
                setActiveView('surah_list');
              }
            }}
            onSelectSurah={(num) => {
              setCurrentSurahNumber(num);
              setActiveAyahNumber(1);
              if (!isFavoriteReading) {
                handleUpdateLastRead({
                  surahNumber: num,
                  ayahNumber: 1,
                  surahName: currentSurah?.nameEnglish || `Surah ${num}`,
                  updatedAt: new Date().toISOString(),
                });
              }
            }}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onOpenSettings={handleOpenSettings}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenTafsir={handleOpenTafsir}
            onAddBookmark={handleInitiateBookmark}
            onDownloadSurah={handleDownloadSurah}
            isDownloaded={isCurrentSurahOffline}
            onVerseRead={handleVerseRead}
            onPlayAyahInReciter={handlePlayAyahInReciter}
            activePlayingAyah={isPlayingAudio ? activeAyahNumber : null}
            isPlayingAudio={isPlayingAudio}
            onToggleAudioPlayPause={handleTogglePlayPause}
            onToggleFavoriteSurah={handleToggleFavoriteSurah}
            isFavoriteSurah={isFavorite}
            isFavoriteReading={isFavoriteReading}
            onUpdateLastRead={handleUpdateLastRead}
            initialTargetAyah={targetAyahOverride ?? (isFavoriteReading ? 1 : profile.lastRead?.ayahNumber)}
            initialFullScreen={startInFullScreen}
            initialHifzMask={initialHifzMaskOverride}
            onSaveTadabburNote={(seed) => {
              setTadabburSeed(seed);
              setPostcardSeed(null);
              setQuranMasteryTab('tadabbur');
              setSuiteReturnView('reading');
              setActiveView('quran_mastery');
            }}
            onMakeVersePostcard={(seed) => {
              setPostcardSeed(seed);
              setTadabburSeed(null);
              setQuranMasteryTab('postcard');
              setSuiteReturnView('reading');
              setActiveView('quran_mastery');
            }}
            onPracticeVerseTajweed={() => {
              setPostcardSeed(null);
              setTadabburSeed(null);
              setQuranMasteryTab('makharij');
              setSuiteReturnView('reading');
              setActiveView('quran_mastery');
            }}
            onOpenMemorization={(sNum, aNum) => {
              if (audioRef.current) {
                audioRef.current.pause();
              }
              offlineSpeech.stop();
              setIsPlayingAudio(false);
              setMemorizationSeed({ surahNumber: sNum, ayahNumber: aNum, returnView: 'reading' });
              setActiveView('memorization');
            }}
          />
        )}

        {/* 3. Android Quran Recitation Player View */}
        {activeView === 'recitation' && (
          <AndroidRecitationView
            currentSurah={currentSurah}
            activeAyahNumber={activeAyahNumber}
            isPlaying={isPlayingAudio}
            currentTime={currentTime}
            duration={duration}
            playbackSpeed={playbackSpeed}
            repeatVerse={repeatVerse}
            onBackToDashboard={() => {
              if (revelationJumpActive) {
                setRevelationJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('revelation_detail');
              } else if (chronicleJumpActive) {
                setChronicleJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('islam_chronicle');
              } else if (hubJumpActive) {
                setHubJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('sacred_hub');
              } else if (timelineJumpActive) {
                setTimelineJumpActive(false);
                setIsFavoriteReading(false);
                setActiveView('timeline');
              } else {
                setActiveView(isFavoriteReading ? 'favorites' : 'dashboard');
              }
            }}
            onTogglePlayPause={handleTogglePlayPause}
            onNextAyah={handleNextAyah}
            onPrevAyah={handlePrevAyah}
            onToggleRepeatVerse={() => setRepeatVerse(!repeatVerse)}
            onChangeSpeed={(spd) => {
              setPlaybackSpeed(spd);
              if (audioRef.current) audioRef.current.playbackRate = spd;
              if (usingSpeechForPhaseRef.current && isPlayingAudio) {
                offlineSpeech.setSpeed(spd);
              }
            }}
            onSeekTime={handleSeekAudio}
            onSelectSurah={(num) => {
              offlineSpeech.stop();
              setCurrentSurahNumber(num);
              setActiveAyahNumber(1);
              setCurrentAudioPhase(getStartingPhaseForMode(profile.recitationLanguageMode || 'arabic'));
            }}
            onSelectAyah={(num) => {
              offlineSpeech.stop();
              setActiveAyahNumber(num);
              setCurrentAudioPhase(getStartingPhaseForMode(profile.recitationLanguageMode || 'arabic'));
            }}
            onPlayAyah={(num) => handlePlayAyahInReciter(num)}
            onAddBookmark={handleInitiateBookmark}
            profile={profile}
            onOpenSettings={handleOpenSettings}
            onOpenTafsir={handleOpenTafsir}
            onToggleFavoriteSurah={handleToggleFavoriteSurah}
            isFavoriteSurah={isFavorite}
            onUpdateProfile={handleUpdateProfile}
            currentAudioPhase={getActiveAudioPhase()}
            isCurrentSurahAudioOffline={isCurrentSurahAudioOffline}
            isCurrentSurahUrduAudioOffline={isCurrentSurahUrduAudioOffline}
            isCurrentSurahDualAudioOffline={isCurrentSurahDualAudioOffline}
            urduAudioSyncProgress={urduAudioSyncProgress}
            recitationSyncProgress={recitationSyncProgress}
            offlineSpeechReady={offlineSpeechReady}
            isOnline={isOnline}
            surahAudioDownloadProgress={surahAudioDownloadProgress}
            onDownloadCurrentSurahOffline={() => handleDownloadSurah(currentSurahNumber)}
            onOpenOfflineManager={() => {
              setProfileInitialTab('offline');
              setIsProfileOpen(true);
            }}
            ayahLoopRange={ayahLoopRange}
            onUpdateAyahLoopRange={setAyahLoopRange}
          />
        )}

        {/* 4. Qibla Direction Finder View */}
        {activeView === 'qibla' && (
          <QiblaFinderView onBackToDashboard={() => setActiveView('dashboard')} />
        )}

        {/* 5. Settings Tab View (Opens in new dedicated tab with Back button) */}
        {activeView === 'settings' && (
          <AndroidSettingsSheet
            isOpen={true}
            onClose={handleCloseSettings}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            darkMode={darkMode}
            onToggleDarkMode={handleToggleDarkMode}
            onOpenBookmarks={() => {
              setProfileInitialTab('bookmarks');
              setIsProfileOpen(true);
            }}
            onOpenOfflineManager={() => {
              setProfileInitialTab('offline');
              setIsProfileOpen(true);
            }}
            onBackupRestored={handleBackupRestored}
            onOpenRamadanSanctuary={() => setActiveView('ramadan_sanctuary')}
          />
        )}

        {/* 6. Sahih Hadith Library View (Start Hadith Reading) */}
        {activeView === 'hadith_library' && (
          <HadithLibraryView
            onBackToDashboard={() => setActiveView('dashboard')}
            onStartJourney={() => {
              setSelectedHadithTopicId(undefined);
              setActiveView('hadith_journey');
            }}
            onHadithStudied={handleHadithStudied}
          />
        )}

        {/* 7. Sahih Hadith Journey View (Start Hadith Journey - Topic Chapters & Lessons) */}
        {activeView === 'hadith_journey' && (
          <HadithJourneyView
            onBackToDashboard={() => setActiveView('dashboard')}
            onOpenLibrary={() => setActiveView('hadith_library')}
            onHadithStudied={handleHadithStudied}
            initialTopicId={selectedHadithTopicId}
          />
        )}

        {/* 8. Smart Digital Tasbih Full Tab View */}
        {activeView === 'tasbih' && (
          <SmartTasbihView
            onBackToDashboard={() => setActiveView('dashboard')}
            onDhikrCountUpdated={() => handleIncrementDhikr(1)}
          />
        )}

        {/* 9. Daily Inspiration Full Tab View */}
        {activeView === 'inspiration' && (
          <DailyInspirationView
            onBackToDashboard={() => setActiveView('dashboard')}
          />
        )}

        {/* 10. Personalized Khatmah & Quran Analysis Full Tab View */}
        {activeView === 'khatmah' && (
          <KhatmahPlannerView
            onBackToDashboard={() => setActiveView('dashboard')}
            onStartReadingAtPage={(pageNum) => {
              const approxSurah = Math.min(114, Math.max(1, Math.floor(pageNum / 5.5) + 1));
              setCurrentSurahNumber(approxSurah);
              setActiveAyahNumber(1);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onReadingMarked={(pagesRead) => handleVerseRead(pagesRead * 15)}
          />
        )}

        {/* 11. Iman Level & Deep Spiritual Analysis Full Tab View */}
        {activeView === 'iman' && (
          <ImanAnalysisView
            imanRecord={imanRecord}
            profile={profile}
            prayerStatus={prayerStatus}
            streak={streakInfo.currentStreak}
            onUpdateImanRecord={handleUpdateImanRecord}
            onTogglePrayer={handleTogglePrayer}
            onBackToDashboard={() => setActiveView('dashboard')}
            onStartReading={() => setActiveView('surah_list')}
            onOpenSmartTasbih={() => setActiveView('tasbih')}
            onOpenHadithJourney={() => {
              setSelectedHadithTopicId(undefined);
              setActiveView('hadith_journey');
            }}
          />
        )}

        {/* 12. Favorite Surahs Dedicated Tab View */}
        {activeView === 'favorites' && (
          <FavoriteSurahsView
            onBackToDashboard={() => setActiveView('dashboard')}
            onReadSurah={(surahNum) => {
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setActiveAyahNumber(1);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onReciteSurah={(surahNum) => {
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setActiveAyahNumber(1);
              setActiveView('recitation');
            }}
            favoriteSurahs={profile.favoriteSurahs || []}
            onToggleFavorite={handleToggleFavoriteSurah}
            lastRead={profile.lastRead}
            profile={profile}
          />
        )}

        {/* 13. Offline Prophets & Sirah Vertical Timeline Study View */}
        {activeView === 'timeline' && (
          <ProphetsTimelineView
            profile={profile}
            onBackToDashboard={() => setActiveView('dashboard')}
            onOpenSettings={handleOpenSettings}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setTimelineJumpActive(true);
              setHubJumpActive(false);
              setChronicleJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onPlayAyahInReciter={(surahNum, ayahNum) => {
              setTimelineJumpActive(true);
              setHubJumpActive(false);
              setChronicleJumpActive(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveView('recitation');
              handlePlayAyahInReciter(ayahNum);
            }}
          />
        )}

        {/* 14. Dedicated Companions & Study Hub (Adhkar, 13 Studios, 40 Rabbana, 99 Names, Tajweed, Topics, Hifz, Jumuah & Hijri) */}
        {activeView === 'sacred_hub' && (
          <SacredCompanionsView
            initialTab={sacredHubTab}
            onTabChange={setSacredHubTab}
            onBackToDashboard={() => setActiveView('dashboard')}
            onDhikrIncrement={handleIncrementDhikr}
            onOpenWorshipSuite={(tab) => {
              setWorshipSuiteTab(tab);
              setSuiteReturnView('sacred_hub');
              setActiveView('worship_suite');
            }}
            onOpenQuranMastery={(tab) => {
              setPostcardSeed(null);
              setTadabburSeed(null);
              setQuranMasteryTab(tab);
              setSuiteReturnView('sacred_hub');
              setActiveView('quran_mastery');
            }}
            onOpenSeerahAtlas={(tab) => {
              setSeerahAtlasTab(tab);
              setSuiteReturnView('sacred_hub');
              setActiveView('seerah_atlas');
            }}
            onOpenLifeTools={(tab) => {
              setLifeToolsTab(tab);
              setSuiteReturnView('sacred_hub');
              setActiveView('life_tools');
            }}
            onOpenSalahEncyclopedia={() => {
              setSalahReturnView('sacred_hub');
              setActiveView('salah_encyclopedia');
            }}
            onOpenAyahInReader={(surahNum, ayahNum, opts) => {
              setHubJumpActive(true);
              setSuiteJumpOrigin(null);
              setTimelineJumpActive(false);
              setChronicleJumpActive(false);
              setInitialHifzMaskOverride(Boolean(opts?.enableHifzMask));
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onPlayAyahInReciter={(surahNum, ayahNum) => {
              setHubJumpActive(true);
              setSuiteJumpOrigin(null);
              setTimelineJumpActive(false);
              setChronicleJumpActive(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveView('recitation');
              handlePlayAyahInReciter(ayahNum);
            }}
          />
        )}

        {/* 15. Chronicle of Islam — Origins, How Quran Came Down, Wars & Sahih Hadiths (100% Offline) */}
        {activeView === 'islam_chronicle' && (
          <IslamChronicleView
            profile={profile}
            onBackToDashboard={() => setActiveView('dashboard')}
            onOpenProphetsTimeline={() => setActiveView('timeline')}
            onChapterStudied={handleHadithStudied}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setChronicleJumpActive(true);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onPlayAyahInReciter={(surahNum, ayahNum) => {
              setChronicleJumpActive(true);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveView('recitation');
              handlePlayAyahInReciter(ayahNum);
            }}
          />
        )}

        {/* 16. Islamic Hijri Calendar & Sacred Events Explorer (100% Offline) */}
        {activeView === 'islamic_calendar' && (
          <IslamicCalendarView
            onBackToDashboard={() => setActiveView('dashboard')}
            initialYear={calendarViewState?.year}
            initialMonth={calendarViewState?.month}
            onViewMonthChange={(year, month) => setCalendarViewState({ year, month })}
            onOpenDayDetail={(year, month, day) => {
              setSelectedCalendarDay({ year, month, day });
              setCalendarViewState({ year, month });
              setActiveView('islamic_day_detail');
            }}
            onOpenRamadanSanctuary={() => setActiveView('ramadan_sanctuary')}
            isRamadanPreviewMode={Boolean(profile.ramadanPreviewMode)}
            onToggleRamadanPreview={(enabled) =>
              handleUpdateProfile({ ramadanPreviewMode: enabled })
            }
          />
        )}

        {/* 16b. Dedicated Important Day Detail View (What Happened, Qur'an Verses & Hadith Actions) */}
        {activeView === 'islamic_day_detail' && selectedCalendarDay && (
          <IslamicDayDetailView
            hijriYear={selectedCalendarDay.year}
            hijriMonth={selectedCalendarDay.month}
            hijriDay={selectedCalendarDay.day}
            onBackToCalendar={() => setActiveView('islamic_calendar')}
            onSelectDay={(year, month, day) =>
              setSelectedCalendarDay({ year, month, day })
            }
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setDayDetailJumpActive(true);
              setCalendarJumpActive(false);
              setRamadanJumpActive(false);
              setChronicleJumpActive(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onOpenRamadanSanctuary={() => setActiveView('ramadan_sanctuary')}
          />
        )}

        {/* 17. Ramadan-Exclusive Sanctuary (Sahoor/Iftar Clock, 30-Day Fast & Qada, 30 Juz, 3 Ashras & Odd Nights) */}
        {activeView === 'ramadan_sanctuary' && (
          <RamadanSanctuaryView
            profile={profile}
            prayerStatus={prayerStatus}
            onUpdateProfile={handleUpdateProfile}
            onBackToDashboard={() => setActiveView('dashboard')}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setRamadanJumpActive(true);
              setSunnahDayJumpActive(false);
              setCalendarJumpActive(false);
              setChronicleJumpActive(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}

        {/* 18. The Prophetic Day — 24-Hour Golden Thread Sunnah Routine */}
        {activeView === 'sunnah_day' && (
          <SunnahDayTimelineView
            prayerStatus={prayerStatus}
            onBackToDashboard={() => setActiveView('dashboard')}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setSunnahDayJumpActive(true);
              setDayDetailJumpActive(false);
              setRamadanJumpActive(false);
              setCalendarJumpActive(false);
              setChronicleJumpActive(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}

        {/* 19. Chronological Revelation Golden Thread Timeline */}
        {activeView === 'revelation_timeline' && (
          <RevelationChronologyView
            profile={profile}
            onBackToDashboard={() => setActiveView('dashboard')}
            onSelectVerseDetail={(node) => {
              setSelectedRevelationNode(node);
              setActiveView('revelation_detail');
            }}
          />
        )}

        {/* 19b. Dedicated New Tab: Chronological Verse Detail with Hadith & Tafsir */}
        {activeView === 'revelation_detail' && selectedRevelationNode && (
          <RevelationVerseDetailView
            node={selectedRevelationNode}
            profile={profile}
            onBackToTimeline={() => setActiveView('revelation_timeline')}
            onSelectNode={(node) => setSelectedRevelationNode(node)}
            onOpenInReader={(surahNum, ayahNum) => {
              setRevelationJumpActive(true);
              setSunnahDayJumpActive(false);
              setDayDetailJumpActive(false);
              setRamadanJumpActive(false);
              setCalendarJumpActive(false);
              setChronicleJumpActive(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
            onPlayAyahInReciter={(surahNum, ayahNum) => {
              setRevelationJumpActive(true);
              setSunnahDayJumpActive(false);
              setDayDetailJumpActive(false);
              setRamadanJumpActive(false);
              setCalendarJumpActive(false);
              setChronicleJumpActive(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveView('recitation');
              handlePlayAyahInReciter(ayahNum);
            }}
          />
        )}

        {/* 20. Prophetic Favorites Encyclopedia (Prophet Muhammad ﷺ & 15 Noble Prophets) */}
        {activeView === 'prophetic_favorites' && (
          <PropheticFavoritesView
            onBackToDashboard={() => setActiveView('dashboard')}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setPropheticFavJumpActive(true);
              setSuiteJumpOrigin(null);
              setRevelationJumpActive(false);
              setSunnahDayJumpActive(false);
              setDayDetailJumpActive(false);
              setRamadanJumpActive(false);
              setCalendarJumpActive(false);
              setChronicleJumpActive(false);
              setTimelineJumpActive(false);
              setHubJumpActive(false);
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}

        {/* 21. Worship & Multi-School Fiqh Suite (Wudu/Salah Guide, 12 Rawatib/Qaza, Tahajjud Night Clock) */}
        {activeView === 'worship_suite' && (
          <WorshipToolsSuiteView
            key={`worship_${worshipSuiteTab}`}
            initialTab={worshipSuiteTab}
            prayerStatus={prayerStatus}
            onBack={() => setActiveView(suiteReturnView)}
            onOpenSalahEncyclopedia={() => {
              setSalahReturnView('worship_suite');
              setActiveView('salah_encyclopedia');
            }}
          />
        )}

        {/* 21b. Complete Perfect Salah & Namaz Encyclopedia */}
        {activeView === 'salah_encyclopedia' && (
          <SalahEncyclopediaView
            onBack={() => setActiveView(salahReturnView)}
            onOpenStepByStep={() => {
              setWorshipSuiteTab('guide');
              setSuiteReturnView('sacred_hub');
              setActiveView('worship_suite');
            }}
          />
        )}

        {/* 22. Qur'an Mastery Suite (Makharij + Voice Check, SR Hifz + Mutashabihat, Tadabbur Notes, PNG Postcards) */}
        {activeView === 'quran_mastery' && (
          <QuranMasterySuiteView
            key={`mastery_${quranMasteryTab}_${postcardSeed?.reference || ''}_${tadabburSeed?.ayahNumber || ''}`}
            initialTab={quranMasteryTab}
            initialPostcardSeed={postcardSeed}
            initialTadabburSeed={tadabburSeed}
            onBack={() => setActiveView(suiteReturnView)}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setSuiteJumpOrigin('quran_mastery');
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}

        {/* 23. Seerah, Sahabah & Sacred Geography Atlas Suite */}
        {activeView === 'seerah_atlas' && (
          <SeerahAtlasSuiteView
            key={`seerah_${seerahAtlasTab}`}
            initialTab={seerahAtlasTab}
            onBack={() => setActiveView(suiteReturnView)}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setSuiteJumpOrigin('seerah_atlas');
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}

        {/* 24. Everyday Life Tools Suite (Heart Rescue & Istikharah, Zakah/Sadaqah/Missed Fasts, Prophetic Wellness) */}
        {activeView === 'life_tools' && (
          <LifeToolsSuiteView
            key={`life_${lifeToolsTab}`}
            initialTab={lifeToolsTab}
            onBack={() => setActiveView(suiteReturnView)}
            onOpenAyahInReader={(surahNum, ayahNum) => {
              setSuiteJumpOrigin('life_tools');
              setInitialHifzMaskOverride(false);
              setIsFavoriteReading(true);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}

        {/* 25. Surah-by-Surah Qur'an Memorization (Hifz) Studio */}
        {activeView === 'memorization' && (
          <QuranMemorizationView
            key={`hifz_${memorizationSeed.surahNumber || 'last'}_${memorizationSeed.ayahNumber || 1}`}
            profile={profile}
            initialSurahNumber={memorizationSeed.surahNumber}
            initialAyahNumber={memorizationSeed.ayahNumber}
            onBack={() => setActiveView(memorizationSeed.returnView || 'dashboard')}
            onOpenSurahInReader={(surahNum, ayahNum) => {
              setInitialHifzMaskOverride(false);
              setCurrentSurahNumber(surahNum);
              setTargetAyahOverride(ayahNum);
              setActiveAyahNumber(ayahNum);
              setStartInFullScreen(true);
              setActiveView('reading');
            }}
          />
        )}
        </Suspense>
      </div>

      <Suspense fallback={null}>
      {/* Fallback Settings Sheet if triggered via legacy modal state */}
      {isSettingsOpen && activeView !== 'settings' && (
        <AndroidSettingsSheet
          isOpen={true}
          onClose={handleCloseSettings}
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onOpenBookmarks={() => {
            setProfileInitialTab('bookmarks');
            setIsProfileOpen(true);
          }}
          onOpenOfflineManager={() => {
            setProfileInitialTab('offline');
            setIsProfileOpen(true);
          }}
          onBackupRestored={handleBackupRestored}
          onOpenRamadanSanctuary={() => setActiveView('ramadan_sanctuary')}
        />
      )}

      {/* Favorite Surahs Modal */}
      {isFavoritesModalOpen && (
        <FavoriteSurahsModal
          isOpen={true}
          onClose={() => setIsFavoritesModalOpen(false)}
          favoriteSurahs={profile.favoriteSurahs || []}
          onToggleFavorite={handleToggleFavoriteSurah}
          onSelectSurah={(sNum) => {
            setCurrentSurahNumber(sNum);
            setActiveAyahNumber(1);
            setActiveView('reading');
          }}
        />
      )}

      {/* Search Modal */}
      {isSearchOpen && (
        <SearchModal
          isOpen={true}
          onClose={() => setIsSearchOpen(false)}
          onSelectResult={(surahNum, ayahNum) => {
            setCurrentSurahNumber(surahNum);
            if (ayahNum) setActiveAyahNumber(ayahNum);
            setActiveView('reading');
          }}
          onSelectHadithChapter={(chapterId) => {
            setSelectedHadithTopicId(chapterId);
            setActiveView('hadith_journey');
          }}
        />
      )}

      {/* Iman Tracker & Tasbih Modal */}
      {isImanTrackerOpen && (
        <ImanTrackerModal
          isOpen={true}
          onClose={() => setIsImanTrackerOpen(false)}
          imanRecord={imanRecord}
          profile={profile}
          prayerStatus={prayerStatus}
          onUpdateImanRecord={handleUpdateImanRecord}
          streak={streakInfo.currentStreak}
        />
      )}

      {/* User Profile, Goals & Audio Bookmarks Modal */}
      {isProfileOpen && (
        <UserProfileModal
          isOpen={true}
          onClose={() => setIsProfileOpen(false)}
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
          streak={streakInfo.currentStreak}
          bestStreak={streakInfo.bestStreak}
          bookmarks={bookmarks}
          onPlayBookmark={handlePlayBookmark}
          onDeleteBookmark={handleDeleteBookmark}
          downloadedSurahs={downloadedSurahs}
          onDeleteDownloadedSurah={handleDeleteDownloadedSurah}
          onRefreshDownloadedSurahs={() => setDownloadedSurahs(getDownloadedSurahsList())}
          urduAudioSyncProgress={urduAudioSyncProgress}
          onUrduAudioSyncUpdate={setUrduAudioSyncProgress}
          recitationSyncProgress={recitationSyncProgress}
          onRecitationSyncUpdate={setRecitationSyncProgress}
          initialTab={profileInitialTab}
          prayerStatus={prayerStatus}
          onOpenNotificationCenter={() => setIsNotificationCenterOpen(true)}
        />
      )}

      {/* Audio Bookmark Dialog */}
      {isBookmarkDialogOpen && pendingBookmark && currentSurah && (
        <AudioBookmarkDialog
          isOpen={true}
          onClose={() => {
            setIsBookmarkDialogOpen(false);
            setPendingBookmark(null);
          }}
          surahNumber={currentSurah.number}
          surahName={currentSurah.nameEnglish}
          ayahNumber={pendingBookmark.ayahNumber}
          timestampSeconds={pendingBookmark.timestampSeconds}
          reciterId={profile.preferredReciter}
          onSave={handleConfirmSaveBookmark}
        />
      )}

      {/* Tafsir & Hadith Deep Modal */}
      {isTafsirOpen && (
        <TafsirModal
          isOpen={true}
          onClose={() => {
            setIsTafsirOpen(false);
            setSelectedTafsirAyah(null);
          }}
          ayah={selectedTafsirAyah}
          surah={currentSurah}
          profile={profile}
          onPlayAyah={(num) => handlePlayAyahInReciter(num)}
          onBookmarkAyah={(num) => handleInitiateBookmark(num, 0)}
          onNavigateToAyah={(surahNum, ayahNum) => {
            setInitialHifzMaskOverride(false);
            setCurrentSurahNumber(surahNum);
            setTargetAyahOverride(ayahNum);
            setActiveAyahNumber(ayahNum);
            setStartInFullScreen(true);
            setActiveView('reading');
          }}
        />
      )}

      {/* 1. Smart Prayer Times & Live Adhan Schedule Modal */}
      {isPrayerTimesOpen && (
        <PrayerTimesModal
          isOpen={true}
          onClose={() => setIsPrayerTimesOpen(false)}
          prayerStatus={prayerStatus}
          onUpdatePrayerStatus={(st) => setPrayerStatus(st)}
          onTogglePrayer={handleTogglePrayer}
          prayersRecord={imanRecord.prayers}
          onOpenQibla={() => setActiveView('qibla')}
          onOpenNotifications={() => setIsNotificationCenterOpen(true)}
          onOpenWorshipSuite={(tab) => {
            setWorshipSuiteTab(tab);
            setSuiteReturnView('dashboard');
            setActiveView('worship_suite');
          }}
        />
      )}

      {/* 2. Push Notifications & Reminders Center Modal */}
      {isNotificationCenterOpen && (
        <NotificationCenterModal
          isOpen={true}
          onClose={() => setIsNotificationCenterOpen(false)}
          profile={profile}
          prayerStatus={prayerStatus}
          onUpdateProfile={handleUpdateProfile}
          onOpenPrayerSettings={() => setIsPrayerTimesOpen(true)}
        />
      )}
      </Suspense>
    </div>
  );
}
