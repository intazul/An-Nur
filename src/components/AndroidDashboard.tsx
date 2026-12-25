import React, { useMemo } from 'react';
import {
  Compass,
  Settings,
  Calendar,
  Check,
  BookOpen,
  Headphones,
  Sparkles,
  Star,
  Clock,
  ChevronRight,
  ScrollText,
  CircleDot,
  BookMarked,
  Layers,
  Moon,
  Lock,
  Bell,
  Heart,
  Repeat,
} from 'lucide-react';
import { FluidCircle } from './FluidCircle';
import { DailyPrayers, ImanDayRecord, LastReadPosition, UserProfileData } from '../types/quran';
import { isPrayerTickLocked, PRAYER_SCHOOL_META, PrayerStatus } from '../utils/prayerTimes';
import { calculateImanBreakdown } from '../utils/imanScore';
import { getRamadanStatus } from '../utils/hijriCalendar';
import { loadRamadanLedger, summarizeRamadanLedger } from '../utils/ramadanLedger';
import { ALL_SURAHS } from '../data/surahList';
import { buildSurahBlocks, loadHifzStore } from '../utils/hifzSessionStore';

interface AndroidDashboardProps {
  imanRecord: ImanDayRecord;
  profile: UserProfileData;
  prayerStatus: PrayerStatus;
  streak: number;
  lastRead: LastReadPosition;
  onStartReading: () => void;
  onStartRecitation: () => void;
  onStartHadithReading: () => void;
  onStartHadithJourney: () => void;
  onOpenSettings: () => void;
  onTogglePrayer: (prayerKey: keyof DailyPrayers) => void;
  onOpenImanTracker: () => void;
  onSelectFavoriteSurah?: (surahNumber: number) => void;
  onOpenFavoritesModal?: () => void;
  onOpenFavoritesTab?: () => void;
  onOpenQibla: () => void;
  onOpenPrayerTimes?: () => void;
  onOpenSmartTasbih?: () => void;
  onOpenDailyInspiration?: () => void;
  onOpenKhatmahPlanner?: () => void;
  onOpenProphetsTimeline?: () => void;
  onOpenSacredHub?: () => void;
  onOpenIslamChronicle?: () => void;
  onOpenIslamicCalendar: () => void;
  onOpenRamadanSanctuary?: () => void;
  onOpenSunnahDay?: () => void;
  onOpenRevelationTimeline?: () => void;
  onOpenNotifications?: () => void;
  onOpenPropheticFavorites?: () => void;
  onOpenSalahEncyclopedia?: () => void;
  onOpenMemorization?: () => void;
}

