import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { PRAYER_SCHOOL_META, PrayerSchool, PrayerStatus } from '../utils/prayerTimes';
import {
  RAWATIB_DEFINITIONS,
  SALAH_STEPS,
  SalahStep,
  WUDU_STEPS,
} from '../data/worshipAndWellnessData';
import {
  loadQazaLedger,
  loadRawatibToday,
  QazaPrayerKey,
  saveQazaLedger,
  saveRawatibToday,
} from '../utils/sanctuaryStorage';
import { playGentleChime } from '../utils/notifications';
import { HighlightedText, HighlightedArabicText } from './HighlightedText';

export type WorshipSuiteTab = 'guide' | 'rawatib_qaza' | 'bedside_clock';

interface WorshipToolsSuiteViewProps {
  initialTab?: WorshipSuiteTab;
  prayerStatus: PrayerStatus;
  onBack: () => void;
  onOpenSalahEncyclopedia?: () => void;
}

function speakArabicPhrase(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech unavailable
  }
}

const SalahPostureGlyph: React.FC<{ posture: SalahStep['postureKey'] }> = ({ posture }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12 shrink-0 text-black dark:text-[#E5C158]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {posture === 'standing' && (
        <>
          <circle cx="32" cy="14" r="5" />
          <path d="M32 19v18M22 25l-5-7M42 25l5-7M32 37l-5 19M32 37l5 19M22 25h20" />
        </>
      )}
      {posture === 'hands_folded' && (
        <>
          <circle cx="32" cy="14" r="5" />
          <path d="M32 19v19M32 24l-7 5 7 2M32 24l7 5-7 2M32 38l-5 18M32 38l5 18" />
        </>
      )}
      {posture === 'bowing' && (
        <>
          <circle cx="46" cy="24" r="4.5" />
          <path d="M42 26H22M22 26v28M22 26l-3 28M37 26l-5 16" />
        </>
      )}
      {posture === 'rising' && (
        <>
          <circle cx="32" cy="14" r="5" />
          <path d="M32 19v19M32 23l-6 13M32 23l6 13M32 38l-4 18M32 38l4 18" />
        </>
      )}
      {posture === 'prostrating' && (
        <>
          <circle cx="48" cy="46" r="4.2" />
          <path d="M10 52h44M18 52V38l10-10 16 15M44 48l3 4" />
        </>
      )}
      {posture === 'sitting' && (
        <>
          <circle cx="28" cy="20" r="4.8" />
          <path d="M28 25v17M28 29l9 8M16 50h24M28 42l12 8M28 42l-10 8" />
        </>
      )}
      {posture === 'salam' && (
        <>
          <circle cx="28" cy="20" r="4.8" />
          <path d="M24 20h-4M32 20h4M28 25v17M16 50h24M28 42l12 8M28 42l-10 8" />
        </>
      )}
    </svg>
  );
};

