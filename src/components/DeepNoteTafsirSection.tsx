import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  Link2,
  ListChecks,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  Zap,
  History,
} from 'lucide-react';
import { DeepNoteTafsirResult, NoteTone } from '../utils/deepTafsirStudy';
import { HighlightedText, HighlighterLegend } from './HighlightedText';

interface DeepNoteTafsirSectionProps {
  study: DeepNoteTafsirResult;
  onNavigateToAyah?: (surahNumber: number, ayahNumber: number) => void;
  compact?: boolean;
}

const NOTE_TONE_STYLE: Record<
  NoteTone,
  { card: string; badge: string; bullet: string; icon: React.ReactNode }
> = {
  core: {
    card: 'bg-[#FCF9EF] dark:bg-[#19160E] border-[#E7DCC0]/80 dark:border-[#D4AF37]/20',
    badge: 'text-[#6A5114] dark:text-[#E8CE78]',
    bullet: 'bg-[#C59B27] dark:bg-[#D4AF37]',
    icon: <Sparkles className="w-3.5 h-3.5 stroke-[1.75] text-[#A47D17] dark:text-[#E8CE78]" />,
  },
  context: {
    card: 'bg-[#F4F9FD] dark:bg-[#101A22] border-[#CFE3F2]/80 dark:border-[#38BDF8]/18',
    badge: 'text-[#184E73] dark:text-[#8FD1F5]',
    bullet: 'bg-[#2C82B5] dark:bg-[#5BB8EC]',
    icon: <History className="w-3.5 h-3.5 stroke-[1.75] text-[#2C82B5] dark:text-[#8FD1F5]" />,
  },
  action: {
    card: 'bg-[#F3FAF6] dark:bg-[#0F1E17] border-[#CCE8D7]/80 dark:border-[#10B981]/18',
    badge: 'text-[#145334] dark:text-[#82DEB6]',
    bullet: 'bg-[#1E8A57] dark:bg-[#49C78E]',
    icon: <Lightbulb className="w-3.5 h-3.5 stroke-[1.75] text-[#1E8A57] dark:text-[#82DEB6]" />,
  },
  linguistic: {
    card: 'bg-[#F7F4FC] dark:bg-[#171323] border-[#DFD5F2]/80 dark:border-[#A78BFA]/18',
    badge: 'text-[#4B3083] dark:text-[#D2C5F8]',
    bullet: 'bg-[#7351B8] dark:bg-[#AA91F2]',
    icon: <BookOpen className="w-3.5 h-3.5 stroke-[1.75] text-[#6B48B0] dark:text-[#D2C5F8]" />,
  },
  warning: {
    card: 'bg-[#FDF5F5] dark:bg-[#211315] border-[#EFD1D1]/80 dark:border-[#EF4444]/18',
    badge: 'text-[#7F2929] dark:text-[#F4B0B0]',
    bullet: 'bg-[#C44545] dark:bg-[#E57373]',
    icon: <AlertTriangle className="w-3.5 h-3.5 stroke-[1.75] text-[#B33939] dark:text-[#F4B0B0]" />,
  },
  connection: {
    card: 'bg-[var(--paper-subtle)] border-[var(--paper-border)]',
    badge: 'text-[var(--paper-ink)]',
    bullet: 'bg-[var(--paper-ink)]',
    icon: <Link2 className="w-3.5 h-3.5 stroke-[1.75] text-[var(--paper-ink)]" />,
  },
};

