import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  ALL_SALAH_TYPES,
  DAILY_PRAYER_MATRIX,
  RAWATIB_12_SUMMARY,
  RECITATION_STAGES,
  RecitationStage,
  SALAH_CATEGORIES,
  SALAH_RECITATIONS,
  SALAH_RULES_SECTIONS,
  SalahCategoryId,
  SalahTypeEntry,
} from '../data/salahEncyclopediaData';

export type SalahEncyclopediaTab = 'matrix' | 'types' | 'recitations' | 'rules';

interface SalahEncyclopediaViewProps {
  initialTab?: SalahEncyclopediaTab;
  onBack: () => void;
  onOpenStepByStep?: () => void;
}

function speakArabic(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/۝/g, ' ').replace(/\([^)]*\)/g, ' ');
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'ar-SA';
    utter.rate = 0.84;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech unavailable
  }
}

export const SalahEncyclopediaView: React.FC<SalahEncyclopediaViewProps> = ({
  initialTab = 'matrix',
  onBack,
  onOpenStepByStep,
}) => {
  const [activeTab, setActiveTab] = useState<SalahEncyclopediaTab>(initialTab);

  // Types filter & expanded state
  const [selectedCategory, setSelectedCategory] = useState<SalahCategoryId | 'all'>('all');
  const [typeSearch, setTypeSearch] = useState<string>('');
  const [expandedTypeId, setExpandedTypeId] = useState<string>('fajr');

  // Recitations stage filter
  const [selectedStage, setSelectedStage] = useState<RecitationStage | 'all'>('all');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const filteredTypes = useMemo(() => {
    const q = typeSearch.trim().toLowerCase();
    return ALL_SALAH_TYPES.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.arabicName.includes(q) ||
        item.rakahSummary.toLowerCase().includes(q) ||
        item.hadithSource.toLowerCase().includes(q) ||
        item.extraSpecialThings.some((line) => line.toLowerCase().includes(q)) ||
        item.recommendedSurahs.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, typeSearch]);

  const filteredRecitations = useMemo(() => {
    if (selectedStage === 'all') return SALAH_RECITATIONS;
    return SALAH_RECITATIONS.filter((r) => r.stage === selectedStage);
  }, [selectedStage]);

  const handleListen = (id: string, text: string) => {
    setSpeakingId(id);
    speakArabic(text);
    window.setTimeout(() => {
      setSpeakingId((cur) => (cur === id ? null : cur));
    }, 1800);
  };

  const jumpToSalahType = (id: string) => {
    setSelectedCategory('all');
    setTypeSearch('');
    setExpandedTypeId(id);
    setActiveTab('types');
  };

  const renderSalahCard = (item: SalahTypeEntry) => {
    const isExpanded = expandedTypeId === item.id;
    return (
      <article
        key={item.id}
        className={`rounded-2xl border transition-all overflow-hidden ${
          isExpanded
            ? 'border-[#C9A227]/60 bg-white dark:bg-[#111111] card-elevated'
            : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D]'
        }`}
      >
        <button
          type="button"
          onClick={() => setExpandedTypeId(isExpanded ? '' : item.id)}
          className="w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
        >
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-[14.5px] font-semibold tracking-tight text-black dark:text-white leading-snug">
                {item.title}
              </h3>
              <span
                dir="rtl"
                className="font-quran text-[17px] leading-relaxed text-[#9A7B0C] dark:text-[#E5C158] shrink-0 [letter-spacing:0]"
              >
                {item.arabicName}
              </span>
            </div>
            <p className="text-[12px] font-mono tabular-nums text-black/80 dark:text-white/80 leading-snug">
              {item.rakahSummary}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-black/55 dark:text-white/55">
              <span>{item.rulingLabel}</span>
            </div>
          </div>
          <span className="mt-1 p-1 rounded-full text-black/45 dark:text-white/45 shrink-0">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {isExpanded && (
          <div className="px-4 pb-4 pt-1 border-t border-black/8 dark:border-white/8 space-y-4 animate-view-enter">
            {/* Rak'ah Distribution Grid */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {item.rakahBreakdown.map((part, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#FAF8F2] dark:bg-white/[0.04] border border-black/8 dark:border-white/8 p-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[10.5px] uppercase tracking-[0.08em] font-semibold text-black/55 dark:text-white/55">
                      {part.label}
                    </span>
                    <span className="text-[13px] font-mono font-bold tabular-nums text-[#8F6F09] dark:text-[#E5C158]">
                      {part.count}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-black/75 dark:text-white/75 leading-relaxed mt-1">
                    {part.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Specs (Zero-pill clean lines) */}
            <div className="space-y-2 text-[12.5px] divide-y divide-black/6 dark:divide-white/6">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2 pt-0.5">
                <span className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-black/45 dark:text-white/45 shrink-0 w-24">
                  Time Window
                </span>
                <span className="text-black/85 dark:text-white/85 leading-relaxed">
                  {item.timeWindow}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2 pt-2">
                <span className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-black/45 dark:text-white/45 shrink-0 w-24">
                  When / Freq
                </span>
                <span className="text-black/85 dark:text-white/85 leading-relaxed">
                  {item.frequencyOrWhen}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2 pt-2">
                <span className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-black/45 dark:text-white/45 shrink-0 w-24">
                  Recitation
                </span>
                <span className="text-black/85 dark:text-white/85 leading-relaxed">
                  {item.recitationMode}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2 pt-2">
                <span className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-black/45 dark:text-white/45 shrink-0 w-24">
                  Surahs
                </span>
                <span className="text-black/85 dark:text-white/85 leading-relaxed">
                  {item.recommendedSurahs}
                </span>
              </div>
            </div>

            {/* Extra Special Things */}
            <div className="space-y-2">
              <h4 className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F6F09] dark:text-[#E5C158] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Special Rules & Extra Virtues
              </h4>
              <ul className="space-y-1.5">
                {item.extraSpecialThings.map((extra, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0" />
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-step How to Pray */}
            <div className="space-y-2">
              <h4 className="text-[11px] uppercase tracking-[0.12em] font-semibold text-black/60 dark:text-white/60">
                How to Perform
              </h4>
              <ol className="space-y-2">
                {item.stepByStep.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-black text-white dark:bg-[#E5C158] dark:text-black text-[10.5px] font-mono font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Sahih Hadith Proof */}
            <div className="rounded-xl bg-[#FAF6E8] dark:bg-[#19150A] border border-[#C9A227]/35 p-3 space-y-1.5">
              <p className="font-brand-calligraphy text-[16px] text-black/90 dark:text-white/95 leading-snug">
                {item.hadithProof}
              </p>
              <p className="text-[11px] font-mono tabular-nums text-[#8A6A07] dark:text-[#E5C158]">
                {item.hadithSource}
              </p>
            </div>

            {/* School Differences Note */}
            <div className="space-y-1 pt-1">
              <p className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-black/45 dark:text-white/45">
                Schools of Thought
              </p>
              <p className="text-[12px] text-black/75 dark:text-white/75 leading-relaxed">
                {item.schoolNotes}
              </p>
            </div>

            {item.gradingNote && (
              <div className="rounded-lg bg-black/[0.03] dark:bg-white/[0.04] px-3 py-2 text-[11.5px] text-black/65 dark:text-white/65 leading-relaxed">
                <strong className="text-black/80 dark:text-white/85">Scholarly Note: </strong>
                {item.gradingNote}
              </div>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F9F9F7] dark:bg-[#050505] text-black dark:text-white overflow-hidden animate-view-enter">
      {/* Compact Header */}
      <header className="shrink-0 px-4 pt-3 pb-2.5 bg-white dark:bg-[#0A0A0A] border-b border-black/8 dark:border-white/8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 flex items-center justify-center text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <h1 className="font-cinzel text-[16px] font-semibold tracking-tight text-black dark:text-white truncate">
                  Perfect Salah & Namaz
                </h1>
                <span
                  dir="rtl"
                  className="font-quran text-[16px] text-[#9A7B0C] dark:text-[#E5C158] shrink-0 [letter-spacing:0]"
                >
                  الصَّلَاة
                </span>
              </div>
              <p className="text-[11px] text-black/55 dark:text-white/55 truncate">
                All Types · Exact Rak‘ahs · Recitations · Sahih Hadith
              </p>
            </div>
          </div>

          {onOpenStepByStep && (
            <button
              type="button"
              onClick={onOpenStepByStep}
              className="h-9 px-3 rounded-full border border-[#C9A227]/45 bg-[#FAF6E8] dark:bg-[#19150A] text-[#7F6107] dark:text-[#E5C158] text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F3EBD0] dark:hover:bg-[#241D0C] transition-colors"
            >
              Postures
            </button>
          )}
        </div>

        {/* Clean 4-Tab Bar */}
        <nav
          aria-label="Salah guide sections"
          className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {(
            [
              { id: 'matrix', label: 'Daily Matrix' },
              { id: 'types', label: 'All Types' },
              { id: 'recitations', label: 'What to Say' },
              { id: 'rules', label: 'Rules & Fixes' },
            ] as { id: SalahEncyclopediaTab; label: string }[]
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-9 px-3.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-black text-white dark:bg-[#E5C158] dark:text-black'
                    : 'bg-black/[0.04] dark:bg-white/[0.06] text-black/70 dark:text-white/70 hover:bg-black/[0.08] dark:hover:bg-white/[0.12]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Scrollable Area */}
      <main className="flex-1 overflow-y-auto scroll-smooth-touch px-4 py-4 space-y-4">
        {/* ─── TAB 1: DAILY MATRIX ─── */}
        {activeTab === 'matrix' && (
          <div className="space-y-4 pb-8">
            {/* Hero Summary Banner */}
            <section className="rounded-2xl bg-black text-white dark:bg-[#11100C] dark:border dark:border-[#C9A227]/35 p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#E5C158] font-semibold">
                    Daily Foundation
                  </p>
                  <h2 className="font-brand-calligraphy text-[22px] leading-tight text-white mt-0.5">
                    17 Fard Rak‘ahs Every Day
                  </h2>
                </div>
                <div className="text-right font-mono tabular-nums shrink-0">
                  <div className="text-[22px] font-bold text-[#E5C158] leading-none">5</div>
                  <div className="text-[10px] uppercase tracking-[0.1em] text-white/60 mt-1">
                    Prayers
                  </div>
                </div>
              </div>
              <p className="text-[12px] text-white/75 leading-relaxed">
                Tap any prayer below to open its full Sahih Hadith rules, extra Sunnah notes,
                recommended surahs, and differences across schools of thought.
              </p>
              <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/12 text-center font-mono tabular-nums">
                <div>
                  <div className="text-[15px] font-bold text-white">17</div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-white/55">
                    Fard
                  </div>
                </div>
                <div>
                  <div className="text-[15px] font-bold text-[#E5C158]">12</div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-white/55">
                    Rawatib
                  </div>
                </div>
                <div>
                  <div className="text-[15px] font-bold text-white">3</div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-white/55">
                    Witr
                  </div>
                </div>
              </div>
            </section>

            {/* 5 Daily Prayers Rak'ah Cards */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5">
                <h3 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-black/55 dark:text-white/55">
                  Rak‘ah Breakdown Matrix
                </h3>
                <span className="text-[11px] text-black/45 dark:text-white/45 font-mono tabular-nums">
                  Tap to expand
                </span>
              </div>

              {DAILY_PRAYER_MATRIX.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToSalahType(p.id)}
                  className="w-full text-left rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D] p-3.5 hover:border-[#C9A227]/60 active:scale-[0.99] transition-all cursor-pointer space-y-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="text-[15px] font-semibold text-black dark:text-white">
                        {p.name}
                      </span>
                      <span
                        dir="rtl"
                        className="font-quran text-[17px] text-[#9A7B0C] dark:text-[#E5C158] [letter-spacing:0]"
                      >
                        {p.arabicName}
                      </span>
                    </div>
                    <span className="text-[11.5px] font-mono tabular-nums text-black/55 dark:text-white/55 shrink-0">
                      {p.totalTypical} total
                    </span>
                  </div>

                  {/* Clean horizontal breakdown strip */}
                  <div className="grid grid-cols-4 gap-1.5 text-center border-y border-black/6 dark:border-white/8 py-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-black/45 dark:text-white/45">
                        Before
                      </div>
                      <div className="text-[11.5px] font-mono font-semibold tabular-nums text-black/85 dark:text-white/85 mt-0.5 leading-tight">
                        {p.sunnahBefore.split(' ')[0]}
                      </div>
                      <div className="text-[9.5px] text-black/45 dark:text-white/45 leading-tight">
                        {p.sunnahBeforeType === 'muakkadah'
                          ? 'Mu’akkadah'
                          : p.sunnahBeforeType === 'ghair_muakkadah'
                          ? 'Optional'
                          : '—'}
                      </div>
                    </div>
                    <div className="bg-[#FAF6E8] dark:bg-[#19150A] rounded-lg py-0.5">
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[#8A6A07] dark:text-[#E5C158]">
                        Fard
                      </div>
                      <div className="text-[14px] font-mono font-bold tabular-nums text-black dark:text-white leading-tight mt-0.5">
                        {p.fard}
                      </div>
                      <div className="text-[9.5px] text-[#8A6A07] dark:text-[#E5C158] leading-tight">
                        {p.recitationVolume.split(' ')[0]}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-black/45 dark:text-white/45">
                        After
                      </div>
                      <div className="text-[11.5px] font-mono font-semibold tabular-nums text-black/85 dark:text-white/85 mt-0.5 leading-tight">
                        {p.sunnahAfter.split(' ')[0]}
                      </div>
                      <div className="text-[9.5px] text-black/45 dark:text-white/45 leading-tight">
                        {p.sunnahAfter === '—' ? '—' : 'Mu’akkadah'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-black/45 dark:text-white/45">
                        {p.witr ? 'Witr' : 'Nafl'}
                      </div>
                      <div className="text-[11.5px] font-mono font-semibold tabular-nums text-black/85 dark:text-white/85 mt-0.5 leading-tight">
                        {p.witr ? '3' : p.nafl.split(' ')[0]}
                      </div>
                      <div className="text-[9.5px] text-black/45 dark:text-white/45 leading-tight">
                        {p.witr ? 'Night Seal' : p.nafl === '—' ? '—' : 'Optional'}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11.5px] text-black/70 dark:text-white/70 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-[#9A7B0C] dark:text-[#E5C158] shrink-0" />
                      <span>{p.timeWindow}</span>
                    </p>
                    <p className="text-[11.5px] text-black/60 dark:text-white/60 leading-relaxed">
                      {p.keyNote}
                    </p>
                    <p className="text-[10.5px] font-mono tabular-nums text-[#8F6F09] dark:text-[#E5C158]">
                      {p.loudRakahs} · {p.hadithSource}
                    </p>
                  </div>
                </button>
              ))}
            </section>

            {/* Quick Jump for Jumu'ah, Witr, Eid & Janazah */}
            <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D] p-3.5 space-y-2.5">
              <h3 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-black/55 dark:text-white/55">
                Quick Special Prayers
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'witr', label: 'Witr Prayer', sub: '3 (or 1–11) + Qunut' },
                  { id: 'jumuah', label: 'Jumu‘ah Friday', sub: '4 + 2 Fard + 4' },
                  { id: 'eid_fitr', label: 'Eid al-Fitr', sub: '2 + Extra Takbirs' },
                  { id: 'janazah', label: 'Salat al-Janazah', sub: '4 Takbirs · Standing' },
                  { id: 'istikharah', label: 'Istikharah', sub: '2 + Guidance Dua' },
                  { id: 'kusuf', label: 'Eclipse Prayer', sub: '2 Rak‘ahs · 4 Ruku‘s' },
                ].map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => jumpToSalahType(q.id)}
                    className="text-left rounded-xl bg-[#FAF8F2] dark:bg-white/[0.04] border border-black/8 dark:border-white/8 px-3 py-2.5 hover:border-[#C9A227]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-[12.5px] font-semibold text-black dark:text-white">
                      {q.label}
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-black/55 dark:text-white/55 mt-0.5">
                      {q.sub}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 12 Confirmed Rawatib Card */}
            <section className="rounded-2xl border border-[#C9A227]/40 bg-[#FAF6E8] dark:bg-[#161209] p-4 space-y-3">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#8A6A07] dark:text-[#E5C158]">
                  A House in Paradise · {RAWATIB_12_SUMMARY.source}
                </p>
                <h3 className="text-[15px] font-semibold text-black dark:text-white mt-0.5">
                  {RAWATIB_12_SUMMARY.title}
                </h3>
              </div>
              <p
                dir="rtl"
                className="font-quran text-[20px] leading-[1.9] text-right text-black dark:text-[#F5E7B8] [letter-spacing:0]"
              >
                {RAWATIB_12_SUMMARY.arabicQuote}
              </p>
              <p className="text-[16px] text-black/85 dark:text-white/85 leading-relaxed font-brand-calligraphy">
                {RAWATIB_12_SUMMARY.translation}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {RAWATIB_12_SUMMARY.breakdown.map((b) => (
                  <div
                    key={b.prayer}
                    className="rounded-xl bg-white/80 dark:bg-black/40 border border-black/8 dark:border-white/10 p-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-[12.5px] font-semibold text-black dark:text-white">
                        {b.prayer}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums font-bold text-[#8A6A07] dark:text-[#E5C158]">
                        {b.rakahs}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-black/60 dark:text-white/60 mt-0.5 leading-snug">
                      {b.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ─── TAB 2: ALL TYPES & OCCASIONS ─── */}
        {activeTab === 'types' && (
          <div className="space-y-3 pb-8">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={typeSearch}
                onChange={(e) => setTypeSearch(e.target.value)}
                placeholder="Search Eid, Janazah, Istikharah, Eclipse, Qasr..."
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#0D0D0D] border border-black/10 dark:border-white/12 text-[13px] text-black dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40 focus:outline-none focus:border-[#C9A227]"
              />
              {typeSearch && (
                <button
                  type="button"
                  onClick={() => setTypeSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-black/45 dark:text-white/45 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {SALAH_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`h-8 px-3 rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C9A227] text-black'
                        : 'bg-white dark:bg-[#0D0D0D] border border-black/10 dark:border-white/12 text-black/70 dark:text-white/70'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between px-0.5 text-[11px] font-mono tabular-nums text-black/50 dark:text-white/50">
              <span>{filteredTypes.length} Salah guides</span>
              <span>Authentic Hadith & School Notes</span>
            </div>

            {filteredTypes.length === 0 ? (
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D] p-8 text-center space-y-2">
                <BookOpen className="w-6 h-6 mx-auto text-black/30 dark:text-white/30" />
                <p className="text-[13px] font-medium text-black/70 dark:text-white/70">
                  No matching prayer found.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTypeSearch('');
                    setSelectedCategory('all');
                  }}
                  className="text-[12px] font-semibold text-[#8A6A07] dark:text-[#E5C158] cursor-pointer"
                >
                  Show all {ALL_SALAH_TYPES.length} prayers
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">{filteredTypes.map(renderSalahCard)}</div>
            )}
          </div>
        )}

        {/* ─── TAB 3: WHAT TO SAY (RECITATIONS) ─── */}
        {activeTab === 'recitations' && (
          <div className="space-y-3.5 pb-8">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {RECITATION_STAGES.map((st) => {
                const active = selectedStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStage(st.id)}
                    className={`h-8 px-3 rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C9A227] text-black'
                        : 'bg-white dark:bg-[#0D0D0D] border border-black/10 dark:border-white/12 text-black/70 dark:text-white/70'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {filteredRecitations.map((rec) => {
                const isSpeaking = speakingId === rec.id;
                return (
                  <article
                    key={rec.id}
                    className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-[14.5px] font-semibold text-black dark:text-white leading-snug">
                          {rec.title}
                        </h3>
                        <p className="text-[11.5px] text-black/55 dark:text-white/55 mt-0.5">
                          {rec.positionLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleListen(rec.id, rec.arabic)}
                        aria-label={`Listen to ${rec.title}`}
                        className={`h-9 px-3 rounded-full border text-[11px] font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                          isSpeaking
                            ? 'bg-[#C9A227] text-black border-[#C9A227]'
                            : 'border-black/12 dark:border-white/15 text-black/75 dark:text-white/80 hover:border-[#C9A227]'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{isSpeaking ? 'Playing' : 'Listen'}</span>
                      </button>
                    </div>

                    <div
                      dir="rtl"
                      className="rounded-xl bg-[#FAF8F2] dark:bg-white/[0.04] px-3.5 py-3 font-quran text-[22px] leading-[2.05] text-right text-black dark:text-[#F5E7B8] [letter-spacing:0]"
                    >
                      {rec.arabic}
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[12.5px] italic text-black/75 dark:text-white/75 leading-relaxed">
                        {rec.transliteration}
                      </p>
                      <p className="text-[13px] text-black/90 dark:text-white/90 leading-relaxed">
                        {rec.translation}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/6 dark:border-white/8 text-[11px] font-mono tabular-nums">
                      <span className="text-[#8F6F09] dark:text-[#E5C158]">
                        Repeat: {rec.repeatLabel}
                      </span>
                      <span className="text-black/50 dark:text-white/50">{rec.hadithSource}</span>
                    </div>

                    {rec.extraNote && (
                      <p className="text-[11.5px] text-black/65 dark:text-white/65 leading-relaxed bg-black/[0.025] dark:bg-white/[0.03] rounded-lg px-3 py-2">
                        {rec.extraNote}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── TAB 4: RULES, FIXES & EXTRAS ─── */}
        {activeTab === 'rules' && (
          <div className="space-y-4 pb-8">
            {SALAH_RULES_SECTIONS.map((section) => (
              <section key={section.id} className="space-y-2.5">
                <div className="px-0.5">
                  <h2 className="text-[15px] font-semibold text-black dark:text-white tracking-tight">
                    {section.title}
                  </h2>
                  <p className="text-[11.5px] text-black/55 dark:text-white/55">
                    {section.subtitle}
                  </p>
                </div>

                {section.items.map((card, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D] p-4 space-y-3"
                  >
                    <h3 className="text-[13.5px] font-semibold text-[#8A6A07] dark:text-[#E5C158]">
                      {card.title}
                    </h3>

                    {card.arabic && (
                      <p
                        dir="rtl"
                        className="rounded-xl bg-[#FAF6E8] dark:bg-[#19150A] px-3 py-2.5 font-quran text-[19px] leading-[1.95] text-right text-black dark:text-[#F5E7B8] [letter-spacing:0]"
                      >
                        {card.arabic}
                      </p>
                    )}

                    <p className="text-[12.5px] text-black/80 dark:text-white/80 leading-relaxed">
                      {card.summary}
                    </p>

                    <ul className="space-y-2">
                      {card.points.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed"
                        >
                          <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {card.source && (
                      <p className="text-[11px] font-mono tabular-nums text-black/50 dark:text-white/50 pt-1 border-t border-black/6 dark:border-white/8">
                        Source: {card.source}
                      </p>
                    )}
                  </article>
                ))}
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