export const WorshipToolsSuiteView: React.FC<WorshipToolsSuiteViewProps> = ({
  initialTab = 'guide',
  prayerStatus,
  onBack,
  onOpenSalahEncyclopedia,
}) => {
  const [activeTab, setActiveTab] = useState<WorshipSuiteTab>(initialTab);
  const [selectedSchool, setSelectedSchool] = useState<PrayerSchool>(
    prayerStatus.school || 'Hanafi'
  );
  const [guideMode, setGuideMode] = useState<'salah' | 'wudu'>('salah');

  const [rawatib, setRawatib] = useState(() => loadRawatibToday());
  const [qaza, setQaza] = useState(() => loadQazaLedger());
  const [qazaYearsInput, setQazaYearsInput] = useState<string>('1');

  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    if (activeTab !== 'bedside_clock') return;
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [activeTab]);

  const toggleRawatib = (id: keyof Omit<typeof rawatib, 'dateISO'>) => {
    const next = { ...rawatib, [id]: !rawatib[id] };
    setRawatib(next);
    saveRawatibToday(next);
  };

  const completedRakahsToday = useMemo(() => {
    return RAWATIB_DEFINITIONS.reduce((acc, item) => {
      return acc + (rawatib[item.id] ? item.rakahs : 0);
    }, 0);
  }, [rawatib]);

  const adjustQaza = (key: QazaPrayerKey, delta: number) => {
    const curVal = qaza.balances[key] || 0;
    const nextVal = Math.max(0, curVal + delta);
    const madeUpDelta = delta < 0 && curVal > 0 ? 1 : 0;
    const next = {
      balances: { ...qaza.balances, [key]: nextVal },
      completedToday: qaza.completedToday + madeUpDelta,
      totalMadeUp: qaza.totalMadeUp + madeUpDelta,
    };
    setQaza(next);
    saveQazaLedger(next);
  };

  const addYearsToQaza = () => {
    const yrs = Math.max(0, Math.min(80, Number(qazaYearsInput) || 0));
    if (!yrs) return;
    const days = Math.round(yrs * 365);
    const next = {
      ...qaza,
      balances: {
        fajr: qaza.balances.fajr + days,
        dhuhr: qaza.balances.dhuhr + days,
        asr: qaza.balances.asr + days,
        maghrib: qaza.balances.maghrib + days,
        isha: qaza.balances.isha + days,
        witr: qaza.balances.witr + days,
      },
    };
    setQaza(next);
    saveQazaLedger(next);
  };

  const totalQazaRemaining = useMemo(
    () => Object.values(qaza.balances).reduce((a, b) => a + b, 0),
    [qaza.balances]
  );

  // Bedside clock derived info
  const tahajjudItem = prayerStatus.prayers.find((p) => p.id === 'tahajjud');
  const fajrItem = prayerStatus.prayers.find((p) => p.id === 'fajr');
  const clockDisplay = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  if (activeTab === 'bedside_clock') {
    return (
      <div className="flex-1 flex flex-col bg-[#080705] text-[#F7E7B8] select-none animate-view-enter overflow-y-auto p-5 justify-between">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={onBack}
            className="min-h-[40px] px-3 rounded-full border border-[#D4AF37]/40 bg-black/50 text-[#F7E7B8] text-xs font-bold flex items-center gap-1.5 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('guide')}
              className="min-h-[38px] px-3 rounded-full border border-[#D4AF37]/30 text-[11px] font-bold text-[#E5C158] whitespace-nowrap"
            >
              Salah Guide
            </button>
            <button
              onClick={() => playGentleChime()}
              className="min-h-[38px] px-3 rounded-full border border-[#D4AF37]/30 text-[11px] font-bold text-[#E5C158] flex items-center gap-1 whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Chime</span>
            </button>
          </div>
        </div>

        <div className="my-auto py-8 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Moon className="w-4 h-4" />
            <span>Night Sanctuary Clock</span>
          </div>

          <div className="text-4xl sm:text-5xl font-mono font-bold tracking-tight tabular-nums text-[#FFF5D6]">
            {clockDisplay}
          </div>

          <p className="text-xs text-[#E5C158]/80 font-medium">
            {prayerStatus.locationName} · {PRAYER_SCHOOL_META[prayerStatus.school || 'Hanafi'].shortName} Fiqh
          </p>

          <div className="w-full max-w-sm grid grid-cols-2 gap-3 text-left">
            <div className="p-3.5 rounded-2xl border border-[#D4AF37]/35 bg-[#120F07]">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#D4AF37]/80 block">
                Final Third / Tahajjud
              </span>
              <span className="text-lg font-mono font-bold tabular-nums text-[#FFF5D6] block mt-1">
                {tahajjudItem?.timeString || '03:45 AM'}
              </span>
              <span className="text-[10.5px] text-[#E5C158]/75">
                Fajr at {fajrItem?.timeString || '—'}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl border border-[#D4AF37]/35 bg-[#120F07]">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#D4AF37]/80 block">
                Next Prayer
              </span>
              <span className="text-lg font-bold text-[#FFF5D6] block mt-1">
                {prayerStatus.nextPrayer?.name || 'Fajr'}
              </span>
              <span className="text-[10.5px] font-mono tabular-nums text-[#E5C158]/75">
                {prayerStatus.nextPrayer?.timeString} · in {prayerStatus.timeUntilNext}
              </span>
            </div>
          </div>

          <div className="w-full max-w-sm p-4 rounded-2xl border border-[#D4AF37]/25 bg-[#100D06] text-center space-y-2">
            <p dir="rtl" className="font-quran text-xl text-[#F3D578] [letter-spacing:0]">
              بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا
            </p>
            <p className="text-xs text-[#E5C158]/85">
              “In Your Name, O Allah, I die and I live.” · Lie gently on your right side and recite Ayat al-Kursi &amp; Three Quls.
            </p>
          </div>
        </div>

        <div className="text-center text-[11px] text-[#E5C158]/60">
          Screen stays calm and glare-free for night &amp; pre-Fajr waking
        </div>
      </div>
    );
  }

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
                Worship &amp; Fiqh Companions
              </span>
              <h1 className="text-base font-bold font-cinzel leading-tight truncate">
                Salah, Rawatib &amp; Night Clock
              </h1>
            </div>
          </div>
        </div>

        {/* 3 Studio Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
          {[
            { id: 'guide', label: 'Wudu & Salah' },
            { id: 'rawatib_qaza', label: 'Rawatib & Qaza' },
            { id: 'bedside_clock', label: 'Night Clock' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as WorshipSuiteTab)}
              className={`min-h-[38px] px-2 py-1.5 rounded-xl text-[11.5px] font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth-touch">
        {activeTab === 'guide' && (
          <>
            {onOpenSalahEncyclopedia && (
              <button
                type="button"
                onClick={onOpenSalahEncyclopedia}
                className="w-full text-left p-3.5 rounded-2xl border border-[#C9A227]/45 bg-[#FAF6E8] dark:bg-[#19150A] flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F3EBD0] dark:hover:bg-[#231D0E] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-black dark:text-white leading-snug">
                    Open Complete Salah & Namaz Encyclopedia
                  </div>
                  <p className="text-[11px] text-[#7D6007] dark:text-[#E5C158] mt-0.5 leading-snug">
                    Daily matrix, Eid, Janazah, Eclipse, Istikharah, recitations & Sajdah Sahw
                  </p>
                </div>
                <Sparkles className="w-4 h-4 text-[#9A7B0C] dark:text-[#E5C158] shrink-0" />
              </button>
            )}

            {/* School Selector */}
            <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  School of Thought Notes
                </span>
                <div className="flex items-center gap-1">
                  {(['salah', 'wudu'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setGuideMode(m)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize whitespace-nowrap border ${
                        guideMode === m
                          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                          : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {m === 'salah' ? 'Salah (7 Steps)' : 'Wudu (7 Steps)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
                {(['Hanafi', 'Shafii', 'Maliki', 'Hanbali', 'Jafari'] as PrayerSchool[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSchool(s)}
                    className={`min-h-[36px] px-3 py-1 rounded-xl border text-xs font-bold transition-all ${
                      selectedSchool === s
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {PRAYER_SCHOOL_META[s].shortName}
                  </button>
                ))}
              </div>
            </div>

            {guideMode === 'salah' ? (
              <div className="space-y-3 pb-6">
                {SALAH_STEPS.map((step) => (
                  <article
                    key={step.stepNumber}
                    className={`p-4 rounded-2xl space-y-2.5 card-elevated ${
                      step.isCompulsory
                        ? 'border-[1.5px] border-[#C9A227] bg-gradient-to-b from-[#FFFDF5] to-[#FAF3DB] dark:from-[#1A1405] dark:to-[#100C03]'
                        : 'border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`p-2 rounded-xl border shrink-0 ${
                            step.isCompulsory
                              ? 'bg-white/90 dark:bg-black/50 border-[#C9A227]/50'
                              : 'bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800'
                          }`}
                        >
                          <SalahPostureGlyph posture={step.postureKey} />
                        </div>
                        <div className="min-w-0">
                          {step.isCompulsory && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F680C] dark:text-[#FFE074] block">
                              Compulsory Pillar (Fard)
                            </span>
                          )}
                          <h2 className="text-sm font-bold leading-snug">{step.title}</h2>
                          <p className="text-[11px] text-neutral-500 mt-0.5">{step.transliteration}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => speakArabicPhrase(step.arabicText)}
                        className="min-h-[38px] min-w-[38px] rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 flex items-center justify-center shrink-0 active:scale-95"
                        title="Listen Arabic recitation"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p
                      dir="rtl"
                      className="font-quran text-xl text-black dark:text-white [letter-spacing:0] leading-relaxed text-right"
                    >
                      <HighlightedArabicText text={step.arabicText} />
                    </p>

                    <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      <HighlightedText text={step.englishMeaning} />
                    </p>

                    <div className="p-2.5 rounded-xl bg-[#FFF9E6] dark:bg-[#1E1807] border border-[#D4AF37]/40 text-[11.5px]">
                      <strong className="text-[#9A7214] dark:text-[#E5C158]">
                        {PRAYER_SCHOOL_META[selectedSchool].name} Note:
                      </strong>{' '}
                      <span className="text-black dark:text-white">
                        <HighlightedText text={step.schoolNotes[selectedSchool]} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-3 pb-6">
                {WUDU_STEPS.map((step) => (
                  <article
                    key={step.stepNumber}
                    className={`p-4 rounded-2xl space-y-2 card-elevated ${
                      step.isCompulsory
                        ? 'border-[1.5px] border-[#C9A227] bg-gradient-to-b from-[#FFFDF5] to-[#FAF3DB] dark:from-[#1A1405] dark:to-[#100C03]'
                        : 'border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10.5px] font-bold uppercase tracking-wider ${
                          step.isCompulsory
                            ? 'text-[#8F680C] dark:text-[#FFE074]'
                            : 'text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {step.isCompulsory
                          ? `Step ${step.stepNumber} · Compulsory (Fard)`
                          : `Step ${step.stepNumber} · Sunnah`}
                      </span>
                      {step.arabicPhrase && (
                        <button
                          onClick={() => speakArabicPhrase(step.arabicPhrase!)}
                          className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-[11px] font-bold flex items-center gap-1"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Listen</span>
                        </button>
                      )}
                    </div>
                    <h2 className="text-sm font-bold">{step.title}</h2>
                    {step.arabicPhrase && (
                      <p
                        dir="rtl"
                        className="font-quran text-lg text-[#9A7214] dark:text-[#E5C158] [letter-spacing:0] text-right"
                      >
                        <HighlightedArabicText text={step.arabicPhrase} />
                      </p>
                    )}
                    <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      <HighlightedText text={step.englishInstruction} />
                    </p>
                    {step.schoolNotes[selectedSchool] && (
                      <div className="p-2.5 rounded-xl bg-[#FFF9E6] dark:bg-[#1E1807] border border-[#D4AF37]/40 text-[11.5px]">
                        <strong className="text-[#9A7214] dark:text-[#E5C158]">
                          {PRAYER_SCHOOL_META[selectedSchool].name}:
                        </strong>{' '}
                        {step.schoolNotes[selectedSchool]}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'rawatib_qaza' && (
          <div className="space-y-5 pb-6">
            {/* 12 Sunnah Rawatib + Voluntary Prayers */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold font-cinzel">Daily Sunnah Rawatib &amp; Witr</h2>
                  <p className="text-[11px] text-neutral-500">
                    Guarding the 12 Rawatib builds a house in Jannah (Sahih Muslim 728)
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FFF9E6] dark:bg-[#1E1807] border border-[#D4AF37]/50 text-xs font-bold tabular-nums text-[#9A7214] dark:text-[#E5C158]">
                  {completedRakahsToday} Rak‘ahs
                </span>
              </div>

              <div className="space-y-2">
                {RAWATIB_DEFINITIONS.map((item) => {
                  const done = Boolean(rawatib[item.id]);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleRawatib(item.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all card-elevated ${
                        done
                          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                          : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold">{item.title}</span>
                          <span className="text-[10px] font-mono opacity-75">
                            · {item.rakahs}R
                          </span>
                        </div>
                        <p className="text-[11px] opacity-75 leading-snug">{item.virtue}</p>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                            : 'border-neutral-400'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Qaza Missed Prayer Catch-Up Ledger */}
            <section className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold font-cinzel flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#E5C158]" />
                    <span>Qaza Catch-Up Ledger</span>
                  </h2>
                  <p className="text-[11px] text-neutral-500">
                    Steady calm makeup · {qaza.totalMadeUp} total prayed back
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold tabular-nums">
                  {totalQazaRemaining} left
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={80}
                  value={qazaYearsInput}
                  onChange={(e) => setQazaYearsInput(e.target.value)}
                  className="w-20 min-h-[38px] px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold"
                />
                <button
                  onClick={addYearsToQaza}
                  className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold active:scale-95"
                >
                  + Add {qazaYearsInput || 0} Year(s) of Prayers
                </button>
                <button
                  onClick={() => {
                    const reset = {
                      balances: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 },
                      completedToday: 0,
                      totalMadeUp: qaza.totalMadeUp,
                    };
                    setQaza(reset);
                    saveQazaLedger(reset);
                  }}
                  className="min-h-[38px] px-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400"
                  title="Reset Qaza balance"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'witr'] as QazaPrayerKey[]).map(
                  (key) => (
                    <div
                      key={key}
                      className="p-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold capitalize">{key}</span>
                        <span className="font-mono text-sm font-bold tabular-nums">
                          {qaza.balances[key]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => adjustQaza(key, -1)}
                          className="flex-1 min-h-[34px] rounded-lg bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95"
                        >
                          <Minus className="w-3 h-3" />
                          <span>Prayed 1</span>
                        </button>
                        <button
                          onClick={() => adjustQaza(key, 1)}
                          className="min-h-[34px] px-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-bold active:scale-95"
                          title={`Add 1 ${key}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
