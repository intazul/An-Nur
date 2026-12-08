import React, { useMemo, useState } from 'react';
import {
  X,
  Bell,
  Clock,
  BookOpen,
  ScrollText,
  CalendarHeart,
  Volume2,
  VolumeX,
  Check,
  Sparkles,
} from 'lucide-react';
import { ReminderPreferences, UserProfileData } from '../types/quran';
import { PRAYER_SCHOOL_META, PrayerStatus } from '../utils/prayerTimes';
import {
  getNotificationPermissionState,
  getUpcomingSpecialReminders,
  pickDailyAyahNotification,
  pickDailyHadithNotification,
  requestNotificationPermission,
  sendPushReminder,
} from '../utils/notifications';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfileData;
  prayerStatus: PrayerStatus;
  onUpdateProfile: (updates: Partial<UserProfileData>) => void;
  onOpenPrayerSettings?: () => void;
}

const DEFAULT_REMINDER_PREFS: ReminderPreferences = {
  namazAlerts: true,
  namazLeadMinutes: 5,
  selectedPrayers: {
    fajr: true,
    dhuhr: true,
    asr: true,
    maghrib: true,
    isha: true,
    tahajjud: false,
  },
  dailyHadithAlert: true,
  dailyHadithTime: '08:30',
  dailyAyahAlert: true,
  dailyAyahTime: '20:00',
  specialEventReminders: true,
  specialEventTime: '07:00',
  soundChime: true,
};

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({
  isOpen,
  onClose,
  profile,
  prayerStatus,
  onUpdateProfile,
  onOpenPrayerSettings,
}) => {
  const [permission, setPermission] = useState<NotificationPermission>(() =>
    getNotificationPermissionState()
  );
  const [lastTested, setLastTested] = useState<string | null>(null);

  const prefs: ReminderPreferences = useMemo(
    () => ({
      ...DEFAULT_REMINDER_PREFS,
      ...(profile.reminderPreferences || {}),
      selectedPrayers: {
        ...DEFAULT_REMINDER_PREFS.selectedPrayers,
        ...(profile.reminderPreferences?.selectedPrayers || {}),
      },
    }),
    [profile.reminderPreferences]
  );

  const todaysHadith = useMemo(() => pickDailyHadithNotification(), []);
  const todaysAyah = useMemo(() => pickDailyAyahNotification(), []);
  const upcomingEvents = useMemo(() => getUpcomingSpecialReminders(new Date(), 14), []);

  if (!isOpen) return null;

  const schoolMeta = PRAYER_SCHOOL_META[prayerStatus.school || 'Hanafi'] || PRAYER_SCHOOL_META.Hanafi;

  const updatePrefs = (patch: Partial<ReminderPreferences>) => {
    onUpdateProfile({
      notificationsEnabled: true,
      reminderPreferences: {
        ...prefs,
        ...patch,
      },
    });
  };

  const handleEnablePush = async () => {
    const res = await requestNotificationPermission();
    setPermission(res);
    onUpdateProfile({ notificationsEnabled: true });
    if (res === 'granted') {
      sendPushReminder(
        'Notifications Enabled',
        `You will now receive Namaz (${schoolMeta.shortName}), Hadith, Qur'an Ayah, and Special Event reminders.`,
        { category: 'namaz', playSound: prefs.soundChime }
      );
    }
  };

  const handleToggleMaster = async () => {
    const next = !profile.notificationsEnabled;
    if (next && permission !== 'granted') {
      const res = await requestNotificationPermission();
      setPermission(res);
    }
    onUpdateProfile({ notificationsEnabled: next });
  };

  const handleTest = (kind: 'namaz' | 'hadith' | 'ayah' | 'event') => {
    if (kind === 'namaz') {
      const nextP = prayerStatus.nextPrayer || prayerStatus.prayers[0];
      sendPushReminder(
        `${nextP.name} (${nextP.arabicName}) · ${
          prefs.namazLeadMinutes === 0 ? 'Time Now' : `In ${prefs.namazLeadMinutes} min`
        }`,
        `${nextP.name} at ${nextP.timeString} in ${prayerStatus.locationName.split(',')[0]} (${schoolMeta.shortName} school).`,
        {
          category: 'namaz',
          subtitle: `${schoolMeta.shortName} · ${prayerStatus.locationName.split(',')[0]}`,
          reference: `${nextP.name} ${nextP.timeString}`,
          playSound: prefs.soundChime,
        }
      );
    } else if (kind === 'hadith') {
      sendPushReminder(todaysHadith.title, todaysHadith.body, {
        category: 'hadith',
        subtitle: todaysHadith.subtitle,
        arabicSnippet: todaysHadith.arabicSnippet,
        reference: todaysHadith.reference,
        playSound: prefs.soundChime,
      });
    } else if (kind === 'ayah') {
      sendPushReminder(todaysAyah.title, todaysAyah.englishText, {
        category: 'ayah',
        subtitle: todaysAyah.subtitle,
        arabicSnippet: todaysAyah.arabicSnippet,
        reference: todaysAyah.reference,
        surahNumber: todaysAyah.surahNumber,
        ayahNumber: todaysAyah.ayahNumber,
        playSound: prefs.soundChime,
      });
    } else {
      const firstEv = upcomingEvents[0];
      sendPushReminder(
        `Sacred Event · ${firstEv ? firstEv.title : "Jumu'ah & Sunnah Reminder"}`,
        firstEv
          ? `${firstEv.whenLabel} (${firstEv.hijriLabel}): ${firstEv.summary}`
          : 'Remember to send abundant Salawat upon the Prophet ﷺ and recite Surah Al-Kahf.',
        {
          category: 'event',
          subtitle: firstEv ? `${firstEv.whenLabel} · ${firstEv.hijriLabel}` : 'Sacred Calendar',
          reference: firstEv?.hijriLabel,
          surahNumber: firstEv?.surahNumber ?? 18,
          ayahNumber: firstEv?.ayahNumber ?? 1,
          hijriYear: firstEv?.hijriYear,
          hijriMonth: firstEv?.hijriMonth,
          hijriDay: firstEv?.hijriDay,
          playSound: prefs.soundChime,
        }
      );
    }
    setLastTested(kind);
    setTimeout(() => setLastTested(null), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in select-none"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-black dark:text-white font-cinzel leading-tight">
                Push Notifications &amp; Alerts
              </h2>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                Namaz ({schoolMeta.shortName}) · Hadiths · Ayahs · Sacred Events
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] p-2 bg-black text-white dark:bg-white dark:text-black rounded-xl flex items-center justify-center active:scale-95 transition-transform shrink-0"
            aria-label="Close Notifications"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Master Push & Permission Control */}
          <div className="p-3.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.14em] font-bold opacity-75 block">
                  Alert Delivery
                </span>
                <h3 className="text-sm font-bold leading-snug">
                  {profile.notificationsEnabled ? 'Reminders Active' : 'Reminders Paused'}
                </h3>
                <p className="text-[11px] opacity-80 mt-0.5">
                  {permission === 'granted'
                    ? 'System push alerts + in-app spiritual banners are enabled.'
                    : permission === 'denied'
                    ? 'Browser alerts blocked — in-app banners & chime will still work.'
                    : 'Allow browser push so Namaz & Hadith alerts reach you on time.'}
                </p>
              </div>
              <button
                onClick={handleToggleMaster}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                  profile.notificationsEnabled
                    ? 'bg-[#D4AF37] text-black'
                    : 'bg-white/20 text-white dark:bg-black/20 dark:text-black'
                }`}
              >
                {profile.notificationsEnabled ? 'Active' : 'Turn On'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/15 dark:border-black/15">
              {permission !== 'granted' ? (
                <button
                  onClick={handleEnablePush}
                  className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white text-black dark:bg-black dark:text-white text-xs font-bold whitespace-nowrap active:scale-95"
                >
                  Allow Device Push
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E5C158] dark:text-[#9A7214]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Push Permission Granted</span>
                </span>
              )}

              <button
                onClick={() => updatePrefs({ soundChime: !prefs.soundChime })}
                className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white/10 dark:bg-black/10 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap active:scale-95"
              >
                {prefs.soundChime ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Chime On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 opacity-70" />
                    <span>Silent</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 1. Namaz Timing Alerts */}
          <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Clock className="w-4 h-4 text-[#9A7214] dark:text-[#E5C158] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-black dark:text-white block">
                    Namaz Timing Push Alerts
                  </span>
                  <span className="text-[10.5px] text-neutral-500 dark:text-neutral-400 truncate block">
                    Synced to {schoolMeta.shortName} · {prayerStatus.locationName.split(',')[0]}
                  </span>
                </div>
              </div>
              <button
                onClick={() => updatePrefs({ namazAlerts: !prefs.namazAlerts })}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border whitespace-nowrap ${
                  prefs.namazAlerts
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-white text-neutral-600 border-neutral-300 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-700'
                }`}
              >
                {prefs.namazAlerts ? 'On' : 'Off'}
              </button>
            </div>

            {onOpenPrayerSettings && (
              <button
                onClick={() => {
                  onClose();
                  onOpenPrayerSettings();
                }}
                className="text-[11px] font-bold text-[#9A7214] dark:text-[#E5C158] hover:underline"
              >
                Switch School of Thought ({schoolMeta.shortName} / Shafi'i / Maliki / Hanbali / Ja'fari) →
              </button>
            )}

            {/* Lead Time Selector */}
            <div className="space-y-1.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-neutral-500 block">
                Notify Before Adhan
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {([0, 5, 10, 15] as const).map((mins) => (
                  <button
                    key={mins}
                    onClick={() => updatePrefs({ namazLeadMinutes: mins })}
                    className={`min-h-[36px] px-2 rounded-xl border text-[11px] font-bold whitespace-nowrap transition-all ${
                      prefs.namazLeadMinutes === mins
                        ? 'bg-black text-white border-[#D4AF37] dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {mins === 0 ? 'At Adhan' : `${mins}m early`}
                  </button>
                ))}
              </div>
            </div>

            {/* Individual Prayer Toggles */}
            <div className="grid grid-cols-2 gap-2">
              {(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'tahajjud'] as const).map((id) => {
                const pItem = prayerStatus.prayers.find((p) => p.id === id);
                const enabled = Boolean(prefs.selectedPrayers[id]);
                return (
                  <button
                    key={id}
                    onClick={() =>
                      updatePrefs({
                        selectedPrayers: {
                          ...prefs.selectedPrayers,
                          [id]: !enabled,
                        },
                      })
                    }
                    className={`min-h-[44px] px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-left transition-all ${
                      enabled
                        ? 'bg-white dark:bg-neutral-900 border-black dark:border-white text-black dark:text-white'
                        : 'bg-neutral-100/70 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800 text-neutral-500'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-bold block capitalize">{id}</span>
                      <span className="text-[10.5px] font-mono tabular-nums opacity-75">
                        {pItem?.timeString || '—'}
                      </span>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                        enabled
                          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                          : 'border-neutral-400'
                      }`}
                    >
                      {enabled && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handleTest('namaz')}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-bold text-black dark:text-white hover:border-black dark:hover:border-white transition-all active:scale-95"
            >
              {lastTested === 'namaz' ? 'Namaz Alert Sent!' : 'Send Test Namaz Alert'}
            </button>
          </div>

          {/* 2. Important Hadith Daily Alert */}
          <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ScrollText className="w-4 h-4 text-[#9A7214] dark:text-[#E5C158] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-black dark:text-white block">
                    Important Daily Hadith
                  </span>
                  <span className="text-[10.5px] text-neutral-500 dark:text-neutral-400 truncate block">
                    Sahih Bukhari, Muslim, Nawawi &amp; Riyad as-Salihin
                  </span>
                </div>
              </div>
              <button
                onClick={() => updatePrefs({ dailyHadithAlert: !prefs.dailyHadithAlert })}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border whitespace-nowrap ${
                  prefs.dailyHadithAlert
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-white text-neutral-600 border-neutral-300 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-700'
                }`}
              >
                {prefs.dailyHadithAlert ? 'On' : 'Off'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
                Reminder Time:
              </label>
              <input
                type="time"
                value={prefs.dailyHadithTime}
                onChange={(e) => updatePrefs({ dailyHadithTime: e.target.value })}
                className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold text-black dark:text-white"
              />
            </div>

            <p className="text-[11px] text-neutral-600 dark:text-neutral-400 line-clamp-2">
              Today: <strong className="text-black dark:text-white">{todaysHadith.subtitle}</strong> —{' '}
              {todaysHadith.body}
            </p>

            <button
              onClick={() => handleTest('hadith')}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-bold text-black dark:text-white hover:border-black dark:hover:border-white transition-all active:scale-95"
            >
              {lastTested === 'hadith' ? 'Hadith Push Sent!' : 'Preview Today’s Hadith Push'}
            </button>
          </div>

          {/* 3. Important Qur'an Ayah Daily Alert */}
          <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-[#9A7214] dark:text-[#E5C158] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-black dark:text-white block">
                    Important Qur'an Ayah Reminder
                  </span>
                  <span className="text-[10.5px] text-neutral-500 dark:text-neutral-400 truncate block">
                    Tap alert to jump directly into Qur'an Reader
                  </span>
                </div>
              </div>
              <button
                onClick={() => updatePrefs({ dailyAyahAlert: !prefs.dailyAyahAlert })}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border whitespace-nowrap ${
                  prefs.dailyAyahAlert
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-white text-neutral-600 border-neutral-300 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-700'
                }`}
              >
                {prefs.dailyAyahAlert ? 'On' : 'Off'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
                Reminder Time:
              </label>
              <input
                type="time"
                value={prefs.dailyAyahTime}
                onChange={(e) => updatePrefs({ dailyAyahTime: e.target.value })}
                className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold text-black dark:text-white"
              />
            </div>

            <p className="text-[11px] text-neutral-600 dark:text-neutral-400 line-clamp-2">
              Today: <strong className="text-black dark:text-white">{todaysAyah.reference}</strong> —{' '}
              {todaysAyah.englishText}
            </p>

            <button
              onClick={() => handleTest('ayah')}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-bold text-black dark:text-white hover:border-black dark:hover:border-white transition-all active:scale-95"
            >
              {lastTested === 'ayah' ? 'Qur’an Ayah Push Sent!' : 'Preview Today’s Ayah Push'}
            </button>
          </div>

          {/* 4. Special Events & Sunnah Days Reminders */}
          <div className="p-3.5 rounded-2xl bg-[#FFFDF6] dark:bg-[#171307] border border-[#D4AF37]/50 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <CalendarHeart className="w-4 h-4 text-[#9A7214] dark:text-[#E5C158] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-black dark:text-white block">
                    Special Event &amp; Sunnah Day Alerts
                  </span>
                  <span className="text-[10.5px] text-neutral-600 dark:text-neutral-400 truncate block">
                    Jumu'ah Kahf · Mon/Thu Fast · White Days (13–15) · Ramadan &amp; Eids
                  </span>
                </div>
              </div>
              <button
                onClick={() =>
                  updatePrefs({ specialEventReminders: !prefs.specialEventReminders })
                }
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border whitespace-nowrap ${
                  prefs.specialEventReminders
                    ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                    : 'bg-white text-neutral-600 border-neutral-300 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-700'
                }`}
              >
                {prefs.specialEventReminders ? 'On' : 'Off'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
                Morning Alert Time:
              </label>
              <input
                type="time"
                value={prefs.specialEventTime}
                onChange={(e) => updatePrefs({ specialEventTime: e.target.value })}
                className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold text-black dark:text-white"
              />
            </div>

            {upcomingEvents.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7214] dark:text-[#E5C158] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Upcoming Scheduled Reminders</span>
                </span>
                <div className="space-y-1">
                  {upcomingEvents.slice(0, 3).map((ev) => (
                    <div
                      key={ev.id}
                      className="p-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-[11px]"
                    >
                      <div className="flex items-center justify-between gap-2 font-bold text-black dark:text-white">
                        <span className="truncate">{ev.title}</span>
                        <span className="text-[10px] text-[#9A7214] dark:text-[#E5C158] shrink-0 whitespace-nowrap">
                          {ev.whenLabel}
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-500 block mt-0.5">
                        {ev.hijriLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => handleTest('event')}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold transition-all active:scale-95"
            >
              {lastTested === 'event' ? 'Special Event Push Sent!' : 'Preview Special Event Push'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
