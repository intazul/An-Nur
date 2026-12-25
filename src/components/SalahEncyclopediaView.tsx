import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  ALL_SALAH_TYPES,
  DAILY_PRAYER_MATRIX,
  PostureShapeKey,
  RAWATIB_12_SUMMARY,
  RECITATION_STAGES,
  RecitationStage,
  SAHIH_POSTURE_TIMELINE,
  SALAH_CATEGORIES,
  SALAH_RECITATIONS,
  SALAH_RULES_SECTIONS,
  SalahCategoryId,
  SalahTypeEntry,
  WUDU_COMPULSORY_TIMELINE,
  WUDU_NULLIFIERS,
} from '../data/salahEncyclopediaData';
import { HighlightedText, HighlightedArabicText } from './HighlightedText';

export type SalahEncyclopediaTab = 'posture' | 'wudu' | 'duas' | 'types' | 'rules';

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

const PostureDiagramGlyph: React.FC<{ posture: PostureShapeKey; isCompulsory: boolean }> = ({
  posture,
  isCompulsory,
}) => (
  <svg
    viewBox="0 0 64 64"
    className={`w-11 h-11 shrink-0 ${
      isCompulsory ? 'text-[#8A6A07] dark:text-[#E5C158]' : 'text-black dark:text-white'
    }`}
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

export const SalahEncyclopediaView: React.FC<SalahEncyclopediaViewProps> = ({
  initialTab = 'posture',
  onBack,
  onOpenStepByStep,
}) => {
  const [activeTab, setActiveTab] = useState<SalahEncyclopediaTab>(initialTab);

  // Sub-view for Daily Matrix vs All Occasion Types
  const [typesSubView, setTypesSubView] = useState<'matrix' | 'occasions'>('matrix');

  // Occasions filter & accordion
  const [selectedCategory, setSelectedCategory] = useState<SalahCategoryId | 'all'>('all');
  const [typeSearch, setTypeSearch] = useState<string>('');
  const [expandedTypeId, setExpandedTypeId] = useState<string>('fajr');

  // Duas stage filter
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
    setTypesSubView('occasions');
    setActiveTab('types');
  };

  const jumpToDuasForPosture = (duaIds?: string[]) => {
    if (!duaIds || duaIds.length === 0) return;
    const firstMatch = SALAH_RECITATIONS.find((r) => duaIds.includes(r.id));
    if (firstMatch) {
      setSelectedStage(firstMatch.stage);
    } else {
      setSelectedStage('all');
    }
    setActiveTab('duas');
  };

  const renderSalahCard = (item: SalahTypeEntry) => {
    const isExpanded = expandedTypeId === item.id;
    const isFardObligatory =
      item.rulingLabel.includes('Fard') || item.rulingLabel.includes('Wajib');
    return (
      <article
        key={item.id}
        className={`rounded-2xl border transition-all overflow-hidden ${
          isExpanded
            ? 'border-[#C9A227]/70 bg-white dark:bg-[#111111] card-elevated'
            : isFardObligatory
            ? 'border-[#C9A227]/35 bg-[#FFFCF3] dark:bg-[#110E05]'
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
            <div
              className={`text-[11px] font-medium ${
                isFardObligatory
                  ? 'text-[#8F680C] dark:text-[#E5C158]'
                  : 'text-black/55 dark:text-white/55'
              }`}
            >
              {item.rulingLabel}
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
                  className="py-1.5 border-b border-[var(--paper-border)]"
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
                    <HighlightedText text={part.detail} />
                  </p>
                </div>
              ))}
            </div>

            {/* Key Specs */}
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
                Special Rules &amp; Extra Virtues
              </h4>
              <ul className="space-y-1.5">
                {item.extraSpecialThings.map((extra, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0" />
                    <span>
                      <HighlightedText text={extra} />
                    </span>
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
                    <span>
                      <HighlightedText text={step} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Sahih Hadith Proof */}
            <div className="rounded-xl bg-[#FAF6E8] dark:bg-[#19150A] border border-[#C9A227]/35 p-3 space-y-1.5">
              <p className="font-brand-calligraphy text-[16px] text-black/90 dark:text-white/95 leading-snug">
                <HighlightedText text={item.hadithProof} />
              </p>
              <p className="text-[11px] font-mono tabular-nums text-[#8A6A07] dark:text-[#E5C158]">
                {item.hadithSource}
              </p>
            </div>

            {/* School Differences Note */}
            <div className="space-y-1 pt-1">
              <p className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-black/45 dark:text-white/45">
                Additional Fiqh Context
              </p>
              <p className="text-[12px] text-black/75 dark:text-white/75 leading-relaxed">
                <HighlightedText text={item.schoolNotes} />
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
    <div className="flex-1 flex flex-col paper-canvas text-[var(--paper-ink)] overflow-hidden animate-view-enter transition-colors duration-200">
      {/* Compact Header */}
      <header className="shrink-0 px-4 sm:px-5 pt-3 pb-2.5 paper-surface border-b border-[var(--paper-border)]">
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
                  Namaz &amp; Wudu Sanctuary
                </h1>
                <span
                  dir="rtl"
                  className="font-quran text-[16px] text-[#9A7B0C] dark:text-[#E5C158] shrink-0 [letter-spacing:0]"
                >
                  الصَّلَاة
                </span>
              </div>
              <p className="text-[11px] text-black/55 dark:text-white/55 truncate">
                Sahih Hadith Posture Line · Gold = Compulsory · All Duas
              </p>
            </div>
          </div>

          {onOpenStepByStep && (
            <button
              type="button"
              onClick={onOpenStepByStep}
              className="h-9 px-3 rounded-full border border-[#C9A227]/55 bg-[#FAF6E8] dark:bg-[#19150A] text-[#7F6107] dark:text-[#E5C158] text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F3EBD0] dark:hover:bg-[#241D0C] transition-colors"
            >
              Schools
            </button>
          )}
        </div>

        {/* Clean 5-Tab Bar */}
        <nav
          aria-label="Namaz sections"
          className="mt-3 flex flex-wrap items-center gap-1.5 pb-0.5"
        >
          {(
            [
              { id: 'posture', label: 'Posture Line' },
              { id: 'wudu', label: 'Wudu' },
              { id: 'duas', label: 'Salah Duas' },
              { id: 'types', label: 'Daily & Types' },
              { id: 'rules', label: 'Rules' },
            ] as { id: SalahEncyclopediaTab; label: string }[]
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-8 px-3 rounded-full text-[11.5px] font-semibold transition-all cursor-pointer ${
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
        {/* ─── TAB 1: VERTICAL SAHIH-HADITH POSTURE LINE ─── */}
        {activeTab === 'posture' && (
          <div className="space-y-4 pb-10">
            {/* Hero Guidance & Gold Key Banner */}
            <section className="pb-3 border-b border-[var(--paper-border)] space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#9A7616] dark:text-[#DFC15B]">
                    Sahih al-Bukhari 631 · Single Authentic Method
                  </span>
                  <h2 className="font-display-serif text-[25px] leading-tight text-[var(--paper-ink)] mt-0.5">
                    “Pray as you have seen me praying”
                  </h2>
                </div>
              </div>
              <p className="text-[12.5px] font-book-serif text-[var(--paper-muted)] leading-[1.7]">
                Follow this single vertical posture line from Takbir to Salam backed by Sahih al-Bukhari, Sahih Muslim, Abu Dawud, Tirmidhi, Nasa’i, Ibn Majah &amp; Ahmad.
              </p>

              {/* Compulsory Gold vs Sunnah Monochrome Key */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2 border-t border-[var(--paper-border)] text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#8C6B14] dark:text-[#E5C96B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C59B27] inline-block" />
                  <span>Antique Gold = Compulsory Pillar (Fard)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-normal text-[var(--paper-muted)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#18181B] dark:bg-[#E4E4E7] inline-block" />
                  <span>Monochrome = Authentic Sunnah</span>
                </span>
              </div>
            </section>

            {/* Continuous Editorial Vertical Line of Postures */}
            <div className="relative pl-7 space-y-4">
              {/* Slender Antique-Gold Vertical Spine */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-5 bottom-5 w-[1.5px] rounded-full bg-gradient-to-b from-[#C59B27]/80 via-[#C59B27]/35 to-[#C59B27]/70"
              />

              {SAHIH_POSTURE_TIMELINE.map((step) => {
                const isComp = step.isCompulsory;
                const isSpeaking = speakingId === `posture_${step.stepNumber}`;
                return (
                  <div key={step.stepNumber} className="relative">
                    {/* Refined Numbered Medallion on the Vertical Line */}
                    <div
                      aria-hidden="true"
                      className={`absolute -left-7 top-4 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-sans font-medium tabular-nums border transition-colors ${
                        isComp
                          ? 'bg-[#C59B27] text-white border-[#F6E8BC] dark:border-[#1A1405] shadow-[0_2px_8px_-2px_rgba(197,155,39,0.55)]'
                          : 'paper-surface text-[var(--paper-ink)] border-[var(--paper-border)]'
                      }`}
                    >
                      {step.stepNumber}
                    </div>

                    <article
                      className={`rounded-2xl p-4 sm:p-4.5 space-y-3 transition-all ${
                        isComp
                          ? 'border border-[#C59B27]/45 bg-[#FCF9F0] dark:bg-[#181409] shadow-[0_4px_18px_-12px_rgba(197,155,39,0.28)]'
                          : 'border border-[var(--paper-border)] paper-surface'
                      }`}
                    >
                      {/* Top Title + SVG Posture Glyph */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`p-2 rounded-xl border shrink-0 ${
                              isComp
                                ? 'bg-white/80 dark:bg-black/40 border-[#C59B27]/30'
                                : 'bg-[var(--paper-subtle)] border-[var(--paper-border)]'
                            }`}
                          >
                            <PostureDiagramGlyph
                              posture={step.postureKey}
                              isCompulsory={isComp}
                            />
                          </div>

                          <div className="min-w-0 space-y-0.5">
                            <p
                              className={`text-[10px] uppercase tracking-[0.12em] font-medium ${
                                isComp
                                  ? 'text-[#8C6B14] dark:text-[#E5C96B]'
                                  : 'text-[var(--paper-muted)]'
                              }`}
                            >
                              {step.rulingLabel}
                            </p>
                            <h3 className="text-[15px] font-medium text-[var(--paper-ink)] leading-snug">
                              {step.title}
                            </h3>
                            <p
                              dir="rtl"
                              className="font-quran text-[16px] text-[#8C6B14] dark:text-[#DFC15B] [letter-spacing:0] leading-normal"
                            >
                              {step.arabicTitle}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleListen(`posture_${step.stepNumber}`, step.whatToSayArabic)
                          }
                          aria-label={`Listen to ${step.title}`}
                          className={`h-9 w-9 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                            isSpeaking
                              ? 'bg-[#C59B27] text-white border-[#C59B27]'
                              : 'paper-canvas border-[var(--paper-border)] text-[var(--paper-ink)] hover:border-[#C59B27]/60'
                          }`}
                        >
                          <Volume2 className="w-4 h-4 stroke-[1.75]" />
                        </button>
                      </div>

                      {/* When to say + Exact Physical Alignment */}
                      <div className="space-y-1.5 text-[12.5px] font-book-serif leading-[1.68]">
                        <p className="text-[var(--paper-ink)]">
                          <strong className="font-sans text-[11px] uppercase tracking-[0.06em] font-medium text-[var(--paper-muted)] mr-1">When:</strong>
                          {step.whenSaid}
                        </p>
                        <p className="text-[var(--paper-ink)]/90">
                          <strong className="font-sans text-[11px] uppercase tracking-[0.06em] font-medium text-[var(--paper-muted)] mr-1">Position:</strong>
                          <HighlightedText text={step.postureDetails} />
                        </p>
                      </div>

                      {/* What to Say (Arabic + Transliteration + Highlighted Meaning) */}
                      <div
                        className={`rounded-xl px-3 py-2.5 space-y-1.5 ${
                          isComp
                            ? 'bg-white/60 dark:bg-black/30'
                            : 'bg-[var(--paper-subtle)]'
                        }`}
                      >
                        <p
                          dir="rtl"
                          className="font-quran text-[21px] leading-[2.05] text-right text-[var(--paper-ink)] dark:text-[#F4E6BE] [letter-spacing:0]"
                        >
                          <HighlightedArabicText text={step.whatToSayArabic} />
                        </p>
                        <p className="text-[12px] font-book-serif italic text-[var(--paper-muted)] leading-relaxed">
                          {step.whatToSayTransliteration}
                        </p>
                        <p className="text-[13px] font-book-serif text-[var(--paper-ink)] leading-[1.72] pt-2 border-t border-[var(--paper-border)]">
                          <HighlightedText text={step.whatToSayMeaning} />
                        </p>
                      </div>

                      {/* All Sahih Hadith References + Link to Alternative Duas */}
                      <div className="flex flex-col gap-2 pt-0.5">
                        <div className="text-[10.5px] font-sans tabular-nums text-[var(--paper-muted)] leading-relaxed">
                          <span className="font-medium text-[var(--paper-ink)]">
                            References:{' '}
                          </span>
                          {step.allHadithReferences.join(' · ')}
                        </div>

                        {step.linkedDuaIds && step.linkedDuaIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => jumpToDuasForPosture(step.linkedDuaIds)}
                            className="self-start h-8 px-3.5 rounded-full bg-[#18181B] text-[#FAFAFA] dark:bg-[#E5C96B] dark:text-[#111113] text-[11px] font-medium cursor-pointer hover:opacity-90 active:scale-95 transition-all"
                          >
                            See all Hadith Dua types for this posture →
                          </button>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── TAB 2: WUDU GUIDE (MUTED ANTIQUE GOLD = COMPULSORY FARD) ─── */}
        {activeTab === 'wudu' && (
          <div className="space-y-4 pb-10">
            <section className="rounded-2xl bg-[#FCF9F0] dark:bg-[#181409] border border-[#C59B27]/40 p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#8C6B14] dark:text-[#E5C96B]">
                <Droplets className="w-4 h-4 stroke-[1.75] shrink-0" />
                <span className="text-[10px] uppercase tracking-[0.12em] font-medium">
                  Qur’an 5:6 &amp; Sahih Hadith Purification
                </span>
              </div>
              <h2 className="font-display-serif text-[24px] text-[var(--paper-ink)] leading-tight">
                Purification is half of faith (Sahih Muslim 223)
              </h2>
              <p className="text-[12.5px] font-book-serif text-[var(--paper-muted)] leading-[1.7]">
                Steps highlighted in <strong className="font-sans font-medium text-[#8C6B14] dark:text-[#E5C96B]">Antique Gold</strong> are <strong>Compulsory (Fard)</strong> in Wudu — omitting any of them invalidates Wudu and Salah.
              </p>
            </section>

            {/* Vertical Wudu Line */}
            <div className="relative pl-7 space-y-3.5">
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-5 bottom-5 w-[1.5px] rounded-full bg-gradient-to-b from-[#C59B27]/80 via-[#C59B27]/35 to-[#C59B27]/70"
              />

              {WUDU_COMPULSORY_TIMELINE.map((w) => {
                const isComp = w.isCompulsory;
                const isSpeaking = speakingId === `wudu_${w.stepNumber}`;
                return (
                  <div key={w.stepNumber} className="relative">
                    <div
                      aria-hidden="true"
                      className={`absolute -left-7 top-4 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-sans font-medium tabular-nums border ${
                        isComp
                          ? 'bg-[#C59B27] text-white border-[#F6E8BC] dark:border-[#1A1405] shadow-[0_2px_8px_-2px_rgba(197,155,39,0.55)]'
                          : 'paper-surface text-[var(--paper-ink)] border-[var(--paper-border)]'
                      }`}
                    >
                      {w.stepNumber}
                    </div>

                    <article
                      className={`rounded-2xl p-4 space-y-2.5 ${
                        isComp
                          ? 'border border-[#C59B27]/45 bg-[#FCF9F0] dark:bg-[#181409] shadow-[0_4px_18px_-12px_rgba(197,155,39,0.28)]'
                          : 'border border-[var(--paper-border)] paper-surface'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-0.5">
                          <span
                            className={`text-[10px] uppercase tracking-[0.12em] font-medium block ${
                              isComp
                                ? 'text-[#8C6B14] dark:text-[#E5C96B]'
                                : 'text-[var(--paper-muted)]'
                            }`}
                          >
                            {w.rulingLabel}
                          </span>
                          <h3 className="text-[15px] font-medium text-[var(--paper-ink)] leading-snug">
                            {w.title}
                          </h3>
                        </div>
                        <span
                          dir="rtl"
                          className="font-quran text-[16px] text-[#8C6B14] dark:text-[#DFC15B] [letter-spacing:0] shrink-0"
                        >
                          {w.arabicTitle}
                        </span>
                      </div>

                      <p className="text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed">
                        <HighlightedText text={w.instruction} />
                      </p>

                      {w.arabicDua && (
                        <div className="rounded-xl bg-white/90 dark:bg-black/45 border border-[#C9A227]/35 p-3 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#8A6A07] dark:text-[#E5C158]">
                              Wudu Recitation
                            </span>
                            <button
                              type="button"
                              onClick={() => handleListen(`wudu_${w.stepNumber}`, w.arabicDua!)}
                              className={`h-8 px-2.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                                isSpeaking
                                  ? 'bg-[#C9A227] text-black border-[#C9A227]'
                                  : 'border-black/15 dark:border-white/20 text-black/80 dark:text-white/80'
                              }`}
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>{isSpeaking ? 'Playing' : 'Listen'}</span>
                            </button>
                          </div>
                          <p
                            dir="rtl"
                            className="font-quran text-[20px] leading-[1.95] text-right text-black dark:text-[#F5E7B8] [letter-spacing:0]"
                          >
                            <HighlightedArabicText text={w.arabicDua} />
                          </p>
                          {w.transliteration && (
                            <p className="text-[12px] italic text-black/75 dark:text-white/75">
                              {w.transliteration}
                            </p>
                          )}
                          {w.duaMeaning && (
                            <p className="text-[12px] text-black/85 dark:text-white/85 leading-relaxed">
                              <HighlightedText text={w.duaMeaning} />
                            </p>
                          )}
                        </div>
                      )}

                      <p className="text-[10.5px] font-mono tabular-nums text-black/55 dark:text-white/60">
                        {w.references.join(' · ')}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>

            {/* Wudu Nullifiers */}
            <section className="rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D0D0D] p-4 space-y-2.5">
              <h3 className="text-[14px] font-semibold text-black dark:text-white">
                What Breaks Wudu (Nullifiers)
              </h3>
              <ul className="space-y-2">
                {WUDU_NULLIFIERS.map((n, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0" />
                    <span>
                      <HighlightedText text={n} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* ─── TAB 3: ALL PROPHETIC DUA TYPES IN SALAH ─── */}
        {activeTab === 'duas' && (
          <div className="space-y-3.5 pb-10">
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {RECITATION_STAGES.map((st) => {
                const active = selectedStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStage(st.id)}
                    className={`h-8 px-3 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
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

            <p className="text-[11px] font-mono tabular-nums text-black/55 dark:text-white/55 px-0.5">
              {filteredRecitations.length} authentic Hadith supplications &amp; variants
            </p>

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
                      <HighlightedArabicText text={rec.arabic} />
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[12.5px] italic text-black/75 dark:text-white/75 leading-relaxed">
                        {rec.transliteration}
                      </p>
                      <p className="text-[13px] text-black/90 dark:text-white/90 leading-relaxed">
                        <HighlightedText text={rec.translation} />
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/6 dark:border-white/8 text-[11px] font-mono tabular-nums">
                      <span className="text-[#8F6F09] dark:text-[#E5C158]">
                        Repeat: {rec.repeatLabel}
                      </span>
                      <span className="text-black/55 dark:text-white/55">{rec.hadithSource}</span>
                    </div>

                    {rec.extraNote && (
                      <p className="text-[11.5px] text-black/70 dark:text-white/70 leading-relaxed bg-black/[0.025] dark:bg-white/[0.03] rounded-lg px-3 py-2">
                        <HighlightedText text={rec.extraNote} />
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── TAB 4: DAILY MATRIX & ALL 22+ SALAH OCCASION TYPES ─── */}
        {activeTab === 'types' && (
          <div className="space-y-4 pb-10">
            {/* Compact segmented switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-black/[0.05] dark:bg-white/[0.07]">
              <button
                type="button"
                onClick={() => setTypesSubView('matrix')}
                className={`h-9 rounded-xl text-[12px] font-semibold transition-all cursor-pointer ${
                  typesSubView === 'matrix'
                    ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                    : 'text-black/60 dark:text-white/60'
                }`}
              >
                5 Daily Matrix
              </button>
              <button
                type="button"
                onClick={() => setTypesSubView('occasions')}
                className={`h-9 rounded-xl text-[12px] font-semibold transition-all cursor-pointer ${
                  typesSubView === 'occasions'
                    ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                    : 'text-black/60 dark:text-white/60'
                }`}
              >
                All {ALL_SALAH_TYPES.length} Occasions
              </button>
            </div>

            {typesSubView === 'matrix' ? (
              <div className="space-y-4">
                <section className="rounded-2xl bg-black text-white dark:bg-[#11100C] dark:border dark:border-[#C9A227]/35 p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#E5C158] font-semibold">
                        Daily Compulsory + Sunnah Counts
                      </p>
                      <h2 className="font-brand-calligraphy text-[22px] leading-tight text-white mt-0.5">
                        17 Compulsory Fard Rak‘ahs Daily
                      </h2>
                    </div>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <div className="text-[22px] font-bold text-[#E5C158] leading-none">5</div>
                      <div className="text-[10px] uppercase tracking-[0.1em] text-white/60 mt-1">
                        Prayers
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/12 text-center font-mono tabular-nums">
                    <div>
                      <div className="text-[15px] font-bold text-[#E5C158]">17</div>
                      <div className="text-[10px] uppercase tracking-[0.08em] text-white/55">
                        Fard (Gold)
                      </div>
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-white">12</div>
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

                <section className="space-y-2.5">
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

                      <div className="grid grid-cols-4 gap-1.5 text-center border-y border-black/6 dark:border-white/8 py-2">
                        <div>
                          <div className="text-[10px] uppercase tracking-[0.06em] text-black/45 dark:text-white/45">
                            Before
                          </div>
                          <div className="text-[11.5px] font-mono font-semibold tabular-nums text-black/85 dark:text-white/85 mt-0.5 leading-tight">
                            {p.sunnahBefore.split(' ')[0]}
                          </div>
                        </div>
                        <div className="bg-[#FAF6E8] dark:bg-[#19150A] border border-[#C9A227]/45 rounded-lg py-0.5">
                          <div className="text-[10px] uppercase tracking-[0.06em] text-[#8A6A07] dark:text-[#E5C158] font-bold">
                            Fard
                          </div>
                          <div className="text-[14px] font-mono font-bold tabular-nums text-[#8A6A07] dark:text-[#FFE074] leading-tight mt-0.5">
                            {p.fard}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase tracking-[0.06em] text-black/45 dark:text-white/45">
                            After
                          </div>
                          <div className="text-[11.5px] font-mono font-semibold tabular-nums text-black/85 dark:text-white/85 mt-0.5 leading-tight">
                            {p.sunnahAfter.split(' ')[0]}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase tracking-[0.06em] text-black/45 dark:text-white/45">
                            {p.witr ? 'Witr' : 'Nafl'}
                          </div>
                          <div className="text-[11.5px] font-mono font-semibold tabular-nums text-black/85 dark:text-white/85 mt-0.5 leading-tight">
                            {p.witr ? '3' : p.nafl.split(' ')[0]}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-[11.5px] text-black/70 dark:text-white/70 flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-[#9A7B0C] dark:text-[#E5C158] shrink-0" />
                          <span>{p.timeWindow}</span>
                        </p>
                        <p className="text-[11.5px] text-black/70 dark:text-white/70 leading-relaxed">
                          <HighlightedText text={p.keyNote} />
                        </p>
                      </div>
                    </button>
                  ))}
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
                    <HighlightedArabicText text={RAWATIB_12_SUMMARY.arabicQuote} />
                  </p>
                  <p className="text-[16px] text-black/85 dark:text-white/85 leading-relaxed font-brand-calligraphy">
                    <HighlightedText text={RAWATIB_12_SUMMARY.translation} />
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {RAWATIB_12_SUMMARY.breakdown.map((b) => (
                      <div
                        key={b.prayer}
                        className="py-1.5 border-b border-[var(--paper-border)]"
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
            ) : (
              <div className="space-y-3">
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
                <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
                  {SALAH_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`h-8 px-3 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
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
          </div>
        )}

        {/* ─── TAB 5: RULES, FIXES & COMPULSORY PILLARS ─── */}
        {activeTab === 'rules' && (
          <div className="space-y-4 pb-10">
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

                {section.items.map((card, idx) => {
                  const isCompulsoryCard =
                    card.title.includes('Pillars') ||
                    card.title.includes('Pre-Prayer') ||
                    card.title.includes('Strict');
                  return (
                    <article
                      key={idx}
                      className={`rounded-2xl border p-4 space-y-3 ${
                        isCompulsoryCard
                          ? 'border-[#C9A227]/60 bg-[#FFFCF2] dark:bg-[#141005]'
                          : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D]'
                      }`}
                    >
                      <h3 className="text-[13.5px] font-semibold text-[#8A6A07] dark:text-[#E5C158]">
                        {card.title}
                      </h3>

                      {card.arabic && (
                        <p
                          dir="rtl"
                          className="rounded-xl bg-[#FAF6E8] dark:bg-[#19150A] px-3 py-2.5 font-quran text-[19px] leading-[1.95] text-right text-black dark:text-[#F5E7B8] [letter-spacing:0]"
                        >
                          <HighlightedArabicText text={card.arabic} />
                        </p>
                      )}

                      <p className="text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed">
                        <HighlightedText text={card.summary} />
                      </p>

                      <ul className="space-y-2">
                        {card.points.map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[12.5px] text-black/85 dark:text-white/85 leading-relaxed"
                          >
                            <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0" />
                            <span>
                              <HighlightedText text={pt} />
                            </span>
                          </li>
                        ))}
                      </ul>

                      {card.source && (
                        <p className="text-[11px] font-mono tabular-nums text-black/50 dark:text-white/50 pt-1 border-t border-black/6 dark:border-white/8">
                          Source: {card.source}
                        </p>
                      )}
                    </article>
                  );
                })}
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
