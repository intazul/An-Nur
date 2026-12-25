import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  Check,
  Coins,
  HeartHandshake,
  HeartPulse,
  Minus,
  Plus,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  HEART_RESCUE_SITUATIONS,
  PROPHETIC_WELLNESS_HABITS,
  PropheticWellnessItem,
} from '../data/worshipAndWellnessData';
import {
  CurrencyCode,
  getTodayCivilISO,
  loadPropheticWellness,
  loadZakahAndFastLedger,
  savePropheticWellness,
  saveZakahAndFastLedger,
  ZakahAndFastLedger,
} from '../utils/sanctuaryStorage';
import { HighlightedText, HighlightedArabicText } from './HighlightedText';

export type LifeToolsTab = 'heart_rescue' | 'zakah_fasts' | 'wellness';

interface LifeToolsSuiteViewProps {
  initialTab?: LifeToolsTab;
  onBack: () => void;
  onOpenAyahInReader: (surahNumber: number, ayahNumber: number) => void;
}

const CURRENCY_META: Record<CurrencyCode, { symbol: string; goldPerG: number; silverPerG: number }> = {
  INR: { symbol: '₹', goldPerG: 7800, silverPerG: 95 },
  USD: { symbol: '$', goldPerG: 86, silverPerG: 1.05 },
  GBP: { symbol: '£', goldPerG: 68, silverPerG: 0.85 },
  EUR: { symbol: '€', goldPerG: 80, silverPerG: 0.98 },
  SAR: { symbol: 'SAR ', goldPerG: 325, silverPerG: 3.9 },
  AED: { symbol: 'AED ', goldPerG: 318, silverPerG: 3.85 },
};

const SILVER_NISAB_GRAMS = 612.36;
const GOLD_NISAB_GRAMS = 87.48;

function speakArabicRescueDua(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.rate = 0.82;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore if speech synthesis unavailable
  }
}