export const DeepNoteTafsirSection: React.FC<DeepNoteTafsirSectionProps> = ({
  study,
  onNavigateToAyah,
  compact = false,
}) => {
  const firstQuestionId = study.questions[0]?.id;
  const [openQuestionIds, setOpenQuestionIds] = useState<Set<string>>(() => {
    return firstQuestionId ? new Set([firstQuestionId]) : new Set();
  });

  useEffect(() => {
    setOpenQuestionIds(firstQuestionId ? new Set([firstQuestionId]) : new Set());
  }, [firstQuestionId]);

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={compact ? 'space-y-3.5' : 'space-y-4.5'}>
      {/* 1. To-the-Point One-Line Answer */}
      <div className="p-4 rounded-2xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] space-y-1.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#E4E4E7] dark:text-[#27272A]">
          <Zap className="w-3.5 h-3.5 stroke-[1.75] text-[#E8CA68] dark:text-[#9A740E]" />
          <span>To-the-Point Answer</span>
        </div>
        <p className="text-[13.5px] sm:text-[14.5px] font-book-serif font-normal text-[#FAFAFA] dark:text-[#111113] leading-[1.75]">
          <HighlightedText text={study.oneLineAnswer} onInverted />
        </p>
      </div>

      {/* 2. Collapsible Semantic Highlighter Color Key */}
      <HighlighterLegend compact collapsible />

      {/* 3. Key Bullet Takeaways */}
      {study.keyTakeaways.length > 0 && !compact && (
        <div className="pt-2.5 border-t border-[var(--paper-border)] space-y-2">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--paper-ink)]">
            <ListChecks className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Quick Revision Points</span>
          </div>
          <ul className="space-y-1.5">
            {study.keyTakeaways.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] font-book-serif font-normal text-[var(--paper-ink)] leading-[1.72]"
              >
                <span className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[var(--gold-fard)] shrink-0" />
                <span>
                  <HighlightedText text={point} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 4. Open Editorial Note Breakdown (No Box Borders) */}
      <div className="divide-y divide-[var(--paper-border)]">
        {study.notes.map((group) => {
          const style = NOTE_TONE_STYLE[group.tone] || NOTE_TONE_STYLE.core;
          return (
            <div
              key={group.id}
              className="py-3 space-y-2"
            >
              <div className={`flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] ${style.badge}`}>
                {style.icon}
                <span>{group.label}</span>
              </div>
              <ul className="space-y-1.5">
                {group.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] font-book-serif font-normal text-[var(--paper-ink)] leading-[1.75]"
                  >
                    <span className={`mt-[10px] w-1.5 h-1.5 rounded-full shrink-0 opacity-80 ${style.bullet}`} />
                    <span className="select-text">
                      <HighlightedText text={pt} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* 5. Concept Understanding Q&A with Spring Accordion */}
      {study.questions.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center gap-1.5 px-0.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--paper-muted)]">
            <HelpCircle className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Questions to Understand This Concept</span>
          </div>

          <div className="divide-y divide-[var(--paper-border)] border-t border-b border-[var(--paper-border)]">
            {study.questions.map((q) => {
              const isOpen = openQuestionIds.has(q.id);
              return (
                <div
                  key={q.id}
                  className="overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(q.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[46px] py-3 flex items-start justify-between gap-3 text-left transition-opacity hover:opacity-80"
                  >
                    <span className="text-[13px] sm:text-[13.5px] font-medium text-[var(--paper-ink)] leading-snug">
                      {q.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 stroke-[1.75] shrink-0 text-[var(--paper-muted)] mt-0.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div className="accordion-grid" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="pb-3.5 pt-0.5 space-y-2">
                        <div className="text-[13px] font-book-serif font-normal text-[var(--paper-ink)] leading-[1.7]">
                          <span className="text-[9.5px] font-sans font-medium uppercase tracking-[0.12em] text-[var(--paper-muted)] block mb-0.5">
                            Short Answer
                          </span>
                          <HighlightedText text={q.shortAnswer} />
                        </div>
                        <p className="text-[12px] sm:text-[12.5px] font-book-serif font-normal text-[var(--paper-muted)] leading-[1.72] select-text">
                          <strong className="font-sans font-medium text-[var(--paper-ink)]">Deeper Insight:</strong>{' '}
                          <HighlightedText text={q.deeperInsight} />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. Cross-Referenced Ayahs — Open Hanging-Quote Entries */}
      {study.crossReferences.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--paper-muted)]">
              <Link2 className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Same-Intention Ayahs · Qur’an Whole View</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {study.crossReferences.map((ref) => (
              <div
                key={`${ref.surahNumber}:${ref.ayahNumber}`}
                className="group pt-3 border-t border-[var(--paper-border)] flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[12px] font-medium text-[var(--paper-ink)] font-cinzel truncate">
                      {ref.surahName} · <span className="tabular-nums font-sans text-[11px]">{ref.surahNumber}:{ref.ayahNumber}</span>
                    </span>
                    <span className="text-[9.5px] font-medium uppercase tracking-[0.08em] text-[var(--gold-fard)] shrink-0">
                      {ref.theme}
                    </span>
                  </div>
                  <div className="relative pl-4">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 -top-1 text-xl leading-none font-display-serif text-[var(--gold-fard)]/75 select-none"
                    >
                      “
                    </span>
                    <p className="text-[12.5px] font-book-serif italic font-normal text-[var(--paper-ink)] leading-[1.68]">
                      <HighlightedText text={ref.shortQuote} />”
                    </p>
                  </div>
                  <p className="text-[11px] text-[var(--paper-muted)] leading-[1.6]">
                    <span className="font-medium text-[var(--paper-ink)]">Link:</span>{' '}
                    <HighlightedText text={ref.sharedIntention} />
                  </p>
                </div>

                {onNavigateToAyah && (
                  <button
                    type="button"
                    onClick={() => onNavigateToAyah(ref.surahNumber, ref.ayahNumber)}
                    className="self-start inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#18181B] text-[#FAFAFA] dark:bg-[#F4F4F5] dark:text-[#111113] text-[10.5px] font-medium hover:opacity-90 active:scale-95 transition-all"
                  >
                    <span>Open {ref.surahNumber}:{ref.ayahNumber}</span>
                    <ArrowUpRight className="w-3 h-3 stroke-[1.75]" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