export const AndroidDashboard: React.FC<AndroidDashboardProps> = ({
  imanRecord,
  profile,
  prayerStatus,
  lastRead,
  onStartReading,
  onStartRecitation,
  onStartHadithJourney,
  onOpenSettings,
  onTogglePrayer,
  onOpenImanTracker,
  onOpenFavoritesModal,
  onOpenFavoritesTab,
  onOpenQibla,
  onOpenPrayerTimes,
  onOpenSmartTasbih,
  onOpenDailyInspiration,
  onOpenKhatmahPlanner,
  onOpenProphetsTimeline,
  onOpenSacredHub,
  onOpenIslamChronicle,
  onOpenIslamicCalendar,
  onOpenRamadanSanctuary,
  onOpenSunnahDay,
  onOpenRevelationTimeline,
  onOpenNotifications,
  onOpenPropheticFavorites,
  onOpenSalahEncyclopedia,
  onOpenMemorization,
}) => {
  const imanBreakdown = calculateImanBreakdown(imanRecord, profile);
  const completedCount = imanBreakdown.completedFard;
  const totalImanPercent = imanBreakdown.totalPercent;
  const favCount = (profile.favoriteSurahs || []).length;
  const activeSchoolLabel =
    PRAYER_SCHOOL_META[prayerStatus.school || 'Hanafi']?.shortName || prayerStatus.asrMethod;

  const ramadanStatus = useMemo(
    () => getRamadanStatus(profile, new Date()),
    [profile]
  );
  const ramadanSummary = useMemo(() => {
    if (!ramadanStatus.isRamadanActive) return null;
    const ledger = loadRamadanLedger(ramadanStatus.ramadanYear, ramadanStatus.isPreviewMode);
    return summarizeRamadanLedger(ledger);
  }, [ramadanStatus]);

  const hifzSummary = useMemo(() => {
    const store = loadHifzStore();
    const sNum = store.settings.activeSurahNumber || lastRead.surahNumber || 1;
    const meta = ALL_SURAHS.find((s) => s.number === sNum) || ALL_SURAHS[0];
    const sess = store.sessions[sNum];
    const blockSize = sess?.blockSize || store.settings.blockSize || 5;
    const blocks = buildSurahBlocks(meta.numberOfAyahs, blockSize);
    const activeBlock = blocks[Math.min(sess?.currentBlockIndex || 0, blocks.length - 1)] || blocks[0];
    const masteredCount = sess?.masteredBlocks?.length || 0;
    return {
      surahName: meta.nameEnglish,
      fromAyah: activeBlock.fromAyah,
      toAyah: activeBlock.toAyah,
      masteredCount,
      totalBlocks: blocks.length,
    };
  }, [lastRead.surahNumber]);

  return (
    <div className="relative flex-1 min-h-0 block w-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-4 sm:px-5 md:px-8 pt-1 pb-12 select-none paper-canvas overflow-y-auto overflow-x-clip scroll-smooth-touch space-y-6 animate-view-enter">
      {/* 1. Serene Gallery Header (Calm utility bar so An-Nur & Clock lead) */}
      <header className="flex items-center justify-between gap-4 py-2.5 border-b border-[var(--paper-border)] shrink-0">
        <div className="flex items-center min-w-0">
          <h1 className="whitespace-nowrap">
            <span className="font-brand-calligraphy text-[28px] leading-none text-[var(--paper-ink)] tracking-tight">
              An-Nur
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            onClick={onOpenIslamicCalendar}
            className="min-h-[40px] px-2.5 rounded-xl text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.045] dark:hover:bg-white/[0.07] transition-colors flex items-center gap-1.5 text-[11px] font-medium tabular-nums active:scale-95"
            title="Open Islamic Hijri Calendar & Events"
          >
            {ramadanStatus.isRamadanActive ? (
              <Moon className="w-3.5 h-3.5 stroke-[1.75]" />
            ) : (
              <Calendar className="w-3.5 h-3.5 stroke-[1.75]" />
            )}
            <span className="whitespace-nowrap">
              {ramadanStatus.isRamadanActive
                ? `Ram ${ramadanStatus.ramadanDay}`
                : ramadanStatus.todayHijri.shortLabel}
            </span>
          </button>

          {onOpenNotifications && (
            <button
              onClick={onOpenNotifications}
              className="min-h-[40px] min-w-[40px] rounded-xl text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.045] dark:hover:bg-white/[0.07] transition-colors flex items-center justify-center active:scale-95"
              title="Namaz, Hadith, Ayah & Event Push Notifications"
              aria-label="Push Notifications"
            >
              <Bell className="w-[17px] h-[17px] stroke-[1.75]" />
            </button>
          )}

          <button
            onClick={onOpenQibla}
            className="min-h-[40px] min-w-[40px] rounded-xl text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.045] dark:hover:bg-white/[0.07] transition-colors flex items-center justify-center active:scale-95"
            title="Qibla Compass"
            aria-label="Qibla Compass"
          >
            <Compass className="w-[17px] h-[17px] stroke-[1.75]" />
          </button>

          <button
            onClick={onOpenSettings}
            className="min-h-[40px] min-w-[40px] rounded-xl text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.045] dark:hover:bg-white/[0.07] transition-colors flex items-center justify-center active:scale-95"
            title="Settings & Preferences"
            aria-label="Settings"
          >
            <Settings className="w-[17px] h-[17px] stroke-[1.75]" />
          </button>
        </div>
      </header>

      {/* 2. Iman Level & Namaz Horological Centerpiece with Subtle Tonal Halo */}
      <section className="relative w-full shrink-0 flex flex-col items-center justify-center pt-2 pb-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[320px] max-w-full h-[320px] rounded-full opacity-70 dark:opacity-55"
          style={{
            background:
              'radial-gradient(circle, var(--gold-fard-soft) 0%, rgba(120,120,128,0.06) 42%, transparent 72%)',
          }}
        />
        <div className="relative z-10 w-full flex justify-center shrink-0">
          <FluidCircle
            percent={totalImanPercent}
            size={344}
            completedPrayers={completedCount}
            totalPrayers={5}
            versesRead={imanBreakdown.versesRead}
            dhikrCount={imanBreakdown.dhikrCount}
            hadithsStudied={imanBreakdown.hadithsStudied}
            prayerStatus={prayerStatus}
            completedPrayerMap={imanRecord.prayers}
            isRamadanActive={ramadanStatus.isRamadanActive}
            ramadanDay={ramadanStatus.ramadanDay}
            isRamadanPreview={ramadanStatus.isPreviewMode && !ramadanStatus.isActualRamadan}
            onTap={onOpenImanTracker}
            onOpenPrayerTimes={onOpenPrayerTimes}
            onOpenRamadanSanctuary={onOpenRamadanSanctuary}
          />
        </div>
      </section>

      {/* 2B. Ramadan Exclusive Banner (Visible ONLY in Ramadan or Preview Mode) */}
      {ramadanStatus.isRamadanActive && onOpenRamadanSanctuary && (
        <section>
          <button
            onClick={onOpenRamadanSanctuary}
            className="card-elevated group w-full p-4 rounded-2xl border border-[#C59B27]/35 bg-[#151518] text-white dark:bg-[#F5F2EA] dark:text-[#181611] shadow-[0_6px_22px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 flex items-center justify-between gap-3 text-left islamic-lattice-subtle"
            title="Open Ramadan-only Fast, Juz, Ashra & Odd-Night Sanctuary"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/12 dark:bg-black/10 flex items-center justify-center shrink-0">
                <Moon className="w-5 h-5 stroke-[1.75] text-[#E5C158] dark:text-[#8A6A07]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium opacity-75">
                  Ramadan Day {ramadanStatus.ramadanDay} · Ashra {ramadanStatus.ashra}
                  {ramadanStatus.isOddNightLastTen && ' · Odd Night'}
                  {ramadanStatus.isPreviewMode && !ramadanStatus.isActualRamadan && ' · Preview'}
                </div>
                <h2 className="text-[15px] font-semibold font-cinzel leading-snug truncate">
                  Ramadan Sanctuary &amp; Fasts
                </h2>
                {ramadanSummary && (
                  <p className="text-[11.5px] opacity-80 truncate tabular-nums">
                    {ramadanSummary.fastsKept}/30 Fasts · {ramadanSummary.juzCompleted}/30 Ajza ·{' '}
                    {ramadanSummary.taraweehNights} Taraweeh
                  </p>
                )}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 stroke-[1.75] shrink-0 opacity-70 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </section>
      )}

      {/* 3. #1 Priority Hero: The Holy Qur'an (Unmistakable Primary Anchor) */}
      <section>
        <button
          onClick={onStartReading}
          className="card-elevated group relative overflow-hidden w-full h-[88.359375px] p-5 rounded-3xl bg-[#141416] text-white dark:bg-[#F7F4EE] dark:text-[#171512] shadow-[0_12px_32px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 flex items-center justify-between gap-4 text-left"
          title="Resume Qur'an reading from your last ayah"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.05] islamic-lattice-subtle"
          />
          <div className="relative flex items-center gap-4 min-w-0">
            <div className="w-13 h-13 rounded-2xl bg-white/10 dark:bg-black/8 border border-white/12 dark:border-black/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <BookOpen className="w-6 h-6 stroke-[1.75] text-[#E8C96D] dark:text-[#8E6D0E]" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <span className="text-[9px] font-medium text-[#E8C96D] dark:text-[#8A690A] block">
                Primary Reading · Resume
              </span>
              <h2 className="text-[15px] font-semibold font-cinzel tracking-tight leading-snug">
                The Holy Qur’an
              </h2>
              <p className="text-[12.5px] font-book-serif opacity-80 truncate tabular-nums">
                {lastRead.surahName || 'Al-Fatihah'} · Ayah {lastRead.ayahNumber || 1}
              </p>
            </div>
          </div>

          <div className="relative w-9 h-9 rounded-full border border-white/20 dark:border-black/15 flex items-center justify-center shrink-0 group-hover:bg-white/12 dark:group-hover:bg-black/10 group-hover:translate-x-0.5 transition-all duration-200">
            <ChevronRight className="w-4 h-4 stroke-[1.75]" />
          </div>
        </button>

        {onOpenMemorization && (
          <button
            type="button"
            onClick={onOpenMemorization}
            className="mt-2.5 card-elevated group w-full px-4 py-3.5 rounded-2xl paper-surface border border-[var(--paper-border)] hover:border-[#C59B27]/55 hover:-translate-y-0.5 flex items-center justify-between gap-3 text-left transition-all"
            title="Memorize Qur'an Surah by Surah with repeated verse recitation & previous-block recall tests"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[var(--gold-fard-soft)] text-[#8C6C10] dark:text-[#E5C158] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Repeat className="w-[18px] h-[18px] stroke-[1.85]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[14.5px] font-semibold font-cinzel tracking-tight leading-snug text-[var(--paper-ink)]">
                  Memorize Qur’an (Hifz)
                </h2>
                <p className="text-[11.5px] text-[var(--paper-muted)] truncate tabular-nums">
                  {hifzSummary.surahName} · Verses {hifzSummary.fromAyah}–{hifzSummary.toAyah} · {hifzSummary.masteredCount}/{hifzSummary.totalBlocks} blocks
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] group-hover:text-[var(--paper-ink)] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>
        )}
      </section>

      {/* 3B. Calm Architectural Daily Salah Track */}
      <section className="py-4 border-y border-[var(--paper-border)] space-y-3.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[var(--paper-ink)] tabular-nums tracking-tight shrink-0">
            Daily Salah · {completedCount}/5
          </span>
          {onOpenPrayerTimes && (
            <button
              onClick={onOpenPrayerTimes}
              className="flex items-center gap-1 py-1 px-2 rounded-lg text-[var(--paper-muted)] hover:text-[var(--paper-ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[11px] font-medium truncate max-w-[65%] transition-colors active:scale-95"
              title="Switch school of thought (Hanafi, Shafi'i, Maliki, Hanbali, Ja'fari) or city prayer times"
            >
              <Clock className="w-3 h-3 stroke-[1.75] shrink-0" />
              <span className="truncate tabular-nums">
                {prayerStatus.locationName.split(',')[0]} · {activeSchoolLabel} ·{' '}
                {prayerStatus.nextPrayer?.name} in {prayerStatus.timeUntilNext}
              </span>
              <ChevronRight className="w-3 h-3 stroke-[1.75] shrink-0" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-5 gap-2">
          {prayerStatus.prayers
            .filter((p) => !p.isVoluntary)
            .map((prayer) => {
              const prayerKey = prayer.id as keyof DailyPrayers;
              const done = Boolean(imanRecord.prayers[prayerKey]);
              const locked = isPrayerTickLocked(prayer.id, prayerStatus, done);
              return (
                <button
                  key={prayer.id}
                  disabled={locked}
                  onClick={() => {
                    if (!locked) onTogglePrayer(prayerKey);
                  }}
                  className={`flex flex-col items-center justify-between min-h-[72px] py-2.5 px-1 rounded-2xl border text-center transition-all duration-200 ${
                    done
                      ? 'bg-[#141416] text-white border-[#141416] dark:bg-[#F5F2EA] dark:text-[#171512] dark:border-[#F5F2EA] shadow-sm active:scale-[0.97]'
                      : locked
                      ? prayer.isNext
                        ? 'bg-[var(--paper-surface)] border-[#C59B27]/55 text-[var(--paper-muted)] cursor-default'
                        : 'bg-transparent border-[var(--paper-border)] text-[var(--paper-muted)] opacity-60 cursor-default'
                      : prayer.isNext
                      ? 'bg-[var(--paper-surface)] border-[#C59B27] text-[var(--paper-ink)] shadow-[0_3px_12px_rgba(197,155,39,0.14)] hover:-translate-y-0.5 active:scale-[0.97]'
                      : 'bg-[var(--paper-surface)] border-[var(--paper-border)] text-[var(--paper-ink)] hover:border-black/25 dark:hover:border-white/25 hover:-translate-y-0.5 active:scale-[0.97]'
                  }`}
                  title={locked ? prayer.name : `Toggle ${prayer.name} prayer`}
                >
                  <span className="text-[11px] font-medium tracking-tight leading-none">
                    {prayer.name}
                  </span>

                  <div
                    className={`w-4 h-4 rounded-full flex items-center justify-center border transition-transform duration-200 ${
                      done
                        ? 'border-white/40 dark:border-black/30 bg-white/15 dark:bg-black/10'
                        : locked
                        ? 'border-current/25'
                        : prayer.isNext
                        ? 'border-[#C59B27] bg-[#C59B27]/12'
                        : 'border-[var(--paper-border)]'
                    }`}
                  >
                    {done ? (
                      <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                    ) : locked ? (
                      <Lock className="w-2.5 h-2.5 stroke-[1.75] opacity-60" />
                    ) : (
                      prayer.isNext && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
                      )
                    )}
                  </div>

                  <span
                    className={`text-[10px] tabular-nums font-medium leading-none ${
                      done ? 'opacity-85' : 'text-[var(--paper-muted)]'
                    }`}
                  >
                    {prayer.timeString.split(' ')[0]}
                  </span>
                </button>
              );
            })}
        </div>
      </section>

      {/* 3C. Perfect Namaz & Wudu Card (Muted Antique Gold Reserved for Compulsory) */}
      {onOpenSalahEncyclopedia && (
        <section>
          <button
            type="button"
            onClick={onOpenSalahEncyclopedia}
            className="card-elevated group w-full p-4 rounded-2xl border border-[#C59B27]/45 bg-[#FCF8EC] dark:bg-[#19150B] text-[var(--paper-ink)] shadow-[0_2px_14px_rgba(197,155,39,0.08)] hover:-translate-y-0.5 flex items-center justify-between gap-3.5 text-left"
            title="Vertical Sahih Hadith Posture Line, Compulsory Gold Wudu & Namaz, and All Prophetic Duas"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#C59B27] text-white dark:text-[#15120A] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Sparkles className="w-5 h-5 stroke-[1.75]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[15.5px] font-semibold font-cinzel tracking-tight leading-snug">
                  Perfect Namaz &amp; Wudu
                </h2>
                <p className="text-xs text-[var(--paper-muted)] truncate">
                  Sahih Posture Line · All Hadith Duas · References
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 stroke-[1.75] text-[#8C6C10] dark:text-[#E5C158] shrink-0 group-hover:translate-x-0.5 transition-transform duration-200" />
          </button>
        </section>
      )}

      {/* 4. Learning Pillars (Expands cleanly to 2-column grid on tablets/desktops) */}
      <section className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {onOpenIslamChronicle && (
            <button
              onClick={onOpenIslamChronicle}
              className="card-elevated group w-full p-4 rounded-2xl paper-surface border hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:shadow-none flex items-center justify-between gap-3 text-left"
              title="24 Chronological Chapters with Qur'an & Sahih Hadith References (100% Offline)"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-black/[0.05] dark:bg-white/[0.07] text-[var(--paper-ink)] flex items-center justify-center font-semibold text-sm tabular-nums shrink-0 group-hover:scale-105 transition-transform duration-200">
                  24
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-[var(--paper-muted)] block">
                    Islam Learning
                  </span>
                  <h2 className="text-[15px] font-semibold font-cinzel tracking-tight leading-snug">
                    Let’s Learn Islam
                  </h2>
                  <p className="text-xs text-[var(--paper-muted)] truncate">
                    Chapters · Qur’an &amp; Sahih Hadith Facts
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] shrink-0 group-hover:translate-x-0.5 group-hover:text-[var(--paper-ink)] transition-all duration-200" />
            </button>
          )}

          <button
            onClick={onStartHadithJourney}
            className="card-elevated group w-full p-4 rounded-2xl paper-surface border hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:shadow-none flex items-center justify-between gap-3 text-left"
            title="Learn Sahih Hadiths by Topic & Lessons"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-black/[0.05] dark:bg-white/[0.07] text-[var(--paper-ink)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <BookMarked className="w-5 h-5 stroke-[1.75]" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-medium text-[var(--paper-muted)] block">
                  Hadith’s Learning
                </span>
                <h2 className="text-[15px] font-semibold font-cinzel tracking-tight leading-snug">
                  Sahih Hadith Journey
                </h2>
                <p className="text-xs text-[var(--paper-muted)] truncate">
                  8 Authentic Topics · Step-by-Step Lessons
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] shrink-0 group-hover:translate-x-0.5 group-hover:text-[var(--paper-ink)] transition-all duration-200" />
          </button>
        </div>

        {/* Secondary Study Tiles */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            onClick={onStartRecitation}
            className="card-elevated group min-h-[82px] p-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.025)] dark:shadow-none text-left flex flex-col justify-between"
            title="Immersive Quran audio recitation"
          >
            <Headphones className="w-4 h-4 stroke-[1.75] text-[var(--paper-ink)] opacity-80 group-hover:opacity-100 transition-opacity" />
            <div>
              <span className="text-xs font-semibold text-[var(--paper-ink)] block leading-tight">
                Recitation
              </span>
              <span className="text-[10.5px] text-[var(--paper-muted)] block mt-0.5 truncate">
                Arabic &amp; Urdu
              </span>
            </div>
          </button>

          <button
            onClick={() => {
              if (onOpenFavoritesTab) onOpenFavoritesTab();
              else if (onOpenFavoritesModal) onOpenFavoritesModal();
            }}
            className="card-elevated group min-h-[82px] p-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.025)] dark:shadow-none text-left flex flex-col justify-between"
            title="Saved & Prophetic Recommended Surahs"
          >
            <Star className="w-4 h-4 stroke-[1.75] text-[var(--paper-ink)] opacity-80 group-hover:opacity-100 transition-opacity" />
            <div>
              <span className="text-xs font-semibold text-[var(--paper-ink)] block leading-tight">
                Favorites
              </span>
              <span className="text-[10.5px] text-[var(--paper-muted)] block mt-0.5 truncate tabular-nums">
                {favCount} Saved
              </span>
            </div>
          </button>

          {onOpenProphetsTimeline && (
            <button
              onClick={onOpenProphetsTimeline}
              className="card-elevated group min-h-[82px] p-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.025)] dark:shadow-none text-left flex flex-col justify-between"
              title="28 Prophets & Sirah Chronicles"
            >
              <ScrollText className="w-4 h-4 stroke-[1.75] text-[var(--paper-ink)] opacity-80 group-hover:opacity-100 transition-opacity" />
              <div>
                <span className="text-xs font-semibold text-[var(--paper-ink)] block leading-tight">
                  28 Prophets
                </span>
                <span className="text-[10.5px] text-[var(--paper-muted)] block mt-0.5 truncate">
                  Sirah Stories
                </span>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* 5. Daily Practice & Reference Hub */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-medium text-[var(--paper-muted)]">
            Daily Practice
          </span>
          {onOpenSacredHub && (
            <button
              onClick={onOpenSacredHub}
              className="text-xs font-medium text-[var(--paper-ink)] hover:opacity-70 flex items-center gap-0.5 transition-opacity"
              title="Open Adhkar, 99 Names, 40 Rabbana, Tajweed, Hifz & Hijri Calendar"
            >
              <span>All Guides</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[1.75]" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {onOpenSmartTasbih && (
            <button
              onClick={onOpenSmartTasbih}
              className="card-elevated group min-h-[78px] p-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 text-left flex flex-col justify-between"
              title="Digital Tasbih & Dhikr Counter"
            >
              <CircleDot className="w-4 h-4 stroke-[1.75] opacity-80 group-hover:opacity-100" />
              <div>
                <span className="text-xs font-semibold block leading-tight">Tasbih</span>
                <span className="text-[10.5px] text-[var(--paper-muted)] block mt-0.5">Dhikr</span>
              </div>
            </button>
          )}

          {onOpenKhatmahPlanner && (
            <button
              onClick={onOpenKhatmahPlanner}
              className="card-elevated group min-h-[78px] p-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 text-left flex flex-col justify-between"
              title="Personalized Quran Completion Plan"
            >
              <BookOpen className="w-4 h-4 stroke-[1.75] opacity-80 group-hover:opacity-100" />
              <div>
                <span className="text-xs font-semibold block leading-tight">Khatmah</span>
                <span className="text-[10.5px] text-[var(--paper-muted)] block mt-0.5">Habit Plan</span>
              </div>
            </button>
          )}

          {onOpenDailyInspiration && (
            <button
              onClick={onOpenDailyInspiration}
              className="card-elevated group min-h-[78px] p-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 text-left flex flex-col justify-between"
              title="Daily Ayah & Hadith Reflection"
            >
              <Sparkles className="w-4 h-4 stroke-[1.75] opacity-80 group-hover:opacity-100" />
              <div>
                <span className="text-xs font-semibold block leading-tight">Inspire</span>
                <span className="text-[10.5px] text-[var(--paper-muted)] block mt-0.5">Verses</span>
              </div>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {onOpenSunnahDay && (
            <button
              onClick={onOpenSunnahDay}
              className="card-elevated group w-full px-4 py-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 flex items-center justify-between gap-3 text-left"
              title="Follow the 24-Hour Prophetic Sunnah Day with Duas, Favorite Surahs & Sahih Hadiths"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-black/[0.05] dark:bg-white/[0.07] flex items-center justify-center shrink-0 relative">
                  <span
                    aria-hidden="true"
                    className="w-[2px] h-5 rounded-full bg-gradient-to-b from-[#9A7214] via-[#E5C158] to-[#9A7214]"
                  />
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#C59B27] absolute"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold leading-tight truncate">
                    The Prophetic Day
                  </div>
                  <div className="text-[11px] text-[var(--paper-muted)] truncate mt-0.5">
                    Golden Sunnah · Duas · Hadiths
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}

          {onOpenRevelationTimeline && (
            <button
              onClick={onOpenRevelationTimeline}
              className="card-elevated group w-full px-4 py-3.5 rounded-2xl border border-[#C59B27]/35 bg-[#FCF9F0] dark:bg-[#17130A] hover:-translate-y-0.5 flex items-center justify-between gap-3 text-left"
              title="Walk the Chronological Golden Thread of How Every Qur'anic Verse Came Down"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#C59B27]/15 text-[#8C6C10] dark:text-[#E5C158] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold leading-tight truncate">
                    Chronological Revelation
                  </div>
                  <div className="text-[11px] text-[var(--paper-muted)] truncate mt-0.5">
                    Golden Thread · First Verse (96:1) to Last
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 stroke-[1.75] text-[#8C6C10] dark:text-[#E5C158] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}

          {onOpenPropheticFavorites && (
            <button
              onClick={onOpenPropheticFavorites}
              className="card-elevated group w-full px-4 py-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 flex items-center justify-between gap-3 text-left"
              title="Every Beloved Food, Scent, Possessions & Tiny Habit of Prophet Muhammad ﷺ and 15 Noble Prophets"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-black/[0.05] dark:bg-white/[0.07] flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 stroke-[1.75] text-[#C59B27]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold leading-tight truncate">
                    Prophets’ Favorite Things
                  </div>
                  <div className="text-[11px] text-[var(--paper-muted)] truncate mt-0.5">
                    Foods · Scents · Tiny Habits · 15 Prophets
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}

          {onOpenSacredHub && (
            <button
              onClick={onOpenSacredHub}
              className="card-elevated group w-full px-4 py-3.5 rounded-2xl paper-surface border hover:-translate-y-0.5 flex items-center justify-between gap-3 text-left"
              title="Open Companions & Study Hub"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-black/[0.05] dark:bg-white/[0.07] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold leading-tight truncate">
                    Companions &amp; Guides Hub
                  </div>
                  <div className="text-[11px] text-[var(--paper-muted)] truncate mt-0.5">
                    13 Studios · Adhkar · Atlas · Zakah · Makharij
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 stroke-[1.75] text-[var(--paper-muted)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