export const LifeToolsSuiteView: React.FC<LifeToolsSuiteViewProps> = ({
  initialTab = 'heart_rescue',
  onBack,
  onOpenAyahInReader,
}) => {
  const [activeTab, setActiveTab] = useState<LifeToolsTab>(initialTab);
  const [selectedSituationId, setSelectedSituationId] = useState<string>('all');

  // Zakah, Sadaqah & Fast Ledger
  const [ledger, setLedger] = useState<ZakahAndFastLedger>(() => loadZakahAndFastLedger());
  const [sadaqahAmount, setSadaqahAmount] = useState<string>('');
  const [sadaqahNote, setSadaqahNote] = useState<string>('');

  // Prophetic Wellness
  const [wellness, setWellness] = useState(() => loadPropheticWellness());
  const [wellnessCat, setWellnessCat] = useState<'All' | PropheticWellnessItem['category']>('All');

  const updateLedger = (patch: Partial<ZakahAndFastLedger>) => {
    setLedger((prev) => {
      const next = { ...prev, ...patch };
      saveZakahAndFastLedger(next);
      return next;
    });
  };

  const handleCurrencySwitch = (currency: CurrencyCode) => {
    const preset = CURRENCY_META[currency];
    updateLedger({
      currency,
      goldPricePerGram: preset.goldPerG,
      silverPricePerGram: preset.silverPerG,
    });
  };

  const zakahMetrics = useMemo(() => {
    const goldVal = Math.max(0, ledger.goldGramsOwned) * Math.max(0, ledger.goldPricePerGram);
    const silverVal = Math.max(0, ledger.silverGramsOwned) * Math.max(0, ledger.silverPricePerGram);
    const totalAssets =
      Math.max(0, ledger.cashAndSavings) +
      Math.max(0, ledger.investmentsAndBusiness) +
      goldVal +
      silverVal;
    const netWealth = Math.max(0, totalAssets - Math.max(0, ledger.liabilitiesOwed));
    const nisabThreshold =
      ledger.nisabStandard === 'gold'
        ? GOLD_NISAB_GRAMS * Math.max(0, ledger.goldPricePerGram)
        : SILVER_NISAB_GRAMS * Math.max(0, ledger.silverPricePerGram);
    const isEligible = netWealth >= nisabThreshold && nisabThreshold > 0;
    const zakahPayable = isEligible ? netWealth * 0.025 : 0;
    return {
      goldVal,
      silverVal,
      totalAssets,
      netWealth,
      nisabThreshold,
      isEligible,
      zakahPayable,
    };
  }, [ledger]);

  const totalSadaqahLogged = useMemo(
    () => ledger.sadaqahLogs.reduce((acc, row) => acc + (Number(row.amount) || 0), 0),
    [ledger.sadaqahLogs]
  );

  const handleAddSadaqah = () => {
    const num = Number(sadaqahAmount);
    if (!isFinite(num) || num <= 0) return;
    const nextLogs = [
      {
        id: `sad_${Date.now()}`,
        dateISO: getTodayCivilISO(),
        amount: num,
        note: sadaqahNote.trim() || 'Charity / Sadaqah',
      },
      ...ledger.sadaqahLogs,
    ];
    updateLedger({ sadaqahLogs: nextLogs });
    setSadaqahAmount('');
    setSadaqahNote('');
  };

  const handleDeleteSadaqah = (id: string) => {
    updateLedger({ sadaqahLogs: ledger.sadaqahLogs.filter((r) => r.id !== id) });
  };

  const handleToggleWellnessHabit = (habitId: string) => {
    const today = getTodayCivilISO();
    const exists = wellness.checkedIds.includes(habitId);
    const nextChecked = exists
      ? wellness.checkedIds.filter((id) => id !== habitId)
      : [...wellness.checkedIds, habitId];
    const nextState = {
      dateISO: today,
      checkedIds: nextChecked,
      historyDates: {
        ...wellness.historyDates,
        [today]: nextChecked.length,
      },
    };
    setWellness(nextState);
    savePropheticWellness(nextState);
  };

  const filteredSituations = useMemo(() => {
    if (selectedSituationId === 'all') return HEART_RESCUE_SITUATIONS;
    return HEART_RESCUE_SITUATIONS.filter((s) => s.id === selectedSituationId);
  }, [selectedSituationId]);

  const filteredHabits = useMemo(() => {
    if (wellnessCat === 'All') return PROPHETIC_WELLNESS_HABITS;
    return PROPHETIC_WELLNESS_HABITS.filter((h) => h.category === wellnessCat);
  }, [wellnessCat]);

  const recent7DaySummary = useMemo(() => {
    const entries = Object.entries(wellness.historyDates || {});
    if (entries.length === 0) return { daysActive: 0, totalTicks: wellness.checkedIds.length };
    const sorted = entries.sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7);
    return {
      daysActive: sorted.filter(([, count]) => count > 0).length,
      totalTicks: sorted.reduce((sum, [, count]) => sum + count, 0),
    };
  }, [wellness]);

  const currSym = CURRENCY_META[ledger.currency].symbol;
  const formatMoney = (val: number) =>
    `${currSym}${val.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  return (
    <div className="flex-1 h-full flex flex-col bg-white text-black dark:bg-black dark:text-white overflow-hidden animate-view-enter">
      {/* Header */}
      <header className="shrink-0 px-3.5 py-2.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2 bg-white dark:bg-black">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={onBack}
            className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-900 active:scale-95 transition-all"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm font-bold font-cinzel truncate">
              Everyday Muslim Life Studio
            </h1>
            <p className="text-[10.5px] text-neutral-500 dark:text-neutral-400 truncate font-medium">
              Heart Rescue &amp; Istikharah · Zakah &amp; Fasts · Prophetic Wellness
            </p>
          </div>
        </div>
        <span className="px-2 py-1 rounded-lg border border-[#D4AF37]/60 text-[9.5px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] shrink-0">
          Practical Fiqh
        </span>
      </header>

      {/* 3-Tab Switcher */}
      <div className="shrink-0 px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'heart_rescue' as LifeToolsTab, label: 'Heart Rescue', icon: HeartHandshake },
            { id: 'zakah_fasts' as LifeToolsTab, label: 'Zakah & Fasts', icon: Coins },
            { id: 'wellness' as LifeToolsTab, label: 'Sunnah Health', icon: HeartPulse },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-2 py-1.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                  active
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-2xs ring-1 ring-[#D4AF37]'
                    : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 min-h-0 overflow-y-auto scroll-smooth-touch p-3.5 space-y-4">
        {/* TAB 1: HEART RESCUE & SALAT AL-ISTIKHARAH */}
        {activeTab === 'heart_rescue' && (
          <div className="space-y-3.5">
            <div className="p-3 rounded-2xl border border-[#D4AF37]/45 bg-[#FFFDF6] dark:bg-[#131006] space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] block">
                Immediate Prophetic Pocket Shelter
              </span>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Select what your heart is facing right now for authentic Sunnah Duas, calm step-by-step guidance, and Salat al-Istikharah.
              </p>
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              <button
                onClick={() => setSelectedSituationId('all')}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${
                  selectedSituationId === 'all'
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                }`}
              >
                All ({HEART_RESCUE_SITUATIONS.length})
              </button>
              {HEART_RESCUE_SITUATIONS.map((sit) => {
                const active = selectedSituationId === sit.id;
                return (
                  <button
                    key={sit.id}
                    onClick={() => setSelectedSituationId(sit.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${
                      active
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black dark:border-[#D4AF37]'
                        : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {sit.title.split('—')[0].split('&')[0].trim()}
                  </button>
                );
              })}
            </div>

            {/* Situation Cards */}
            <div className="space-y-3">
              {filteredSituations.map((sit) => (
                <article
                  key={sit.id}
                  className="card-elevated p-4 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold font-cinzel text-black dark:text-white leading-snug">
                        {sit.title}
                      </h2>
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {sit.subtitle}
                      </p>
                    </div>
                    <button
                      onClick={() => speakArabicRescueDua(sit.arabicDua)}
                      className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center gap-1 shrink-0 active:scale-95 transition-transform"
                      title="Listen to Arabic Dua"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>

                  {/* Arabic Dua */}
                  <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
                    <p
                      dir="rtl"
                      className="font-quran text-xl sm:text-2xl leading-[2.1] text-right text-black dark:text-white [letter-spacing:0]"
                    >
                      <HighlightedArabicText text={sit.arabicDua} />
                    </p>
                    <p className="text-[11.5px] font-semibold italic text-[#9A7214] dark:text-[#E5C158] leading-relaxed">
                      {sit.transliteration}
                    </p>
                    <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      <HighlightedText text={sit.englishMeaning} />
                    </p>
                  </div>

                  {/* Numbered Action Steps */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                      What To Do Right Now
                    </span>
                    {sit.actionSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                        <span className="w-5 h-5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">
                          <HighlightedText text={step} />
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer citation & Quran jump */}
                  <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium text-neutral-500 dark:text-neutral-400 truncate">
                      {sit.source}
                    </span>
                    {sit.quranRef && (
                      <button
                        onClick={() =>
                          onOpenAyahInReader(sit.quranRef!.surahNumber, sit.quranRef!.ayahNumber)
                        }
                        className="min-h-[36px] px-2.5 py-1 rounded-xl border border-black dark:border-white text-[11px] font-bold flex items-center gap-1 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shrink-0"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>{sit.quranRef.label}</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ZAKAH, SADAQAH & MISSED-FAST TRACKER */}
        {activeTab === 'zakah_fasts' && (
          <div className="space-y-4">
            {/* Live Zakah Summary Hero */}
            <div className="p-4 rounded-3xl bg-black text-white dark:bg-white dark:text-black border border-[#D4AF37] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-80 block">
                    Annual Zakah (2.5%)
                  </span>
                  <div className="text-2xl font-bold font-mono tabular-nums mt-0.5 text-[#E5C158] dark:text-[#9A7214]">
                    {formatMoney(zakahMetrics.zakahPayable)}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-75 block">
                    Nisab ({ledger.nisabStandard === 'gold' ? '87.48g Gold' : '612.36g Silver'})
                  </span>
                  <span className="text-xs font-mono font-bold tabular-nums">
                    {formatMoney(zakahMetrics.nisabThreshold)}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/20 dark:border-black/15 flex items-center justify-between text-[11px]">
                <span className="opacity-85">
                  Net Zakatable Wealth:{' '}
                  <strong className="font-mono tabular-nums">
                    {formatMoney(zakahMetrics.netWealth)}
                  </strong>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                    zakahMetrics.isEligible
                      ? 'bg-[#D4AF37] text-black'
                      : 'bg-white/15 text-white dark:bg-black/10 dark:text-black'
                  }`}
                >
                  {zakahMetrics.isEligible ? 'Above Nisab · Obligatory' : 'Below Nisab'}
                </span>
              </div>
            </div>

            {/* Currency & Nisab Standard Controls */}
            <div className="p-3.5 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Calculator className="w-3.5 h-3.5 text-[#9A7214] dark:text-[#E5C158]" />
                  <span>Currency &amp; Nisab Standard</span>
                </div>
                <div className="flex items-center gap-1">
                  {(['silver', 'gold'] as const).map((std) => (
                    <button
                      key={std}
                      onClick={() => updateLedger({ nisabStandard: std })}
                      className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold border capitalize transition-all ${
                        ledger.nisabStandard === std
                          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                          : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700'
                      }`}
                    >
                      {std}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
                {(Object.keys(CURRENCY_META) as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => handleCurrencySwitch(code)}
                    className={`min-h-[36px] px-3 py-1 rounded-xl border text-[11px] font-bold transition-all ${
                      ledger.currency === code
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              {/* Rate per Gram */}
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1 text-[11px]">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                    Gold / gram ({currSym.trim()})
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={ledger.goldPricePerGram}
                    onChange={(e) => updateLedger({ goldPricePerGram: Number(e.target.value) || 0 })}
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                  />
                </label>
                <label className="space-y-1 text-[11px]">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                    Silver / gram ({currSym.trim()})
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={ledger.silverPricePerGram}
                    onChange={(e) =>
                      updateLedger({ silverPricePerGram: Number(e.target.value) || 0 })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                  />
                </label>
              </div>

              {/* Assets & Liabilities */}
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1 text-[11px]">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                    Cash &amp; Bank Savings
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={ledger.cashAndSavings || ''}
                    placeholder="0"
                    onChange={(e) => updateLedger({ cashAndSavings: Number(e.target.value) || 0 })}
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                  />
                </label>
                <label className="space-y-1 text-[11px]">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                    Investments &amp; Stock
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={ledger.investmentsAndBusiness || ''}
                    placeholder="0"
                    onChange={(e) =>
                      updateLedger({ investmentsAndBusiness: Number(e.target.value) || 0 })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                  />
                </label>
                <label className="space-y-1 text-[11px]">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                    Gold Owned (grams)
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={ledger.goldGramsOwned || ''}
                    placeholder="0"
                    onChange={(e) => updateLedger({ goldGramsOwned: Number(e.target.value) || 0 })}
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                  />
                </label>
                <label className="space-y-1 text-[11px]">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                    Silver Owned (grams)
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={ledger.silverGramsOwned || ''}
                    placeholder="0"
                    onChange={(e) =>
                      updateLedger({ silverGramsOwned: Number(e.target.value) || 0 })
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                  />
                </label>
              </div>

              <label className="space-y-1 text-[11px] block">
                <span className="font-bold text-neutral-600 dark:text-neutral-400 block">
                  Immediate Debts &amp; Short-Term Bills Deductible ({currSym.trim()})
                </span>
                <input
                  type="number"
                  min="0"
                  value={ledger.liabilitiesOwed || ''}
                  placeholder="0"
                  onChange={(e) => updateLedger({ liabilitiesOwed: Number(e.target.value) || 0 })}
                  className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-bold"
                />
              </label>
            </div>

            {/* Missed Fasts (Qaza) Ledger */}
            <div className="p-4 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold font-cinzel">Missed Ramadan Fasts (Qaza)</h3>
                  <p className="text-[10.5px] text-neutral-500 dark:text-neutral-400">
                    Track fasts kept in Shawwal, Mondays/Thursdays, or White Days.
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#9A7214] dark:text-[#E5C158] tabular-nums">
                  {ledger.missedFastsCompleted} Made Up
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 block">
                    Remaining Missed Fasts
                  </span>
                  <span className="text-xl font-bold font-mono tabular-nums">
                    {ledger.missedFastsRemaining}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateLedger({
                        missedFastsRemaining: Math.max(0, ledger.missedFastsRemaining + 1),
                      })
                    }
                    className="w-10 h-10 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex items-center justify-center active:scale-95"
                    title="Add missed fast to ledger"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (ledger.missedFastsRemaining <= 0) return;
                      updateLedger({
                        missedFastsRemaining: ledger.missedFastsRemaining - 1,
                        missedFastsCompleted: ledger.missedFastsCompleted + 1,
                      });
                    }}
                    disabled={ledger.missedFastsRemaining <= 0}
                    className="min-h-[40px] px-3 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center gap-1 disabled:opacity-40 active:scale-95"
                    title="Mark 1 missed fast completed today"
                  >
                    <Minus className="w-3.5 h-3.5" />
                    <span>Complete 1 Fast</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sadaqah Charity Log */}
            <div className="p-4 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold font-cinzel">Private Sadaqah Log</h3>
                <span className="text-xs font-mono font-bold tabular-nums text-[#9A7214] dark:text-[#E5C158]">
                  Total: {formatMoney(totalSadaqahLogged)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={sadaqahAmount}
                  onChange={(e) => setSadaqahAmount(e.target.value)}
                  placeholder={`Amount (${currSym.trim()})`}
                  className="w-28 px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold"
                />
                <input
                  type="text"
                  value={sadaqahNote}
                  onChange={(e) => setSadaqahNote(e.target.value)}
                  placeholder="Purpose (e.g. Food, Mosque, Family)"
                  className="flex-1 min-w-0 px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs"
                />
                <button
                  onClick={handleAddSadaqah}
                  className="min-h-[38px] px-3 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold shrink-0 active:scale-95"
                >
                  Log
                </button>
              </div>

              {ledger.sadaqahLogs.length === 0 ? (
                <p className="text-[11px] text-neutral-500 text-center py-2">
                  No Sadaqah entries logged yet — even a quiet small gift counts immensely.
                </p>
              ) : (
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {ledger.sadaqahLogs.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold block truncate">{entry.note}</span>
                        <span className="text-[10px] text-neutral-500 font-mono">{entry.dateISO}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono font-bold tabular-nums">
                          {formatMoney(entry.amount)}
                        </span>
                        <button
                          onClick={() => handleDeleteSadaqah(entry.id)}
                          className="p-1 text-neutral-400 hover:text-black dark:hover:text-white"
                          aria-label="Delete charity entry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PROPHETIC WELLNESS & HABITS CHECKLIST */}
        {activeTab === 'wellness' && (
          <div className="space-y-3.5">
            {/* Daily Summary Banner */}
            <div className="p-4 rounded-3xl border border-[#D4AF37]/50 bg-[#FFFDF6] dark:bg-[#131006] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] block">
                    Prophetic Wellness · {getTodayCivilISO()}
                  </span>
                  <h2 className="text-sm font-bold font-cinzel mt-0.5">
                    {wellness.checkedIds.length} of {PROPHETIC_WELLNESS_HABITS.length} Sunnah Habits Today
                  </h2>
                </div>
                <div className="text-right text-[11px] font-mono tabular-nums">
                  <span className="block font-bold">{recent7DaySummary.daysActive}/7 Days</span>
                  <span className="text-neutral-500">{recent7DaySummary.totalTicks} weekly ticks</span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-[#D4AF37] transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (wellness.checkedIds.length / PROPHETIC_WELLNESS_HABITS.length) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {(['All', 'Morning', 'Nutrition', 'Body', 'Evening'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setWellnessCat(cat)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${
                    wellnessCat === cat
                      ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black dark:border-[#D4AF37]'
                      : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Checklist Items */}
            <div className="space-y-2">
              {filteredHabits.map((item) => {
                const checked = wellness.checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleToggleWellnessHabit(item.id)}
                    className={`card-elevated w-full p-3.5 rounded-2xl border text-left flex items-start justify-between gap-3 transition-all ${
                      checked
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black dark:border-[#D4AF37]'
                        : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          checked
                            ? 'bg-[#D4AF37] border-[#D4AF37] text-black'
                            : 'border-neutral-400 dark:border-neutral-600'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold leading-snug">{item.title}</span>
                          <span
                            dir="rtl"
                            className={`font-quran text-sm [letter-spacing:0] ${
                              checked ? 'text-[#E5C158] dark:text-[#9A7214]' : 'text-[#9A7214] dark:text-[#E5C158]'
                            }`}
                          >
                            {item.arabicLabel}
                          </span>
                        </div>
                        <p className="text-[11px] opacity-90 leading-relaxed">
                          <HighlightedText text={item.benefit} onInverted={checked} />
                        </p>
                        <span className="text-[10px] font-medium opacity-70 block">
                          {item.category} · {item.source}
                        </span>
                      </div>
                    </div>
                    <Sparkles className="w-3.5 h-3.5 shrink-0 opacity-60 mt-1" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
