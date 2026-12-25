import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Download,
  EyeOff,
  Mic,
  Pause,
  Play,
  Plus,
  Sparkles,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  MAKHRAJ_LETTERS,
  MAKHRAJ_ZONES,
  MakhrajZoneId,
  MUTASHABIHAT_PAIRS,
} from '../data/tajweedMakharijData';
import { ALL_SURAHS } from '../data/surahList';
import {
  getTodayCivilISO,
  HifzSpacedDeckItem,
  loadHifzSpacedDeck,
  loadTadabburNotes,
  saveHifzSpacedDeck,
  saveTadabburNotes,
  TadabburNoteItem,
  TadabburThemeTag,
} from '../utils/sanctuaryStorage';
import { HighlightedText, HighlightedArabicText } from './HighlightedText';

export type QuranMasteryTab = 'makharij' | 'hifz_sr' | 'tadabbur' | 'postcard';

export interface PostcardSeed {
  arabicText: string;
  englishText: string;
  reference: string;
}

export interface TadabburSeed {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  arabicSnippet: string;
}

interface QuranMasterySuiteViewProps {
  initialTab?: QuranMasteryTab;
  initialPostcardSeed?: PostcardSeed | null;
  initialTadabburSeed?: TadabburSeed | null;
  onBack: () => void;
  onOpenAyahInReader: (surahNumber: number, ayahNumber: number) => void;
}

const THEME_TAGS: TadabburThemeTag[] = [
  'Patience',
  'Gratitude',
  'Mercy',
  'Tawakkul',
  'Family',
  'Guidance',
  'Prophetic Duas',
];

const PRESET_POSTCARDS: PostcardSeed[] = [
  {
    arabicText: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    englishText: 'For indeed, with hardship comes ease. Indeed, with every hardship comes ease.',
    reference: 'Surah Ash-Sharh · 94:5–6',
  },
  {
    arabicText: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    englishText: 'Unquestionably, by the remembrance of Allah do hearts find tranquility.',
    reference: 'Surah Ar-Ra‘d · 13:28',
  },
  {
    arabicText: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    englishText: 'And whoever relies upon Allah — then He is sufficient for him.',
    reference: 'Surah At-Talaq · 65:3',
  },
  {
    arabicText: 'خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ',
    englishText: 'The best of people are those who bring the most benefit to mankind.',
    reference: 'Prophetic Hadith · Al-Mu‘jam al-Awsat',
  },
];

function speakArabicSample(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    u.rate = 0.78;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore
  }
}

