import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Share2,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Quote,
  Heart,
  PenLine,
  BookmarkCheck,
  Calendar,
  Layers,
} from 'lucide-react';
import { DailyInspirationItem, getTodaysInspirations } from '../data/dailyInspirations';
import { playGentleChime } from '../utils/notifications';
import { HighlightedText, HighlightedArabicText } from './HighlightedText';

interface DailyInspirationViewProps {
  onBackToDashboard: () => void;
}

interface SavedJournalEntry {
  id: string;
  date: string;
  theme: string;
  text: string;
  mood: string;
}

export const DailyInspirationView: React.FC<DailyInspirationViewProps> = ({
  onBackToDashboard,
}) => {
  const [activeTab, setActiveTab] = useState<'wisdom' | 'journal' | 'exegesis'>('wisdom');
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportTheme, setExportTheme] = useState<'obsidian' | 'emerald' | 'gold'>('obsidian');

  // Checkpoints for animated completion ring
  const [readAyah, setReadAyah] = useState<boolean>(() => {
    try {
      return localStorage.getItem('annur_insp_ayah_read') === 'true';
    } catch {
      return false;
    }
  });
  const [readHadith, setReadHadith] = useState<boolean>(() => {
    try {
      return localStorage.getItem('annur_insp_hadith_read') === 'true';
    } catch {
      return false;
    }
  });

  // Journal note state
  const [journalNote, setJournalNote] = useState('');
  const [selectedMood, setSelectedMood] = useState('Grateful');
  const [savedEntries, setSavedEntries] = useState<SavedJournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem('annur_inspiration_journal');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const inspirations = getTodaysInspirations();
  const todayDateString = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Calculate animated reflection score (0%, 33%, 66%, 100%)
  const hasJournalToday = savedEntries.some(
    (e) => e.date === new Date().toISOString().split('T')[0]
  );
  let score = 0;
  if (readAyah) score += 33;
  if (readHadith) score += 33;
  if (hasJournalToday || journalNote.trim().length > 5) score += 34;
  const reflectionPercent = Math.min(100, score);

  // Circumference for animated percent ring (inside viewBox 0 0 100 100)
  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius; // ~263.9
  const ringOffset = ringCircumference - (ringCircumference * reflectionPercent) / 100;

  const handleCopyWisdom = (item: DailyInspirationItem) => {
    const textToCopy = `"${item.arabicText}"\n\n${item.englishText}\n\n— ${item.reference}\n(An-Nur Sacred Companion)`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveJournalNote = () => {
    if (!journalNote.trim()) return;
    const today = new Date().toISOString().split('T')[0];
    const newEntry: SavedJournalEntry = {
      id: `entry_${Date.now()}`,
      date: today,
      theme: inspirations.ayah.theme,
      text: journalNote.trim(),
      mood: selectedMood,
    };
    const updated = [newEntry, ...savedEntries];
    setSavedEntries(updated);
    try {
      localStorage.setItem('annur_inspiration_journal', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setJournalNote('');
    playGentleChime();
  };

  // High-DPI Story Card Exporter with theme selection
  const handleExportCard = async (item: DailyInspirationItem, type: 'Ayah' | 'Hadith') => {
    setIsExporting(true);
    const canvas = document.createElement('canvas');
    const width = 1080;
    const height = 1350;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setIsExporting(false);
      return;
    }

    // 1. Monochrome Gradient Background
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    if (exportTheme === 'emerald') {
      bgGrad.addColorStop(0, '#171717');
      bgGrad.addColorStop(0.5, '#262626');
      bgGrad.addColorStop(1, '#0a0a0a');
    } else if (exportTheme === 'gold') {
      bgGrad.addColorStop(0, '#000000');
      bgGrad.addColorStop(0.5, '#171717');
      bgGrad.addColorStop(1, '#000000');
    } else {
      bgGrad.addColorStop(0, '#0a0a0a');
      bgGrad.addColorStop(0.5, '#171717');
      bgGrad.addColorStop(1, '#000000');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Double Monochrome Border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    ctx.strokeStyle = '#525252';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(55, 55, width - 110, height - 110);

    // 3. Header Branding
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px serif';
    ctx.textAlign = 'center';
    ctx.fillText('AN-NUR • القرآن الكريم', width / 2, 140);

    ctx.fillStyle = '#a3a3a3';
    ctx.font = '600 24px sans-serif';
    ctx.fillText(`${type.toUpperCase()} OF THE DAY`, width / 2, 180);

    // 4. Category / Theme Pill
    ctx.fillStyle = '#e5e5e5';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`“${item.theme.toUpperCase()}”`, width / 2, 240);

    // 5. Arabic Calligraphy
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 50px "Amiri", "Scheherazade New", serif';
    ctx.textAlign = 'center';
    ctx.direction = 'rtl';

    const wrapText = (text: string, maxWidth: number) => {
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = words[0];
      for (let i = 1; i < words.length; i++) {
        const testLine = currentLine + ' ' + words[i];
        if (ctx.measureText(testLine).width < maxWidth) {
          currentLine = testLine;
        } else {
          lines.push(currentLine);
          currentLine = words[i];
        }
      }
      lines.push(currentLine);
      return lines;
    };

    const arabicLines = wrapText(item.arabicText, width - 200);
    let startY = 410;
    arabicLines.forEach((line) => {
      ctx.fillText(line, width / 2, startY);
      startY += 75;
    });

    // 6. Ornamental Divider
    ctx.direction = 'ltr';
    ctx.fillStyle = '#ffffff';
    ctx.font = '28px serif';
    ctx.fillText('❖  ❖  ❖', width / 2, startY + 40);
    startY += 100;

    // 7. English Translation
    ctx.fillStyle = '#f5f5f5';
    ctx.font = '400 32px sans-serif';
    ctx.textAlign = 'center';

    const englishLines = wrapText(`"${item.englishText}"`, width - 220);
    englishLines.forEach((line) => {
      ctx.fillText(line, width / 2, startY);
      startY += 48;
    });

    // 8. Reference
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`— ${item.reference}`, width / 2, height - 190);

    ctx.fillStyle = '#a3a3a3';
    ctx.font = 'italic 22px sans-serif';
    ctx.fillText(item.reflection, width / 2, height - 130);

    // Export image blob
    canvas.toBlob(async (blob) => {
      setIsExporting(false);
      if (!blob) return;

      const file = new File([blob], `annur_${type.toLowerCase()}_of_the_day.png`, {
        type: 'image/png',
      });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: `${type} of the Day`,
            text: `${item.englishText} — ${item.reference}`,
          });
          return;
        } catch {
          // fallback
        }
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `annur_${type.toLowerCase()}_of_the_day.png`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  return (
    <div className="flex-1 min-h-0 block max-w-md w-full mx-auto bg-white dark:bg-black px-5 py-3 pb-6 overflow-y-auto overflow-x-clip select-none">
      {/* 1. Header Bar */}
      <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
        <button
          onClick={onBackToDashboard}
          className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-xl transition-colors active:scale-95"
          title="Back to Dashboard"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <div className="text-center">
          <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold block">
            {todayDateString}
          </span>
          <h1 className="text-base font-bold text-black dark:text-white">
            Daily Inspiration
          </h1>
        </div>

        <button
          onClick={() => handleCopyWisdom(inspirations.ayah)}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black text-black dark:text-white hover:border-black dark:hover:border-white transition-all active:scale-95"
          title="Copy Today's Wisdom"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* 2. Reflection Progress Ring Banner */}
      <div className="my-3 p-4 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-semibold tracking-widest opacity-75">
            Contemplation Radiance
          </span>
          <h3 className="text-base font-bold">
            {reflectionPercent === 100
              ? 'Heart Fully Illuminated'
              : 'Daily Spiritual Reflection'}
          </h3>
          <p className="text-xs opacity-85 font-medium">
            {reflectionPercent === 100
              ? 'All daily reflections and journal thoughts recorded.'
              : 'Complete reading the Ayah, Hadith & write your insight.'}
          </p>
        </div>

        {/* Animated SVG Ring */}
        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              className="opacity-20"
            />
            <circle
              cx="50"
              cy="50"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <span className="absolute font-bold text-sm tabular-nums">
            {reflectionPercent}%
          </span>
        </div>
      </div>

      {/* 3. View Switcher Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-xs font-semibold mb-3">
        <button
          onClick={() => setActiveTab('wisdom')}
          className={`py-2 rounded-lg transition-all text-center ${
            activeTab === 'wisdom'
              ? 'bg-black text-white dark:bg-white dark:text-black'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          Today’s Wisdom
        </button>
        <button
          onClick={() => setActiveTab('exegesis')}
          className={`py-2 rounded-lg transition-all text-center ${
            activeTab === 'exegesis'
              ? 'bg-black text-white dark:bg-white dark:text-black'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          Exegesis
        </button>
        <button
          onClick={() => setActiveTab('journal')}
          className={`py-2 rounded-lg transition-all text-center ${
            activeTab === 'journal'
              ? 'bg-black text-white dark:bg-white dark:text-black'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          Journal
        </button>
      </div>

      {activeTab === 'wisdom' && (
        <div className="space-y-4 flex-1">
          {/* Card 1: Ayah of the Day */}
          <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-black dark:text-white text-[10px]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Ayah · {inspirations.ayah.theme}</span>
              </span>
              <button
                onClick={() => {
                  setReadAyah(true);
                  try {
                    localStorage.setItem('annur_insp_ayah_read', 'true');
                  } catch {}
                  playGentleChime();
                }}
                className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all ${
                  readAyah
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <BookmarkCheck className="w-3 h-3" />
                <span>{readAyah ? 'Contemplated' : 'Mark Read'}</span>
              </button>
            </div>

            <p
              className="font-quran text-2xl sm:text-3xl text-black dark:text-white leading-relaxed font-bold text-right pt-1"
              dir="rtl"
            >
              <HighlightedArabicText text={inspirations.ayah.arabicText} />
            </p>

            <p className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed font-medium">
              "<HighlightedText text={inspirations.ayah.englishText} />"
            </p>

            <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs">
              <span className="font-semibold text-black dark:text-white">
                {inspirations.ayah.reference}
              </span>
              <button
                onClick={() => handleExportCard(inspirations.ayah, 'Ayah')}
                className="flex items-center gap-1 text-xs font-semibold text-black dark:text-white hover:underline"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Export Story Card</span>
              </button>
            </div>
          </div>

          {/* Card 2: Hadith of the Day */}
          <div className="p-5 rounded-3xl bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 shadow-md space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-black dark:text-white text-[10px]">
                <Quote className="w-3.5 h-3.5" />
                <span>Sahih Hadith • {inspirations.hadith.theme}</span>
              </span>
              <button
                onClick={() => {
                  setReadHadith(true);
                  try {
                    localStorage.setItem('annur_insp_hadith_read', 'true');
                  } catch {}
                  playGentleChime();
                }}
                className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full transition-all ${
                  readHadith
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-black dark:hover:text-white'
                }`}
              >
                <BookmarkCheck className="w-3 h-3" />
                <span>{readHadith ? 'Contemplated' : 'Mark Read'}</span>
              </button>
            </div>

            <p
              className="font-quran text-2xl text-black dark:text-white leading-relaxed font-bold text-right pt-1"
              dir="rtl"
            >
              <HighlightedArabicText text={inspirations.hadith.arabicText} />
            </p>

            <p className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed font-medium">
              "<HighlightedText text={inspirations.hadith.englishText} />"
            </p>

            <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs">
              <span className="font-bold text-black dark:text-white">
                {inspirations.hadith.reference}
              </span>
              <button
                onClick={() => handleExportCard(inspirations.hadith, 'Hadith')}
                className="flex items-center gap-1 text-xs font-bold text-black dark:text-white hover:underline"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Export Story Card</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'exegesis' && (
        <div className="space-y-4 flex-1">
          {/* Detailed Exegesis Breakdown */}
          <div className="p-5 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
            <h3 className="text-sm font-bold text-black dark:text-white font-cinzel flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-black dark:text-white" />
              <span>Deep Linguistic Exegesis</span>
            </h3>
            <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <HighlightedText text={inspirations.ayah.reflection} />
            </p>

            <div className="p-3.5 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-[10px] text-black dark:text-white block">
                Quranic Linguistic Nuance
              </span>
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                In classical Arabic grammar, notice how hardship (*الْعُسْرِ*) is preceded by the definite article *Al-*, denoting a specific and finite difficulty, whereas ease (*يُسْرًا*) is indefinite, denoting boundless, multiplied divine relief.
              </p>
            </div>
          </div>

          {/* Social Story Card Theme Picker */}
          <div className="p-4 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
            <span className="text-xs font-bold text-black dark:text-white block">
              Story Card Theme Style
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[
                { id: 'obsidian' as const, label: 'Obsidian Night' },
                { id: 'emerald' as const, label: 'Charcoal Deep' },
                { id: 'gold' as const, label: 'Monochrome Luxe' },
              ].map((th) => (
                <button
                  key={th.id}
                  onClick={() => setExportTheme(th.id)}
                  className={`py-2 px-1 rounded-xl border text-center font-bold transition-all ${
                    exportTheme === th.id
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-2xs'
                      : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'journal' && (
        <div className="space-y-4 flex-1">
          {/* Note Input */}
          <div className="p-5 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
            <h3 className="text-sm font-bold text-black dark:text-white font-cinzel flex items-center gap-2">
              <PenLine className="w-4 h-4 text-black dark:text-white" />
              <span>Record Personal Spiritual Insight</span>
            </h3>

            {/* Mood selector */}
            <div className="flex flex-wrap gap-1.5 pb-1 text-xs">
              {['Grateful', 'Seeking Strength', 'Repentant', 'At Peace', 'Reflective'].map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMood(m)}
                  className={`px-3 py-1.5 rounded-xl border font-bold transition-all ${
                    selectedMood === m
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-xs'
                      : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <textarea
              value={journalNote}
              onChange={(e) => setJournalNote(e.target.value)}
              placeholder="What did today's verse awaken in your soul? Note a moment of gratitude or a private prayer..."
              className="w-full h-28 p-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-black dark:text-white placeholder:text-neutral-400 text-xs focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
            />

            <button
              onClick={handleSaveJournalNote}
              disabled={!journalNote.trim()}
              className="w-full py-3 rounded-2xl bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-95 disabled:opacity-40 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Save to Reflection Journal</span>
            </button>
          </div>

          {/* Past Notes Log */}
          {savedEntries.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-black dark:text-white block px-1">
                Your Saved Reflections ({savedEntries.length})
              </span>
              <div className="space-y-2">
                {savedEntries.map((e) => (
                  <div
                    key={e.id}
                    className="p-3.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between text-[10px] text-neutral-400 font-bold">
                      <span>{e.date}</span>
                      <span className="px-2 py-0.5 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold">
                        {e.mood}
                      </span>
                    </div>
                    <p className="text-neutral-800 dark:text-neutral-200 font-medium leading-relaxed">
                      "{e.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
