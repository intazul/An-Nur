import React from 'react';
import {
  ArrowLeft,
  Languages,
  Moon,
  Sun,
  Sparkles,
  Sliders,
  Bookmark,
  Download,
  Check,
  BookOpen,
  Volume2,
  Smartphone,
  Wifi,
  WifiOff,
  HardDrive,
  Upload,
  Eye,
} from 'lucide-react';
import { UserProfileData } from '../types/quran';
import { ARABIC_RECITERS, URDU_RECITERS, RECITERS } from '../data/reciters';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWA';
import { exportOfflineBackupJson, importOfflineBackupJson } from '../utils/backupAndHifz';
import { getHijriDateSnapshot } from '../utils/hijriCalendar';

interface AndroidSettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfileData;
  onUpdateProfile: (updates: Partial<UserProfileData>) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenBookmarks: () => void;
  onOpenOfflineManager: () => void;
  onBackupRestored?: () => void;
  onOpenRamadanSanctuary?: () => void;
}

export const AndroidSettingsSheet: React.FC<AndroidSettingsSheetProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
  darkMode,
  onToggleDarkMode,
  onOpenBookmarks,
  onOpenOfflineManager,
  onBackupRestored,
  onOpenRamadanSanctuary,
}) => {
  const hijriToday = React.useMemo(() => getHijriDateSnapshot(new Date()), []);
  const isActualRamadan = hijriToday.month === 9;
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [backupNotice, setBackupNotice] = React.useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleExportBackup = () => {
    try {
      const { keyCount, fileName } = exportOfflineBackupJson();
      setBackupNotice({
        type: 'ok',
        text: `Saved ${keyCount} offline records to ${fileName}`,
      });
    } catch {
      setBackupNotice({
        type: 'err',
        text: 'Could not generate backup file on this device.',
      });
    }
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const result = importOfflineBackupJson(String(reader.result || ''));
        setBackupNotice({
          type: 'ok',
          text: `Restored ${result.restoredKeys} items (${result.exportedAt ? new Date(result.exportedAt).toLocaleDateString() : 'backup'}).`,
        });
        onBackupRestored?.();
      } catch (err) {
        setBackupNotice({
          type: 'err',
          text: err instanceof Error ? err.message : 'Invalid backup file.',
        });
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const activePaperTheme = profile.paperTheme || (darkMode ? 'obsidian' : 'light');

  const selectPaperTheme = (mode: 'light' | 'ivory' | 'obsidian' | 'midnight') => {
    const wantsDark = mode === 'obsidian' || mode === 'midnight';
    onUpdateProfile({ paperTheme: mode });
    if (wantsDark !== darkMode) {
      onToggleDarkMode();
    }
  };

  return (
    <div className="fixed inset-0 z-50 max-w-2xl w-full mx-auto paper-canvas flex flex-col h-full animate-in fade-in duration-200 select-none safe-top-zone safe-bottom-zone">
      {/* 1. Calm Top App Bar for Settings */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--paper-border)] flex items-center justify-between paper-surface shrink-0">
        <button
          onClick={onClose}
          className="flex items-center gap-1.5 py-2 px-3 rounded-xl border border-[var(--paper-border)] paper-canvas text-[var(--paper-ink)] font-medium text-xs active:scale-95 transition-transform"
          aria-label="Back to App"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.75]" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 stroke-[1.75] text-[var(--paper-ink)]" />
          <h1 className="text-base font-medium text-[var(--paper-ink)] font-cinzel tracking-tight">
            Settings
          </h1>
        </div>

        <button
          onClick={onClose}
          className="py-2 px-3.5 rounded-xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] font-medium text-xs active:scale-95 transition-all"
        >
          Done
        </button>
      </div>

      {/* 2. Scrollable Settings Body */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 paper-canvas">
        {/* SECTION 1: 4-Mode Theme & Paper Surface Preview Cards */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--paper-muted)]">
            <Moon className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Theme & Paper Mode</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            {(
              [
                {
                  id: 'light' as const,
                  label: 'Light',
                  sub: 'Crisp Gallery',
                  bg: '#FAFAFA',
                  card: '#FFFFFF',
                  line: '#18181B',
                  accent: '#C59B27',
                  border: '#E4E4E7',
                  icon: <Sun className="w-3.5 h-3.5 stroke-[1.75]" />,
                },
                {
                  id: 'ivory' as const,
                  label: 'Warm Ivory',
                  sub: 'Mushaf Paper',
                  bg: '#F6F1E5',
                  card: '#FCF9F2',
                  line: '#2A2318',
                  accent: '#B88D1E',
                  border: '#E3DAC4',
                  icon: <BookOpen className="w-3.5 h-3.5 stroke-[1.75]" />,
                },
                {
                  id: 'obsidian' as const,
                  label: 'Obsidian',
                  sub: 'Soft Charcoal',
                  bg: '#0D0D0F',
                  card: '#16161A',
                  line: '#F2F2F3',
                  accent: '#D4AF37',
                  border: '#27272A',
                  icon: <Moon className="w-3.5 h-3.5 stroke-[1.75]" />,
                },
                {
                  id: 'midnight' as const,
                  label: 'Midnight',
                  sub: 'OLED Pure Black',
                  bg: '#000000',
                  card: '#0C0C0E',
                  line: '#FFFFFF',
                  accent: '#D4AF37',
                  border: '#1F1F23',
                  icon: <Sparkles className="w-3.5 h-3.5 stroke-[1.75]" />,
                },
              ]
            ).map((opt) => {
              const isSelected = activePaperTheme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => selectPaperTheme(opt.id)}
                  className={`p-2.5 rounded-2xl border text-left transition-all active:scale-[0.98] ${
                    isSelected
                      ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/25 paper-surface shadow-sm'
                      : 'border-[var(--paper-border)] paper-surface opacity-85 hover:opacity-100'
                  }`}
                >
                  {/* Live miniature paper swatch */}
                  <div
                    className="h-12 w-full rounded-xl p-2 mb-2 flex flex-col justify-between border"
                    style={{ backgroundColor: opt.bg, borderColor: opt.border }}
                    aria-hidden="true"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="h-1.5 w-8 rounded-full opacity-85"
                        style={{ backgroundColor: opt.line }}
                      />
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: opt.accent }}
                      />
                    </div>
                    <div
                      className="rounded-md px-1.5 py-1 flex flex-col gap-1 border"
                      style={{ backgroundColor: opt.card, borderColor: opt.border }}
                    >
                      <span className="h-1 w-full rounded-full opacity-35" style={{ backgroundColor: opt.line }} />
                      <span className="h-1 w-2/3 rounded-full opacity-20" style={{ backgroundColor: opt.line }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1 text-[var(--paper-ink)]">
                    <span className="font-medium text-[12px] truncate flex items-center gap-1">
                      {opt.icon}
                      {opt.label}
                    </span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 stroke-[2] text-[var(--gold-fard)] shrink-0" />
                    )}
                  </div>
                  <div className="text-[10px] text-[var(--paper-muted)] truncate mt-0.5">
                    {opt.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 1B: Ramadan Exclusive Mode & Preview Toggle */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <span className="flex items-center gap-2">
              <Moon className="w-3.5 h-3.5" />
              <span>Ramadan Special Mode</span>
            </span>
            <span className="text-[10px] font-semibold opacity-70 tabular-nums">
              {hijriToday.hijriFormatted}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl border-[1.5px] border-black dark:border-white bg-white dark:bg-black space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-bold text-black dark:text-white flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isActualRamadan ? 'Ramadan Active Automatically' : 'Ramadan Preview Mode'}
                  </span>
                </div>
                <p className="text-[11px] text-black/75 dark:text-white/75 font-medium leading-snug mt-0.5">
                  {isActualRamadan
                    ? 'Ramadan features are automatically unlocked and counting during this blessed month.'
                    : 'Unlocks Sahoor/Iftar clock, 30-day Fast & Qada ledger, 30-Juz matrix, 3 Ashras & Laylatul Qadr before Ramadan begins.'}
                </p>
              </div>

              {!isActualRamadan && (
                <button
                  onClick={() =>
                    onUpdateProfile({ ramadanPreviewMode: !profile.ramadanPreviewMode })
                  }
                  className={`w-12 h-7 rounded-full transition-colors relative p-0.5 shrink-0 border border-black dark:border-white ${
                    profile.ramadanPreviewMode
                      ? 'bg-black dark:bg-white'
                      : 'bg-neutral-200 dark:bg-neutral-800'
                  }`}
                  aria-label="Toggle Ramadan Preview Mode"
                >
                  <div
                    className={`w-5.5 h-5.5 rounded-full shadow-md transform transition-transform ${
                      profile.ramadanPreviewMode
                        ? 'translate-x-5 bg-white dark:bg-black'
                        : 'translate-x-0 bg-black dark:bg-white'
                    }`}
                  />
                </button>
              )}
            </div>

            {(profile.ramadanPreviewMode || isActualRamadan) && (
              <div className="pt-2.5 border-t border-black/15 dark:border-white/15 space-y-2.5">
                {!isActualRamadan && (
                  <div className="space-y-1.5">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-black/70 dark:text-white/75 block">
                      Preview Day Selector (Currently Day {profile.ramadanPreviewDay || 27})
                    </span>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[
                        { d: 1, label: 'Day 1' },
                        { d: 10, label: 'Day 10' },
                        { d: 17, label: 'Badr 17' },
                        { d: 21, label: 'Odd 21' },
                        { d: 27, label: 'Qadr 27' },
                      ].map((p) => {
                        const active = (profile.ramadanPreviewDay || 27) === p.d;
                        return (
                          <button
                            key={p.d}
                            onClick={() => onUpdateProfile({ ramadanPreviewDay: p.d })}
                            className={`py-1.5 px-1 rounded-xl text-[10px] font-bold border transition-all ${
                              active
                                ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                                : 'bg-white text-black border-black/35 dark:bg-black dark:text-white dark:border-white/35'
                            }`}
                          >
                            {p.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {onOpenRamadanSanctuary && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenRamadanSanctuary();
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Open Ramadan Sanctuary</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: Reading Format Layout (Mushaf Flow vs Verse Cards) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Reading Format Layout</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            {/* 1. Mushaf Mode */}
            <button
              type="button"
              onClick={() => onUpdateProfile({ readingLayout: 'paragraph' })}
              className={`p-3.5 rounded-2xl border text-left transition-all active:scale-[0.98] ${
                profile.readingLayout === 'paragraph'
                  ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/20 paper-surface shadow-sm'
                  : 'border-[var(--paper-border)] paper-surface opacity-85 hover:opacity-100'
              }`}
            >
              {/* Wireframe mini preview */}
              <div className="h-10 rounded-xl bg-[var(--paper-subtle)] border border-[var(--paper-border)] p-2 mb-2.5 flex flex-col justify-center gap-1" aria-hidden="true">
                <span className="h-1 w-full rounded-full bg-[var(--paper-ink)]/45" />
                <span className="h-1 w-full rounded-full bg-[var(--paper-ink)]/30" />
                <span className="h-1 w-4/5 ml-auto rounded-full bg-[var(--gold-fard)]/65" />
              </div>
              <div className="flex items-center justify-between gap-1 mb-0.5">
                <span className="font-medium text-[13px] text-[var(--paper-ink)]">Mushaf Pages</span>
                {profile.readingLayout === 'paragraph' && <Check className="w-3.5 h-3.5 text-[var(--gold-fard)] stroke-[2]" />}
              </div>
              <div className="text-[11px] text-[var(--paper-muted)] leading-snug">
                Continuous Arabic calligraphy flow with Tajweed signs
              </div>
            </button>

            {/* 2. Thematic Paragraph Study Mode */}
            <button
              type="button"
              onClick={() => onUpdateProfile({ readingLayout: 'thematic' })}
              className={`p-3.5 rounded-2xl border text-left transition-all active:scale-[0.98] ${
                profile.readingLayout === 'thematic'
                  ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/20 paper-surface shadow-sm'
                  : 'border-[var(--paper-border)] paper-surface opacity-85 hover:opacity-100'
              }`}
            >
              <div className="h-10 rounded-xl bg-[var(--paper-subtle)] border border-[var(--paper-border)] p-2 mb-2.5 flex flex-col justify-between" aria-hidden="true">
                <span className="h-1 w-10 mx-auto rounded-full bg-[var(--gold-fard)]/75" />
                <div className="space-y-1">
                  <span className="h-1 w-full block rounded-full bg-[var(--paper-ink)]/40" />
                  <span className="h-1 w-3/4 block rounded-full bg-[var(--paper-ink)]/22" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-1 mb-0.5">
                <span className="font-medium text-[13px] text-[var(--paper-ink)]">Thematic Study</span>
                {profile.readingLayout === 'thematic' && <Check className="w-3.5 h-3.5 text-[var(--gold-fard)] stroke-[2]" />}
              </div>
              <div className="text-[11px] text-[var(--paper-muted)] leading-snug">
                Topic-grouped paragraphs with reflective inquiry questions
              </div>
            </button>

            {/* 3. Verse Cards Mode */}
            <button
              type="button"
              onClick={() => onUpdateProfile({ readingLayout: 'cards' })}
              className={`p-3.5 rounded-2xl border text-left transition-all active:scale-[0.98] ${
                profile.readingLayout === 'cards'
                  ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/20 paper-surface shadow-sm'
                  : 'border-[var(--paper-border)] paper-surface opacity-85 hover:opacity-100'
              }`}
            >
              <div className="h-10 rounded-xl bg-[var(--paper-subtle)] border border-[var(--paper-border)] p-2 mb-2.5 flex flex-col justify-between" aria-hidden="true">
                <span className="h-1.5 w-3/4 ml-auto rounded-full bg-[var(--paper-ink)]/55" />
                <span className="h-1 w-full rounded-full bg-[var(--paper-ink)]/25" />
                <span className="h-1 w-5 mx-auto rounded-full bg-[var(--gold-fard)]/75" />
              </div>
              <div className="flex items-center justify-between gap-1 mb-0.5">
                <span className="font-medium text-[13px] text-[var(--paper-ink)]">Verse Slides</span>
                {profile.readingLayout === 'cards' && <Check className="w-3.5 h-3.5 text-[var(--gold-fard)] stroke-[2]" />}
              </div>
              <div className="text-[11px] text-[var(--paper-muted)] leading-snug">
                Verse-by-verse slides with word audio, Tafsir & Hadith
              </div>
            </button>
          </div>

          {/* Thematic Study Layout Indicator */}
          {profile.readingLayout === 'thematic' && (
            <div className="space-y-2 pt-3 pb-1 border-t border-[var(--paper-border)]">
              <div className="flex items-center justify-between text-xs font-bold text-black dark:text-white">
                <span>Thematic Study Style</span>
                <span className="px-2 py-0.5 rounded-md bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold">
                  Zero Vertical Scroll Active
                </span>
              </div>
              <div className="text-[11px] text-neutral-700 dark:text-neutral-300 font-medium">
                One paragraph per slide with specific topic headings, reflective questions, and small noticeable letters.
              </div>
            </div>
          )}

          {/* Cards Layout Indicator */}
          {profile.readingLayout === 'cards' && (
            <div className="space-y-2 pt-3 pb-1 border-t border-[var(--paper-border)]">
              <div className="flex items-center justify-between text-xs font-bold text-black dark:text-white">
                <span>Verse Slides Style</span>
                <span className="px-2 py-0.5 rounded-md bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold">
                  Zero Vertical Scroll Active
                </span>
              </div>
              <div className="text-[11px] text-neutral-700 dark:text-neutral-300 font-medium">
                Horizontal sliding verse cards with translations, Tafsir and authenticated Hadith.
              </div>
            </div>
          )}

          {/* Mushaf Page Turn Style Indicator */}
          {profile.readingLayout === 'paragraph' && (
            <div className="space-y-3 pt-3.5 pb-1 border-t border-[var(--paper-border)]">
              <div className="flex items-center justify-between text-xs font-bold text-black dark:text-white">
                <span>Page Turn Style</span>
                <span className="px-2 py-0.5 rounded-md bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold">
                  Horizontal Page Sliding Active
                </span>
              </div>
              <div className="text-[11px] text-neutral-700 dark:text-neutral-300 font-medium">
                Vertical scrolling is replaced with smooth horizontal page slides and swipe gestures like a real physical book.
              </div>

              {/* Small & Readable Mushaf Font Size */}
              <div className="pt-2 border-t border-black/10 dark:border-neutral-800 space-y-2">
                <div className="flex justify-between text-xs text-neutral-900 dark:text-neutral-300 font-semibold">
                  <span>Mushaf Arabic Size (Small & Crisp)</span>
                  <span className="font-bold tabular-nums text-black dark:text-white">
                    {profile.mushafFontSize || 21}px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { size: 19, label: 'Compact' },
                    { size: 21, label: 'Standard' },
                    { size: 24, label: 'Comfort' },
                  ].map((opt) => (
                    <button
                      key={opt.size}
                      onClick={() => onUpdateProfile({ mushafFontSize: opt.size })}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        (profile.mushafFontSize || 21) === opt.size
                          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-xs'
                          : 'bg-white dark:bg-neutral-800 text-black dark:text-neutral-300 border-neutral-300 dark:border-neutral-700'
                      }`}
                    >
                      {opt.label} ({opt.size}px)
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tajweed Stopping Signs Guidance Toggle */}
          <div className="flex items-center justify-between pt-3 pb-1 border-t border-[var(--paper-border)]">
            <div className="pr-2">
              <div className="text-sm font-bold text-black dark:text-white">
                Highlight Stopping Rules (مـ, قلى, ج, لا, ۩)
              </div>
              <div className="text-xs text-neutral-800 dark:text-neutral-400 font-medium">
                Highlights where to stop or pause; tap any mark for simple guidance
              </div>
            </div>
            <button
              onClick={() => onUpdateProfile({ showTajweedSigns: !profile.showTajweedSigns })}
              className={`w-12 h-7 rounded-full transition-colors relative p-0.5 shrink-0 ${
                profile.showTajweedSigns
                  ? 'bg-black dark:bg-white'
                  : 'bg-neutral-300 dark:bg-neutral-700'
              }`}
              aria-label="Toggle Tajweed Stopping Signs"
            >
              <div
                className={`w-6 h-6 rounded-full shadow-md transform transition-transform ${
                  profile.showTajweedSigns
                    ? 'translate-x-5 bg-white dark:bg-black'
                    : 'translate-x-0 bg-white'
                }`}
              />
            </button>
          </div>
        </div>

        {/* SECTION 3: Translations & Tafsir Configuration (Strict Urdu OR Assamese Exclusivity) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <Languages className="w-3.5 h-3.5" />
            <span>Translations & Tafsir</span>
          </div>

          <div className="space-y-2.5">
            {/* Regional Language Mutually Exclusive Selector (Urdu OR Assamese, Never Both) */}
            <div className="pt-3 pb-1 border-t border-[var(--paper-border)] space-y-2.5">
              <div>
                <div className="text-sm font-bold text-black dark:text-white">
                  Regional Translation & Tafseer
                </div>
                <div className="text-[11px] text-neutral-700 dark:text-neutral-400 font-medium">
                  Select either Urdu or Assamese (only one can be active at a time)
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                {/* None / Off */}
                <button
                  onClick={() => onUpdateProfile({ showUrdu: false, showAssamese: false })}
                  className={`p-2.5 rounded-xl border-2 text-center transition-all ${
                    !profile.showUrdu && !profile.showAssamese
                      ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                      : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-neutral-300 font-medium'
                  }`}
                >
                  <div className="font-bold text-xs">Off</div>
                  <div className="text-[10px] opacity-80">None</div>
                </button>

                {/* Urdu */}
                <button
                  onClick={() => onUpdateProfile({ showUrdu: true, showAssamese: false })}
                  className={`p-2.5 rounded-xl border-2 text-center transition-all ${
                    profile.showUrdu && !profile.showAssamese
                      ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                      : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-neutral-300 font-medium'
                  }`}
                >
                  <div className="font-bold text-xs leading-normal">Urdu (Roman)</div>
                  <div className="text-[10px] opacity-80">In English</div>
                </button>

                {/* Assamese */}
                <button
                  onClick={() => onUpdateProfile({ showAssamese: true, showUrdu: false })}
                  className={`p-2.5 rounded-xl border-2 text-center transition-all ${
                    profile.showAssamese && !profile.showUrdu
                      ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                      : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-neutral-300 font-medium'
                  }`}
                >
                  <div className="font-assamese font-bold text-xs leading-normal">অসমীয়া</div>
                  <div className="text-[10px] opacity-80">Assamese</div>
                </button>
              </div>

              {profile.showAssamese && !profile.showUrdu && (
                <div className="text-[11px] font-medium text-neutral-800 dark:text-neutral-300 pt-0.5">
                  Active: Shaykh Rafeequl Islam Habibur-Rahman Assamese Translation & Tafseer (Urdu disabled)
                </div>
              )}
              {profile.showUrdu && !profile.showAssamese && (
                <div className="text-[11px] font-medium text-neutral-800 dark:text-neutral-300 pt-0.5">
                  Active: Fateh Muhammad Jalandhri Urdu (Roman Transliteration in English) & Tafseer (Assamese disabled)
                </div>
              )}
            </div>

            {/* English Translation Toggle */}
            <div className="flex items-center justify-between pt-3 pb-1 border-t border-[var(--paper-border)]">
              <div className="pr-2">
                <div className="text-sm font-bold text-black dark:text-white">
                  English Translation
                </div>
                <div className="text-xs text-neutral-800 dark:text-neutral-400 font-medium">
                  Saheeh International clear contemporary translation
                </div>
              </div>
              <button
                onClick={() => onUpdateProfile({ showEnglish: !profile.showEnglish })}
                className={`w-12 h-7 rounded-full transition-colors relative p-0.5 shrink-0 ${
                  profile.showEnglish ? 'bg-black dark:bg-white' : 'bg-neutral-300 dark:bg-neutral-700'
                }`}
                aria-label="Toggle English Translation"
              >
                <div
                  className={`w-6 h-6 rounded-full shadow-md transform transition-transform ${
                    profile.showEnglish
                      ? 'translate-x-5 bg-white dark:bg-black'
                      : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>

            {/* Tafsir Commentary Toggle */}
            <div className="flex items-center justify-between pt-3 pb-1 border-t border-[var(--paper-border)]">
              <div className="pr-2">
                <div className="text-sm font-bold text-black dark:text-white">
                  Tafsir Commentary Preview
                </div>
                <div className="text-xs text-neutral-800 dark:text-neutral-400 font-medium">
                  Show exegesis summary in English & selected regional language
                </div>
              </div>
              <button
                onClick={() => onUpdateProfile({ showTafsir: !profile.showTafsir })}
                className={`w-12 h-7 rounded-full transition-colors relative p-0.5 shrink-0 ${
                  profile.showTafsir ? 'bg-black dark:bg-white' : 'bg-neutral-300 dark:bg-neutral-700'
                }`}
                aria-label="Toggle Tafsir Preview"
              >
                <div
                  className={`w-6 h-6 rounded-full shadow-md transform transition-transform ${
                    profile.showTafsir
                      ? 'translate-x-5 bg-white dark:bg-black'
                      : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 4: Ink Rendering Profile */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <Sparkles className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>Calligraphy Ink Contrast</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'gold', label: 'Deep Noir' },
              { id: 'emerald', label: 'Stark' },
              { id: 'lunar', label: 'Soft' },
              { id: 'off', label: 'Default' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => onUpdateProfile({ arabicGlowMode: m.id as any })}
                className={`py-2 px-1 rounded-xl text-xs font-semibold border transition-all text-center ${
                  profile.arabicGlowMode === m.id
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-neutral-100 dark:bg-neutral-900 text-black dark:text-neutral-300 border-neutral-300 dark:border-neutral-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 5: Font Sizing & Traditional Calligraphy Script */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            Font Sizing & Traditional Script
          </div>

          <div className="pt-3.5 pb-1 border-t border-[var(--paper-border)] space-y-4 text-xs">
            {/* Arabic Size Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-bold text-black dark:text-neutral-200">
                <span>Arabic Font Size</span>
                <span className="tabular-nums font-bold text-black dark:text-white">
                  {profile.arabicFontSize}px
                </span>
              </div>
              <input
                type="range"
                min="26"
                max="52"
                step="2"
                value={profile.arabicFontSize}
                onChange={(e) => onUpdateProfile({ arabicFontSize: Number(e.target.value) })}
                className="w-full accent-black dark:accent-white cursor-pointer"
              />
            </div>

            {/* Translation Size Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-bold text-black dark:text-neutral-200">
                <span>Translation Font Size</span>
                <span className="tabular-nums font-bold text-black dark:text-white">
                  {profile.translationFontSize}px
                </span>
              </div>
              <input
                type="range"
                min="13"
                max="22"
                step="1"
                value={profile.translationFontSize}
                onChange={(e) => onUpdateProfile({ translationFontSize: Number(e.target.value) })}
                className="w-full accent-black dark:accent-white cursor-pointer"
              />
            </div>

            {/* Calligraphy Script Selection */}
            <div className="pt-2 border-t border-black/10 dark:border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-black dark:text-white">
                  Arabic Script Style
                </span>
                <span className="text-[10px] font-semibold text-neutral-500 dark:text-neutral-400">
                  Applies across app
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => onUpdateProfile({ calligraphyFont: 'amiri' })}
                  className={`py-3 px-2 rounded-2xl text-center border transition-all space-y-1 active:scale-[0.98] ${
                    profile.calligraphyFont === 'amiri'
                      ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/20 paper-surface text-[var(--paper-ink)] shadow-sm'
                      : 'border-[var(--paper-border)] paper-canvas text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                  }`}
                >
                  <div
                    dir="rtl"
                    style={{ fontFamily: "'Amiri Quran', 'Amiri', serif" }}
                    className="text-lg leading-relaxed font-normal text-[var(--paper-ink)]"
                  >
                    بِسْمِ ٱللَّهِ
                  </div>
                  <div className="text-[11px] font-medium leading-tight flex items-center justify-center gap-1">
                    <span>Uthmani</span>
                    {profile.calligraphyFont === 'amiri' && <Check className="w-3 h-3 text-[var(--gold-fard)] stroke-[2]" />}
                  </div>
                  <div className="text-[9.5px] opacity-70">Amiri Quran</div>
                </button>

                <button
                  type="button"
                  onClick={() => onUpdateProfile({ calligraphyFont: 'scheherazade' })}
                  className={`py-3 px-2 rounded-2xl text-center border transition-all space-y-1 active:scale-[0.98] ${
                    profile.calligraphyFont === 'scheherazade'
                      ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/20 paper-surface text-[var(--paper-ink)] shadow-sm'
                      : 'border-[var(--paper-border)] paper-canvas text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                  }`}
                >
                  <div
                    dir="rtl"
                    style={{ fontFamily: "'Scheherazade New', serif" }}
                    className="text-lg leading-relaxed font-normal text-[var(--paper-ink)]"
                  >
                    بِسْمِ اللَّهِ
                  </div>
                  <div className="text-[11px] font-medium leading-tight flex items-center justify-center gap-1">
                    <span>Madani</span>
                    {profile.calligraphyFont === 'scheherazade' && <Check className="w-3 h-3 text-[var(--gold-fard)] stroke-[2]" />}
                  </div>
                  <div className="text-[9.5px] opacity-70">Scheherazade</div>
                </button>

                <button
                  type="button"
                  onClick={() => onUpdateProfile({ calligraphyFont: 'indopak' })}
                  className={`py-3 px-2 rounded-2xl text-center border transition-all space-y-1 active:scale-[0.98] ${
                    profile.calligraphyFont === 'indopak'
                      ? 'border-[var(--gold-fard)] ring-2 ring-[var(--gold-fard)]/20 paper-surface text-[var(--paper-ink)] shadow-sm'
                      : 'border-[var(--paper-border)] paper-canvas text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                  }`}
                >
                  <div
                    dir="rtl"
                    style={{ fontFamily: "'Lateef', 'Noto Naskh Arabic', serif" }}
                    className="text-xl leading-relaxed font-normal text-[var(--paper-ink)]"
                  >
                    بِسْمِ اللّٰهِ
                  </div>
                  <div className="text-[11px] font-medium leading-tight flex items-center justify-center gap-1">
                    <span>Indo-Pak</span>
                    {profile.calligraphyFont === 'indopak' && <Check className="w-3 h-3 text-[var(--gold-fard)] stroke-[2]" />}
                  </div>
                  <div className="text-[9.5px] opacity-70">South Asian</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6: Recitation Mode & Audio Voices (Arabic + 100% Offline English & Urdu) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <Volume2 className="w-3.5 h-3.5" />
            <span>Recitation Audio Mode</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'arabic', title: 'Arabic Only', sub: 'Original Qari recitation' },
                { id: 'english', title: 'English Audio', sub: 'Human Studio MP3 · Offline' },
                { id: 'urdu', title: 'Urdu Audio', sub: 'Shamshad Ali Khan · Male MP3' },
                { id: 'arabic_english', title: 'Arabic + English', sub: 'Sequential · Studio MP3' },
                { id: 'arabic_urdu', title: 'Arabic + Urdu', sub: 'Arabic + Male Urdu MP3 · Offline' },
              ] as const
            ).map((opt) => {
              const active =
                (profile.recitationLanguageMode || 'arabic') === opt.id ||
                (opt.id === 'arabic_urdu' && profile.recitationLanguageMode === 'both');
              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    if (opt.id === 'urdu' || opt.id === 'arabic_urdu') {
                      onUpdateProfile({
                        recitationLanguageMode: opt.id,
                        showUrdu: true,
                        showAssamese: false,
                      });
                    } else {
                      onUpdateProfile({ recitationLanguageMode: opt.id });
                    }
                  }}
                  className={`p-3 rounded-2xl border-2 text-left transition-all ${
                    active
                      ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                      : 'border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-black dark:text-neutral-300 font-semibold hover:border-black/50'
                  }`}
                >
                  <div className="text-xs font-bold mb-0.5">{opt.title}</div>
                  <div className="text-[10px] opacity-80 leading-tight">{opt.sub}</div>
                </button>
              );
            })}
          </div>

          {/* Urdu Voice Selection (Visible when Urdu or Arabic + Urdu is active) */}
          {(profile.recitationLanguageMode === 'urdu' ||
            profile.recitationLanguageMode === 'both' ||
            profile.recitationLanguageMode === 'arabic_urdu') && (
            <div className="pt-3 pb-1 border-t border-[var(--paper-border)] space-y-2">
              <div className="text-xs font-bold text-black dark:text-white flex items-center justify-between">
                <span>Urdu Translation Reciter (Male)</span>
                <span className="text-[10px] font-mono font-semibold text-neutral-700 dark:text-neutral-300">
                  Offline MP3s
                </span>
              </div>

              <div className="space-y-1.5">
                {URDU_RECITERS.map((r) => {
                  const isSelected = (profile.preferredUrduReciter || 'shamshad') === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => onUpdateProfile({ preferredUrduReciter: r.id })}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        isSelected
                          ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black font-bold shadow-xs'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-800 text-black dark:text-neutral-300'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold">{r.name}</div>
                        <div className={`text-[10px] font-medium ${isSelected ? 'opacity-90' : 'text-neutral-700 dark:text-neutral-400'}`}>
                          {r.style}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-white text-black dark:bg-black dark:text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Arabic Qari Selection (Visible when any Arabic recitation mode is active) */}
          {(profile.recitationLanguageMode === 'arabic' ||
            profile.recitationLanguageMode === 'both' ||
            profile.recitationLanguageMode === 'arabic_english' ||
            profile.recitationLanguageMode === 'arabic_urdu' ||
            !profile.recitationLanguageMode) && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-black dark:text-white">
                Arabic Qari Reciter (عربی قاری)
              </div>
              <div className="space-y-1.5">
                {ARABIC_RECITERS.map((r) => {
                  const isSelected = profile.preferredReciter === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => onUpdateProfile({ preferredReciter: r.id })}
                      className={`w-full p-3 rounded-xl border-2 text-left flex items-center justify-between transition-colors ${
                        isSelected
                          ? 'border-black bg-neutral-100 dark:border-white dark:bg-neutral-900 text-black dark:text-white font-bold'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-900 dark:text-neutral-300 font-medium hover:border-black/50'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-black dark:text-white">{r.name}</div>
                        <div className="text-[11px] text-neutral-700 dark:text-neutral-400 font-medium">
                          {r.style}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Clear Pronunciation & Studio Vocal EQ Toggle */}
          <button
            onClick={() =>
              onUpdateProfile({
                vocalClarityEnhancer: profile.vocalClarityEnhancer === false ? true : false,
              })
            }
            className={`w-full p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-2 transition-all ${
              profile.vocalClarityEnhancer !== false
                ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-bold shadow-xs'
                : 'border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-black dark:text-neutral-300 font-medium'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-bold">Clear Pronunciation & Vocal Clarity EQ</div>
              <div className="text-[10px] opacity-80 leading-tight">
                Enhances Arabic Tajweed, English & Urdu diction clarity
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-white/20 dark:bg-black/20 shrink-0">
              {profile.vocalClarityEnhancer !== false ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        {/* SECTION 7: Offline Capabilities & PWA Installation */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            <HardDrive className="w-3.5 h-3.5" />
            <span>Offline & App Installation</span>
          </div>

          {/* Network Status Badge */}
          <div className="pt-3 pb-1 border-t border-[var(--paper-border)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-black dark:text-white" />
              ) : (
                <WifiOff className="w-4 h-4 text-black dark:text-white" />
              )}
              <div>
                <div className="text-xs font-bold text-black dark:text-white">
                  {isOnline ? 'Online (Ready to sync & cache)' : 'Offline Mode Active'}
                </div>
                <div className="text-[10px] text-neutral-600 dark:text-neutral-400 font-medium">
                  {isOnline
                    ? 'All downloaded chapters & recitations play without network'
                    : 'Running 100% from local device cache'}
                </div>
              </div>
            </div>
          </div>

          {/* PWA App Install Button (if browser supports install prompt or standalone) */}
          {isInstallable && (
            <div className="p-3.5 rounded-2xl border border-black/15 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-black dark:text-white flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-black dark:text-white" />
                  <span>Install as Native Android App</span>
                </div>
                <div className="text-[10px] text-neutral-600 dark:text-neutral-400 font-medium">
                  Add to home screen for fullscreen offline experience.
                </div>
              </div>
              <button
                onClick={install}
                className="py-2 px-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-bold text-xs shadow-xs active:scale-95 transition-all shrink-0"
              >
                Install App
              </button>
            </div>
          )}

          {isInstalled && (
            <div className="p-3 rounded-2xl border border-black/20 dark:border-white/20 bg-neutral-100 dark:bg-neutral-900 flex items-center gap-2 text-xs font-bold text-black dark:text-white">
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Installed as Standalone Native PWA</span>
            </div>
          )}

          {/* One-Tap Backup & Restore (.json) */}
          <div className="pt-3 pb-1 border-t border-[var(--paper-border)] space-y-2.5">
            <div>
              <div className="text-xs font-bold text-black dark:text-white">
                Portable Backup & Restore (.json)
              </div>
              <div className="text-[10px] text-neutral-600 dark:text-neutral-400 font-medium">
                Export or restore your Hifz, Iman records, bookmarks & Khatmah 100% offline
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFileChange}
              className="hidden"
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleExportBackup}
                className="p-2.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Backup</span>
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2.5 rounded-xl border border-black/25 dark:border-white/25 bg-white dark:bg-black text-black dark:text-white text-[11px] font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Restore .json</span>
              </button>
            </div>

            {backupNotice && (
              <div
                className={`p-2 rounded-xl text-[10.5px] font-bold border ${
                  backupNotice.type === 'ok'
                    ? 'bg-neutral-100 dark:bg-neutral-800 border-black/20 dark:border-white/25 text-black dark:text-white'
                    : 'bg-neutral-200 dark:bg-neutral-900 border-black dark:border-white text-black dark:text-white'
                }`}
              >
                {backupNotice.text}
              </div>
            )}
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-2 gap-2 pt-1 pb-2">
            <button
              onClick={() => {
                onClose();
                onOpenBookmarks();
              }}
              className="p-3 rounded-2xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center gap-2 justify-center transition-transform active:scale-95 shadow-xs"
            >
              <Bookmark className="w-4 h-4" />
              <span>Audio Bookmarks</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenOfflineManager();
              }}
              className="p-3 rounded-2xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center gap-2 justify-center transition-transform active:scale-95 shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Offline Manager</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Bottom Action Bar */}
      <div className="p-4 border-t border-[var(--paper-border)] paper-surface shrink-0">
        <button
          onClick={onClose}
          className="w-full h-12 rounded-2xl bg-[#18181B] text-[#FAFAFA] hover:opacity-92 dark:bg-[#F4F4F5] dark:text-[#111113] font-medium text-sm shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4 stroke-[2]" />
          <span>Apply & Save Preferences</span>
        </button>
      </div>
    </div>
  );
};