export const QuranMasterySuiteView: React.FC<QuranMasterySuiteViewProps> = ({
  initialTab = 'makharij',
  initialPostcardSeed,
  initialTadabburSeed,
  onBack,
  onOpenAyahInReader,
}) => {
  const [activeTab, setActiveTab] = useState<QuranMasteryTab>(initialTab);

  // 1. Makharij & Voice Recorder State
  const [selectedZone, setSelectedZone] = useState<MakhrajZoneId>('jawf');
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const [isPlayingSelf, setIsPlayingSelf] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const selfAudioRef = useRef<HTMLAudioElement | null>(null);

  // 2. Spaced Repetition Hifz & Mutashabihat
  const [hifzSubTab, setHifzSubTab] = useState<'deck' | 'mutashabihat'>('deck');
  const [hifzDeck, setHifzDeck] = useState<HifzSpacedDeckItem[]>(() => loadHifzSpacedDeck());
  const [newSurahNum, setNewSurahNum] = useState<number>(114);
  const [newFromAyah, setNewFromAyah] = useState<number>(1);
  const [newToAyah, setNewToAyah] = useState<number>(6);
  const [newStage, setNewStage] = useState<'sabaq' | 'sabki' | 'manzil'>('sabaq');
  const [maskLevel, setMaskLevel] = useState<0 | 40 | 75>(40);

  // 3. Tadabbur Notes State
  const [notes, setNotes] = useState<TadabburNoteItem[]>(() => loadTadabburNotes());
  const [filterTag, setFilterTag] = useState<'All' | TadabburThemeTag>('All');
  const [draftSurahNum, setDraftSurahNum] = useState<number>(
    initialTadabburSeed?.surahNumber || 94
  );
  const [draftAyahNum, setDraftAyahNum] = useState<number>(initialTadabburSeed?.ayahNumber || 5);
  const [draftArabic, setDraftArabic] = useState<string>(
    initialTadabburSeed?.arabicSnippet || ''
  );
  const [draftTag, setDraftTag] = useState<TadabburThemeTag>('Patience');
  const [draftText, setDraftText] = useState<string>('');

  // 4. Calligraphic Postcard State
  const [cardArabic, setCardArabic] = useState<string>(
    initialPostcardSeed?.arabicText || PRESET_POSTCARDS[0].arabicText
  );
  const [cardEnglish, setCardEnglish] = useState<string>(
    initialPostcardSeed?.englishText || PRESET_POSTCARDS[0].englishText
  );
  const [cardRef, setCardRef] = useState<string>(
    initialPostcardSeed?.reference || PRESET_POSTCARDS[0].reference
  );
  const [cardTheme, setCardTheme] = useState<'obsidian_gold' | 'ivory_gold' | 'night_emerald'>(
    'obsidian_gold'
  );
  const [downloadConfirm, setDownloadConfirm] = useState(false);

  const filteredMakharij = useMemo(
    () => MAKHRAJ_LETTERS.filter((l) => l.zone === selectedZone),
    [selectedZone]
  );

  // Microphone recording handlers
  const handleToggleRecord = async () => {
    setRecordingError(null);
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setRecordingError('Microphone recording is unavailable in this browser context.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (recordedAudioUrl) URL.revokeObjectURL(recordedAudioUrl);
        setRecordedAudioUrl(URL.createObjectURL(blob));
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setRecordingError('Microphone access was denied or blocked. Allow mic access to compare your recitation.');
    }
  };

  const handleToggleSelfPlay = () => {
    if (!selfAudioRef.current || !recordedAudioUrl) return;
    if (isPlayingSelf) {
      selfAudioRef.current.pause();
      setIsPlayingSelf(false);
    } else {
      selfAudioRef.current.currentTime = 0;
      selfAudioRef.current.play().then(() => setIsPlayingSelf(true)).catch(() => {});
    }
  };

  // Spaced repetition review scoring
  const handleGradeHifz = (id: string, rating: 'hard' | 'good' | 'solid') => {
    const today = new Date();
    const updated = hifzDeck.map((item) => {
      if (item.id !== id) return item;
      const nextInterval =
        rating === 'hard' ? 1 : rating === 'good' ? Math.max(2, item.intervalDays * 2) : Math.max(5, item.intervalDays * 3);
      const nextEase =
        rating === 'hard'
          ? Math.max(1, item.easeScore - 1)
          : rating === 'good'
          ? item.easeScore
          : Math.min(5, item.easeScore + 1);
      const nextStage: HifzSpacedDeckItem['stage'] =
        nextInterval >= 10 ? 'manzil' : nextInterval >= 3 ? 'sabki' : 'sabaq';
      const nextDate = new Date(today.getTime() + nextInterval * 86400000);
      const nextReviewISO = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(
        2,
        '0'
      )}-${String(nextDate.getDate()).padStart(2, '0')}`;
      return {
        ...item,
        intervalDays: nextInterval,
        easeScore: nextEase,
        stage: nextStage,
        nextReviewISO,
      };
    });
    setHifzDeck(updated);
    saveHifzSpacedDeck(updated);
  };

  const handleAddHifzCard = () => {
    const surahMeta = ALL_SURAHS.find((s) => s.number === newSurahNum);
    if (!surahMeta) return;
    const newItem: HifzSpacedDeckItem = {
      id: `hifz_${Date.now()}`,
      surahNumber: surahMeta.number,
      surahName: surahMeta.nameEnglish,
      ayahFrom: Math.max(1, newFromAyah),
      ayahTo: Math.max(newFromAyah, newToAyah),
      stage: newStage,
      easeScore: 3,
      intervalDays: 1,
      nextReviewISO: getTodayCivilISO(),
    };
    const next = [newItem, ...hifzDeck];
    setHifzDeck(next);
    saveHifzSpacedDeck(next);
  };

  // Tadabbur Notes Handlers
  const handleSaveTadabbur = () => {
    if (!draftText.trim()) return;
    const surahMeta = ALL_SURAHS.find((s) => s.number === draftSurahNum);
    const entry: TadabburNoteItem = {
      id: `tad_${Date.now()}`,
      surahNumber: draftSurahNum,
      surahName: surahMeta?.nameEnglish || `Surah ${draftSurahNum}`,
      ayahNumber: Math.max(1, draftAyahNum),
      arabicSnippet: draftArabic.trim() || `${surahMeta?.nameArabic || ''} · ${draftAyahNum}`,
      themeTag: draftTag,
      note: draftText.trim(),
      updatedAt: new Date().toISOString(),
    };
    const next = [entry, ...notes];
    setNotes(next);
    saveTadabburNotes(next);
    setDraftText('');
  };

  const filteredNotes = useMemo(
    () => (filterTag === 'All' ? notes : notes.filter((n) => n.themeTag === filterTag)),
    [notes, filterTag]
  );

  // Canvas Calligraphic Postcard Download
  const handleDownloadPostcardPng = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bg =
        cardTheme === 'obsidian_gold'
          ? '#0A0A0A'
          : cardTheme === 'night_emerald'
          ? '#071711'
          : '#FBF8F0';
      const fg = cardTheme === 'ivory_gold' ? '#111111' : '#FFFFFF';
      const gold = '#D4AF37';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Double gold frame
      ctx.strokeStyle = gold;
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, 984, 1254);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(64, 64, 952, 1222);

      // Header mark
      ctx.fillStyle = gold;
      ctx.font = 'bold 28px serif';
      ctx.textAlign = 'center';
      ctx.fillText('AN-NUR · SACRED REFLECTION', 540, 145);

      // Arabic text centered (simple word-wrap)
      ctx.fillStyle = cardTheme === 'ivory_gold' ? '#8A6412' : '#F3D578';
      ctx.font = 'bold 54px "Amiri Quran", "Amiri", serif';
      ctx.direction = 'rtl';
      const arabicWords = cardArabic.split(' ');
      let arLine = '';
      let arY = 420;
      for (const word of arabicWords) {
        const test = arLine ? `${arLine} ${word}` : word;
        if (ctx.measureText(test).width > 820) {
          ctx.fillText(arLine, 540, arY);
          arLine = word;
          arY += 90;
        } else {
          arLine = test;
        }
      }
      if (arLine) ctx.fillText(arLine, 540, arY);

      // Divider
      ctx.direction = 'ltr';
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(410, arY + 75);
      ctx.lineTo(670, arY + 75);
      ctx.stroke();

      // English translation wrap
      ctx.fillStyle = fg;
      ctx.font = '500 34px sans-serif';
      const enWords = cardEnglish.split(' ');
      let enLine = '';
      let enY = arY + 150;
      for (const word of enWords) {
        const test = enLine ? `${enLine} ${word}` : word;
        if (ctx.measureText(test).width > 820) {
          ctx.fillText(test.replace(` ${word}`, ''), 540, enY);
          enLine = word;
          enY += 52;
        } else {
          enLine = test;
        }
      }
      if (enLine) ctx.fillText(enLine, 540, enY);

      // Footer reference
      ctx.fillStyle = gold;
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(cardRef, 540, 1210);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `annur-card-${Date.now()}.png`;
      a.click();
      setDownloadConfirm(true);
      setTimeout(() => setDownloadConfirm(false), 2500);
    } catch {
      // ignore canvas export issue
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-black text-black dark:text-white overflow-hidden select-none animate-view-enter">
      {/* Header */}
      <header className="px-4 pt-3 pb-3 border-b border-black/15 dark:border-white/15 bg-white dark:bg-black shrink-0 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onBack}
              className="min-h-[40px] min-w-[40px] rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center active:scale-95 transition-colors shrink-0"
              aria-label="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A7214] dark:text-[#E5C158] block truncate">
                Qur’an &amp; Tajweed Mastery Studio
              </span>
              <h1 className="text-base font-bold font-cinzel leading-tight truncate">
                Makharij · Hifz · Tadabbur · Cards
              </h1>
            </div>
          </div>
        </div>

        {/* 4 Studio Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pb-0.5">
          {[
            { id: 'makharij', label: 'Makharij & Voice' },
            { id: 'hifz_sr', label: 'Spaced Hifz' },
            { id: 'tadabbur', label: 'Tadabbur Notes' },
            { id: 'postcard', label: 'Verse Cards' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as QuranMasteryTab)}
              className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold text-center transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                  : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth-touch">
        {/* TAB 1: Makharij & Voice Self-Check */}
        {activeTab === 'makharij' && (
          <div className="space-y-4 pb-6">
            {/* Voice Recorder Practice Card */}
            <div className="p-3.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C158] dark:text-[#9A7214] block">
                    Pronunciation Self-Check
                  </span>
                  <h2 className="text-xs font-bold">
                    Record Your Recitation &amp; Listen Back
                  </h2>
                </div>
                <button
                  onClick={handleToggleRecord}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95 ${
                    isRecording
                      ? 'bg-[#D4AF37] text-black'
                      : 'bg-white text-black dark:bg-black dark:text-white'
                  }`}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Stop Rec</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-3.5 h-3.5" />
                      <span>Record Voice</span>
                    </>
                  )}
                </button>
              </div>

              {recordingError && (
                <p className="text-[11px] text-[#F3D578] dark:text-[#8A6412]">{recordingError}</p>
              )}

              {recordedAudioUrl && (
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/15 dark:border-black/15">
                  <audio
                    ref={selfAudioRef}
                    src={recordedAudioUrl}
                    onEnded={() => setIsPlayingSelf(false)}
                  />
                  <span className="text-[11px] opacity-80">Recording ready for comparison</span>
                  <button
                    onClick={handleToggleSelfPlay}
                    className="px-3 py-1 rounded-lg bg-[#D4AF37] text-black text-xs font-bold flex items-center gap-1"
                  >
                    {isPlayingSelf ? (
                      <>
                        <Pause className="w-3 h-3" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" />
                        <span>Play Mine</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Interactive SVG Vocal Tract Articulation Diagram */}
            <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                Tap Articulation Zone (5 Makharij Regions)
              </span>

              <div className="flex items-center gap-3">
                <svg viewBox="0 0 120 120" className="w-24 h-24 shrink-0" aria-hidden="true">
                  {/* Minimal head profile */}
                  <path
                    d="M35 18 C65 16 90 34 92 60 L98 68 L88 73 L89 83 L80 86 L76 108 L35 108 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.3"
                    strokeWidth="2.2"
                  />
                  {/* Khayshum (Nasal) */}
                  <circle
                    cx="78"
                    cy="52"
                    r="8"
                    onClick={() => setSelectedZone('khayshum')}
                    className="cursor-pointer transition-all"
                    fill={selectedZone === 'khayshum' ? '#D4AF37' : 'transparent'}
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                  {/* Shafatan (Lips) */}
                  <circle
                    cx="88"
                    cy="76"
                    r="7"
                    onClick={() => setSelectedZone('shafatan')}
                    className="cursor-pointer"
                    fill={selectedZone === 'shafatan' ? '#D4AF37' : 'transparent'}
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                  {/* Lisan (Tongue) */}
                  <ellipse
                    cx="66"
                    cy="73"
                    rx="14"
                    ry="7"
                    onClick={() => setSelectedZone('lisan')}
                    className="cursor-pointer"
                    fill={selectedZone === 'lisan' ? '#D4AF37' : 'transparent'}
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                  {/* Jawf (Cavity) */}
                  <circle
                    cx="62"
                    cy="58"
                    r="8"
                    onClick={() => setSelectedZone('jawf')}
                    className="cursor-pointer"
                    fill={selectedZone === 'jawf' ? '#D4AF37' : 'transparent'}
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                  {/* Halq (Throat) */}
                  <rect
                    x="42"
                    y="66"
                    width="11"
                    height="28"
                    rx="5"
                    onClick={() => setSelectedZone('halq')}
                    className="cursor-pointer"
                    fill={selectedZone === 'halq' ? '#D4AF37' : 'transparent'}
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                </svg>

                <div className="min-w-0 space-y-1">
                  {(() => {
                    const z = MAKHRAJ_ZONES.find((m) => m.id === selectedZone)!;
                    return (
                      <>
                        <span
                          dir="rtl"
                          className="font-quran text-base text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] block"
                        >
                          {z.nameArabic}
                        </span>
                        <h3 className="text-xs font-bold">{z.nameEnglish}</h3>
                        <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-snug">
                          {z.anatomicalDesc}
                        </p>
                      </>
                    );
                  })()}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
                {MAKHRAJ_ZONES.map((z) => (
                  <button
                    key={z.id}
                    onClick={() => setSelectedZone(z.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-xl border text-[11px] font-bold ${
                      selectedZone === z.id
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800'
                    }`}
                  >
                    {z.nameEnglish.split(' (')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Letter Cards */}
            <div className="space-y-3">
              {filteredMakharij.map((card) => (
                <article
                  key={card.id}
                  className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2.5 card-elevated"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10.5px] font-bold text-[#9A7214] dark:text-[#E5C158] block">
                        {card.exactPoint}
                      </span>
                      <h3 className="text-sm font-bold mt-0.5">{card.nameEnglish}</h3>
                      <span className="text-[11px] font-mono text-neutral-500">
                        Sound: {card.transliteration}
                      </span>
                    </div>
                    <span
                      dir="rtl"
                      className="font-quran text-2xl text-black dark:text-[#E5C158] [letter-spacing:0] shrink-0"
                    >
                      {card.letter}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    <HighlightedText text={card.howToArticulate} />
                  </p>

                  <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                    <strong className="text-black dark:text-white">Avoid:</strong>{' '}
                    <HighlightedText text={card.commonMistake} />
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-200/70 dark:border-neutral-800/70">
                    <span
                      dir="rtl"
                      className="font-quran text-base text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0]"
                    >
                      {card.quranPracticeWord}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => speakArabicSample(card.quranPracticeWord)}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold flex items-center gap-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Hear</span>
                      </button>
                      <button
                        onClick={() => onOpenAyahInReader(card.surahNumber, card.ayahNumber)}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center gap-1"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>{card.sampleVerseRef}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Spaced-Repetition Hifz & Mutashabihat */}
        {activeTab === 'hifz_sr' && (
          <div className="space-y-4 pb-6">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => setHifzSubTab('deck')}
                className={`min-h-[36px] rounded-xl text-xs font-bold ${
                  hifzSubTab === 'deck'
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Sabaq / Sabki / Manzil
              </button>
              <button
                onClick={() => setHifzSubTab('mutashabihat')}
                className={`min-h-[36px] rounded-xl text-xs font-bold ${
                  hifzSubTab === 'mutashabihat'
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Mutashabihat Guard
              </button>
            </div>

            {hifzSubTab === 'deck' ? (
              <>
                <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                    Add New Hifz Portion
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={newSurahNum}
                      onChange={(e) => setNewSurahNum(Number(e.target.value))}
                      className="col-span-3 min-h-[38px] px-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-bold"
                    >
                      {ALL_SURAHS.map((s) => (
                        <option key={s.number} value={s.number}>
                          {s.number}. {s.nameEnglish} ({s.numberOfAyahs} Ayahs)
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={newFromAyah}
                      onChange={(e) => setNewFromAyah(Number(e.target.value))}
                      placeholder="From"
                      className="min-h-[36px] px-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono"
                    />
                    <input
                      type="number"
                      min={1}
                      value={newToAyah}
                      onChange={(e) => setNewToAyah(Number(e.target.value))}
                      placeholder="To"
                      className="min-h-[36px] px-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono"
                    />
                    <select
                      value={newStage}
                      onChange={(e) => setNewStage(e.target.value as 'sabaq' | 'sabki' | 'manzil')}
                      className="min-h-[36px] px-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-bold"
                    >
                      <option value="sabaq">Sabaq (New)</option>
                      <option value="sabki">Sabki (Recent)</option>
                      <option value="manzil">Manzil (Old)</option>
                    </select>
                  </div>
                  <button
                    onClick={handleAddHifzCard}
                    className="w-full min-h-[38px] rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Review Schedule</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {hifzDeck.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold">
                              {item.surahName} ({item.ayahFrom}–{item.ayahTo})
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#FFF9E6] dark:bg-[#1E1807] border border-[#D4AF37]/40 text-[10px] font-bold uppercase text-[#9A7214] dark:text-[#E5C158]">
                              {item.stage}
                            </span>
                          </div>
                          <span className="text-[10.5px] text-neutral-500 font-mono">
                            Next Review: {item.nextReviewISO} · Interval: {item.intervalDays}d
                          </span>
                        </div>
                        <button
                          onClick={() => onOpenAyahInReader(item.surahNumber, item.ayahFrom)}
                          className="min-h-[34px] px-2.5 py-1 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold whitespace-nowrap"
                        >
                          Practice
                        </button>
                      </div>

                      {item.mistakeNotes && (
                        <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                          {item.mistakeNotes}
                        </p>
                      )}

                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          onClick={() => handleGradeHifz(item.id, 'hard')}
                          className="min-h-[34px] rounded-xl border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold"
                        >
                          Hesitated (1d)
                        </button>
                        <button
                          onClick={() => handleGradeHifz(item.id, 'good')}
                          className="min-h-[34px] rounded-xl border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold"
                        >
                          Good ({Math.max(2, item.intervalDays * 2)}d)
                        </button>
                        <button
                          onClick={() => handleGradeHifz(item.id, 'solid')}
                          className="min-h-[34px] rounded-xl bg-[#D4AF37] text-black text-[11px] font-bold"
                        >
                          Solid ({Math.max(5, item.intervalDays * 3)}d)
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <EyeOff className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#E5C158]" />
                    <span>Word Blur Level</span>
                  </span>
                  <div className="flex items-center gap-1">
                    {([0, 40, 75] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setMaskLevel(lvl)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                          maskLevel === lvl
                            ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                            : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700'
                        }`}
                      >
                        {lvl === 0 ? 'Show All' : `${lvl}% Hidden`}
                      </button>
                    ))}
                  </div>
                </div>

                {MUTASHABIHAT_PAIRS.map((pair) => (
                  <div
                    key={pair.id}
                    className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-3"
                  >
                    <h3 className="text-xs font-bold font-cinzel text-[#9A7214] dark:text-[#E5C158]">
                      {pair.title}
                    </h3>

                    {[pair.verseA, pair.verseB].map((v, idx) => (
                      <div
                        key={v.ref}
                        className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold">{v.ref}</span>
                          <button
                            onClick={() => onOpenAyahInReader(v.surah, v.ayah)}
                            className="text-[10.5px] font-bold text-[#9A7214] dark:text-[#E5C158] hover:underline"
                          >
                            Open Ayah →
                          </button>
                        </div>
                        <p
                          dir="rtl"
                          className={`font-quran text-lg [letter-spacing:0] text-right transition-all ${
                            maskLevel === 75 && idx === 1
                              ? 'blur-[4px] hover:blur-none'
                              : maskLevel === 40 && idx === 1
                              ? 'opacity-45 hover:opacity-100'
                              : ''
                          }`}
                        >
                          <HighlightedArabicText text={v.arabic} />
                        </p>
                        <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                          <HighlightedText text={v.clue} />
                        </p>
                      </div>
                    ))}

                    <p className="text-[11.5px] text-black dark:text-white bg-[#FFF9E6] dark:bg-[#1E1807] p-2.5 rounded-xl border border-[#D4AF37]/40">
                      <strong>Anchor:</strong> <HighlightedText text={pair.memoryAnchor} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Personal Tadabbur Notes & Theme Collections */}
        {activeTab === 'tadabbur' && (
          <div className="space-y-4 pb-6">
            {/* Compose Tadabbur Reflection */}
            <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                Write Personal Verse Reflection (Tadabbur)
              </span>

              <div className="grid grid-cols-3 gap-2">
                <select
                  value={draftSurahNum}
                  onChange={(e) => setDraftSurahNum(Number(e.target.value))}
                  className="col-span-2 min-h-[36px] px-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-bold"
                >
                  {ALL_SURAHS.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {s.nameEnglish}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  value={draftAyahNum}
                  onChange={(e) => setDraftAyahNum(Number(e.target.value))}
                  placeholder="Ayah"
                  className="min-h-[36px] px-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
                {THEME_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setDraftTag(tag)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-bold ${
                      draftTag === tag
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {draftArabic && (
                <p
                  dir="rtl"
                  className="font-quran text-base text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] text-right"
                >
                  {draftArabic}
                </p>
              )}

              <textarea
                rows={3}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="What lesson touched your heart in this Ayah?"
                className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs focus:outline-none focus:border-black dark:focus:border-white"
              />

              <button
                onClick={handleSaveTadabbur}
                className="w-full min-h-[38px] rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold active:scale-95"
              >
                Save Tadabbur Note
              </button>
            </div>

            {/* Filter By Theme Collection */}
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {(['All', ...THEME_TAGS] as const).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-xl border text-[11px] font-bold ${
                    filterTag === tag
                      ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                      : 'bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredNotes.map((n) => (
                <article
                  key={n.id}
                  className="p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#9A7214] dark:text-[#E5C158]">
                      {n.surahName} {n.surahNumber}:{n.ayahNumber} · {n.themeTag}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onOpenAyahInReader(n.surahNumber, n.ayahNumber)}
                        className="px-2 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black text-[10.5px] font-bold"
                      >
                        Read
                      </button>
                      <button
                        onClick={() => {
                          const next = notes.filter((x) => x.id !== n.id);
                          setNotes(next);
                          saveTadabburNotes(next);
                        }}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-black dark:hover:text-white"
                        aria-label="Delete note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  {n.arabicSnippet && (
                    <p
                      dir="rtl"
                      className="font-quran text-lg [letter-spacing:0] text-right leading-relaxed"
                    >
                      {n.arabicSnippet}
                    </p>
                  )}
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {n.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Calligraphic Postcard Studio */}
        {activeTab === 'postcard' && (
          <div className="space-y-4 pb-6">
            {/* Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {PRESET_POSTCARDS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCardArabic(p.arabicText);
                    setCardEnglish(p.englishText);
                    setCardRef(p.reference);
                  }}
                  className="min-h-[34px] px-3 py-1 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-[11px] font-bold"
                >
                  {p.reference}
                </button>
              ))}
            </div>

            {/* Live Card Preview */}
            <div
              className={`p-6 rounded-3xl border-2 border-[#D4AF37] text-center space-y-4 shadow-lg transition-colors ${
                cardTheme === 'obsidian_gold'
                  ? 'bg-[#0A0A0A] text-white'
                  : cardTheme === 'night_emerald'
                  ? 'bg-[#071711] text-white'
                  : 'bg-[#FBF8F0] text-black'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] block">
                An-Nur · Sacred Reflection
              </span>
              <p
                dir="rtl"
                className={`font-quran text-2xl [letter-spacing:0] leading-loose ${
                  cardTheme === 'ivory_gold' ? 'text-[#8A6412]' : 'text-[#F3D578]'
                }`}
              >
                {cardArabic}
              </p>
              <div className="w-20 h-[1.5px] bg-[#D4AF37]/70 mx-auto" />
              <p className="text-xs leading-relaxed opacity-90">{cardEnglish}</p>
              <span className="text-[11px] font-bold text-[#D4AF37] block">{cardRef}</span>
            </div>

            {/* Theme + Customization */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'obsidian_gold', label: 'Obsidian Gold' },
                { id: 'ivory_gold', label: 'Ivory Classic' },
                { id: 'night_emerald', label: 'Night Emerald' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() =>
                    setCardTheme(t.id as 'obsidian_gold' | 'ivory_gold' | 'night_emerald')
                  }
                  className={`min-h-[36px] px-2 rounded-xl border text-[11px] font-bold ${
                    cardTheme === t.id
                      ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                      : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <textarea
                rows={2}
                dir="rtl"
                value={cardArabic}
                onChange={(e) => setCardArabic(e.target.value)}
                placeholder="Arabic verse or Hadith"
                className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 font-quran text-base [letter-spacing:0]"
              />
              <textarea
                rows={2}
                value={cardEnglish}
                onChange={(e) => setCardEnglish(e.target.value)}
                placeholder="Translation"
                className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 text-xs"
              />
              <input
                type="text"
                value={cardRef}
                onChange={(e) => setCardRef(e.target.value)}
                placeholder="Reference"
                className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 text-xs font-bold"
              />
            </div>

            <button
              onClick={handleDownloadPostcardPng}
              className="w-full min-h-[44px] rounded-2xl bg-[#D4AF37] text-black text-xs font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              {downloadConfirm ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>PNG Postcard Saved!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Save High-Res PNG Card</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
