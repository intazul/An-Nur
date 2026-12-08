/**
 * Push notifications, Service-Worker alerts, and spiritual reminder engine (100% Offline)
 * Supports Namaz timings (multi-school synced), Daily Sahih Hadiths, Daily Qur'an Ayahs,
 * and Special Islamic Calendar Events (Jumu'ah, Sunnah fasts, Ayyam al-Bid, Ramadan, Sacred Days).
 */

import { ALL_SAHIH_HADITHS } from '../data/sahihHadiths';
import { getEventsForHijriDate } from '../data/islamicCalendarEvents';
import { UserProfileData } from '../types/quran';
import { getHijriDateSnapshot } from './hijriCalendar';
import { getLocationCurrentMinutes, PRAYER_SCHOOL_META, PrayerStatus } from './prayerTimes';

export type NotificationCategory = 'namaz' | 'hadith' | 'ayah' | 'event';

export interface AppNotificationPayload {
  id: string;
  category: NotificationCategory;
  title: string;
  subtitle?: string;
  body: string;
  arabicSnippet?: string;
  reference?: string;
  surahNumber?: number;
  ayahNumber?: number;
  hijriYear?: number;
  hijriMonth?: number;
  hijriDay?: number;
  createdAt: string;
}

export interface UpcomingSpecialReminder {
  id: string;
  title: string;
  whenLabel: string;
  hijriLabel: string;
  summary: string;
  surahNumber?: number;
  ayahNumber?: number;
  hijriYear: number;
  hijriMonth: number;
  hijriDay: number;
}

interface DailyAyahNotificationSeed {
  surahNumber: number;
  ayahNumber: number;
  theme: string;
  reference: string;
  arabicSnippet: string;
  englishText: string;
}

const CURATED_NOTIFICATION_AYAHS: DailyAyahNotificationSeed[] = [
  {
    surahNumber: 2,
    ayahNumber: 186,
    theme: 'Nearness & Answered Dua',
    reference: 'Surah Al-Baqarah 2:186',
    arabicSnippet: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
    englishText:
      'And when My servants ask you concerning Me — indeed I am near. I respond to the call of the supplicant when he calls upon Me.',
  },
  {
    surahNumber: 94,
    ayahNumber: 5,
    theme: 'Ease With Every Hardship',
    reference: 'Surah Ash-Sharh 94:5–6',
    arabicSnippet: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    englishText:
      'For indeed, with hardship comes ease. Indeed, with every hardship comes abundant ease.',
  },
  {
    surahNumber: 13,
    ayahNumber: 28,
    theme: 'Tranquility of the Heart',
    reference: 'Surah Ar-Ra‘d 13:28',
    arabicSnippet: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    englishText:
      'Unquestionably, by the remembrance of Allah do restless hearts find deep tranquility.',
  },
  {
    surahNumber: 39,
    ayahNumber: 53,
    theme: 'Boundless Divine Mercy',
    reference: 'Surah Az-Zumar 39:53',
    arabicSnippet: 'لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
    englishText:
      'Do not despair of the mercy of Allah. Indeed, Allah forgives all sins when a servant turns back sincerely.',
  },
  {
    surahNumber: 65,
    ayahNumber: 3,
    theme: 'Sufficiency in Tawakkul',
    reference: 'Surah At-Talaq 65:3',
    arabicSnippet: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    englishText:
      'And whoever places true reliance upon Allah — then He alone is sufficient for him.',
  },
  {
    surahNumber: 2,
    ayahNumber: 286,
    theme: 'Merciful Capacity & Dua',
    reference: 'Surah Al-Baqarah 2:286',
    arabicSnippet: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    englishText:
      'Allah does not burden any soul beyond what it can bear; His mercy surrounds every step.',
  },
  {
    surahNumber: 2,
    ayahNumber: 255,
    theme: 'Ayat al-Kursi · The Living Sustainer',
    reference: 'Surah Al-Baqarah 2:255',
    arabicSnippet: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    englishText:
      'Allah — there is no deity worthy of worship except Him, the Ever-Living, the Sustainer of all existence.',
  },
  {
    surahNumber: 3,
    ayahNumber: 173,
    theme: 'HasbunAllahu wa Ni‘mal-Wakil',
    reference: 'Surah Ali ‘Imran 3:173',
    arabicSnippet: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    englishText:
      'Sufficient for us is Allah, and He is the best Disposer of every affair.',
  },
  {
    surahNumber: 18,
    ayahNumber: 10,
    theme: 'Dua of the Youth of the Cave',
    reference: 'Surah Al-Kahf 18:10',
    arabicSnippet: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    englishText:
      'Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.',
  },
  {
    surahNumber: 96,
    ayahNumber: 1,
    theme: 'First Revelation at Cave Hira',
    reference: 'Surah Al-‘Alaq 96:1–5',
    arabicSnippet: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
    englishText:
      'Read in the Name of your Lord who created — the very first words revealed to the Messenger ﷺ.',
  },
];

const FIRED_REMINDERS_STORAGE_KEY = 'annur_fired_reminders_v1';
type ToastListener = (payload: AppNotificationPayload) => void;
const toastListeners = new Set<ToastListener>();

export function subscribeNotificationToasts(listener: ToastListener): () => void {
  toastListeners.add(listener);
  return () => {
    toastListeners.delete(listener);
  };
}

function emitToast(payload: AppNotificationPayload): void {
  toastListeners.forEach((listener) => {
    try {
      listener(payload);
    } catch {
      // ignore subscriber errors
    }
  });
}

export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermissionState(): NotificationPermission {
  if (!isNotificationSupported()) return 'denied';
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!isNotificationSupported()) return 'denied';
  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (err) {
    console.error('Failed to request notification permission:', err);
    return 'denied';
  }
}

/**
 * Plays a gentle, peaceful harmonic tone using Web Audio API
 */
export function playGentleChime(): void {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const freqs = [523.25, 659.25, 783.99];
    const now = ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0.001, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.12 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 1.9);
    });
  } catch (err) {
    console.warn('Audio chime could not be synthesized:', err);
  }
}

async function showBrowserOrServiceWorkerNotification(
  title: string,
  body: string,
  tag: string
): Promise<void> {
  if (!isNotificationSupported() || Notification.permission !== 'granted') return;

  try {
    if ('serviceWorker' in navigator) {
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 500)),
      ]);
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body,
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          tag,
        });
        return;
      }
    }
    new Notification(title, {
      body,
      icon: '/favicon.ico',
      tag,
    });
  } catch {
    // Fallback handled gracefully via in-app toast banner
  }
}

export interface SendPushReminderOptions {
  category?: NotificationCategory;
  subtitle?: string;
  arabicSnippet?: string;
  reference?: string;
  surahNumber?: number;
  ayahNumber?: number;
  hijriYear?: number;
  hijriMonth?: number;
  hijriDay?: number;
  tag?: string;
  playSound?: boolean;
}

export function sendPushReminder(
  title: string,
  body: string,
  opts: SendPushReminderOptions = {}
): AppNotificationPayload {
  if (opts.playSound !== false) {
    playGentleChime();
  }

  const payload: AppNotificationPayload = {
    id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    category: opts.category || 'event',
    title,
    subtitle: opts.subtitle,
    body,
    arabicSnippet: opts.arabicSnippet,
    reference: opts.reference,
    surahNumber: opts.surahNumber,
    ayahNumber: opts.ayahNumber,
    hijriYear: opts.hijriYear,
    hijriMonth: opts.hijriMonth,
    hijriDay: opts.hijriDay,
    createdAt: new Date().toISOString(),
  };

  void showBrowserOrServiceWorkerNotification(
    title,
    body,
    opts.tag || `annur-${payload.category}`
  );
  emitToast(payload);
  return payload;
}

function getDayOfYearIndex(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export function pickDailyHadithNotification(date: Date = new Date()): {
  title: string;
  subtitle: string;
  body: string;
  arabicSnippet: string;
  reference: string;
} {
  const idx = getDayOfYearIndex(date) % ALL_SAHIH_HADITHS.length;
  const h = ALL_SAHIH_HADITHS[idx];
  return {
    title: `Hadith Reminder · ${h.categoryLabel}`,
    subtitle: `${h.reference} (${h.narrator})`,
    body: `${h.textEnglish} — ${h.keyLesson}`,
    arabicSnippet: h.textArabic,
    reference: h.reference,
  };
}

export function pickDailyAyahNotification(date: Date = new Date()): DailyAyahNotificationSeed & {
  title: string;
  subtitle: string;
} {
  const idx = getDayOfYearIndex(date) % CURATED_NOTIFICATION_AYAHS.length;
  const item = CURATED_NOTIFICATION_AYAHS[idx];
  return {
    ...item,
    title: `Qur'an Reflection · ${item.theme}`,
    subtitle: item.reference,
  };
}

export function getTodaySpecialEventReminders(
  date: Date = new Date()
): UpcomingSpecialReminder[] {
  const snap = getHijriDateSnapshot(date);
  const events = getEventsForHijriDate(snap.month, snap.day, snap.weekdayIdx);
  return events.map((ev) => ({
    id: ev.id,
    title: ev.title,
    whenLabel: 'Today',
    hijriLabel: snap.hijriFormatted,
    summary: ev.summary,
    surahNumber: ev.quranVerses[0]?.surahNumber ?? ev.quranRef?.surahNumber,
    ayahNumber: ev.quranVerses[0]?.ayahNumber ?? ev.quranRef?.ayahNumber,
    hijriYear: snap.year,
    hijriMonth: snap.month,
    hijriDay: snap.day,
  }));
}

export function getUpcomingSpecialReminders(
  baseDate: Date = new Date(),
  horizonDays: number = 14
): UpcomingSpecialReminder[] {
  const collected: UpcomingSpecialReminder[] = [];
  const seenIds = new Set<string>();

  for (let offset = 0; offset <= horizonDays; offset++) {
    const d = new Date(baseDate.getTime() + offset * 86400000);
    const snap = getHijriDateSnapshot(d);
    const events = getEventsForHijriDate(snap.month, snap.day, snap.weekdayIdx);
    for (const ev of events) {
      // Avoid flooding list with repeated daily Ramadan ashra/odd entries beyond first hit
      const dedupeKey = ev.id.replace(/-\d+-\d+$/, '');
      if (seenIds.has(dedupeKey) && offset > 0) continue;
      seenIds.add(dedupeKey);

      const whenLabel =
        offset === 0
          ? 'Today'
          : offset === 1
          ? 'Tomorrow'
          : `In ${offset} days (${d.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })})`;

      collected.push({
        id: `${ev.id}_${offset}`,
        title: ev.title,
        whenLabel,
        hijriLabel: snap.shortLabel,
        summary: ev.summary,
        surahNumber: ev.quranVerses[0]?.surahNumber ?? ev.quranRef?.surahNumber,
        ayahNumber: ev.quranVerses[0]?.ayahNumber ?? ev.quranRef?.ayahNumber,
        hijriYear: snap.year,
        hijriMonth: snap.month,
        hijriDay: snap.day,
      });

      if (collected.length >= 5) return collected;
    }
  }
  return collected;
}

function parseHHmmToMinutes(hhmm: string | undefined, fallbackMinutes: number): number {
  if (!hhmm || !hhmm.includes(':')) return fallbackMinutes;
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return fallbackMinutes;
  return ((h * 60 + m) % 1440 + 1440) % 1440;
}

function isWithinMinuteWindow(currentMinutes: number, targetMinutes: number, windowMins = 2): boolean {
  const diff = (currentMinutes - targetMinutes + 1440) % 1440;
  return diff >= 0 && diff <= windowMins;
}

function loadFiredKeysForDate(dateISO: string): Set<string> {
  try {
    const raw = localStorage.getItem(FIRED_REMINDERS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (parsed?.dateISO === dateISO && Array.isArray(parsed.keys)) {
      return new Set(parsed.keys);
    }
  } catch {
    // ignore storage errors
  }
  return new Set();
}

function saveFiredKeysForDate(dateISO: string, keys: Set<string>): void {
  try {
    localStorage.setItem(
      FIRED_REMINDERS_STORAGE_KEY,
      JSON.stringify({ dateISO, keys: Array.from(keys) })
    );
  } catch {
    // ignore storage errors
  }
}

/**
 * Evaluates all due reminders for the current minute and fires Push + In-App alerts (deduped once per day)
 */
export function evaluateDueReminders(
  profile: UserProfileData,
  prayerStatus: PrayerStatus,
  now: Date = new Date()
): AppNotificationPayload[] {
  if (!profile.notificationsEnabled) return [];
  const prefs = profile.reminderPreferences;
  if (!prefs) return [];

  const todayISO =
    prayerStatus.dateISO ||
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;

  const fired = loadFiredKeysForDate(todayISO);
  const results: AppNotificationPayload[] = [];
  const locationNowMins = getLocationCurrentMinutes(prayerStatus, now);
  const localNowMins = now.getHours() * 60 + now.getMinutes();
  const schoolName = PRAYER_SCHOOL_META[prayerStatus.school || 'Hanafi']?.shortName || 'Hanafi';
  const playSound = prefs.soundChime !== false;

  // 1. Namaz timings (synced with chosen School of Thought & location timezone)
  if (prefs.namazAlerts) {
    const lead = prefs.namazLeadMinutes || 0;
    const prayerIds: ('fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' | 'tahajjud')[] = [
      'fajr',
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
      'tahajjud',
    ];
    for (const id of prayerIds) {
      if (!prefs.selectedPrayers?.[id]) continue;
      const item = prayerStatus.prayers.find((p) => p.id === id);
      if (!item) continue;
      const triggerMins = (item.timeMinutes - lead + 1440) % 1440;
      const key = `namaz_${id}_${lead}`;
      if (!fired.has(key) && isWithinMinuteWindow(locationNowMins, triggerMins, 2)) {
        fired.add(key);
        const leadLabel = lead === 0 ? 'Time Now' : `In ${lead} min`;
        results.push(
          sendPushReminder(
            `${item.name} (${item.arabicName}) · ${leadLabel}`,
            `${item.name} is at ${item.timeString} in ${prayerStatus.locationName.split(',')[0]} (${schoolName} fiqh). Stand in serenity before Allah.`,
            {
              category: 'namaz',
              subtitle: `${schoolName} · ${prayerStatus.locationName.split(',')[0]}`,
              reference: `${item.name} ${item.timeString}`,
              tag: `namaz-${id}`,
              playSound,
            }
          )
        );
      }
    }
  }

  // 2. Daily Important Hadith
  if (prefs.dailyHadithAlert) {
    const hadithMins = parseHHmmToMinutes(prefs.dailyHadithTime, 8 * 60 + 30);
    const key = 'daily_hadith';
    if (!fired.has(key) && isWithinMinuteWindow(localNowMins, hadithMins, 2)) {
      fired.add(key);
      const h = pickDailyHadithNotification(now);
      results.push(
        sendPushReminder(h.title, h.body, {
          category: 'hadith',
          subtitle: h.subtitle,
          arabicSnippet: h.arabicSnippet,
          reference: h.reference,
          tag: 'daily-hadith',
          playSound,
        })
      );
    }
  }

  // 3. Daily Important Qur'an Ayah
  if (prefs.dailyAyahAlert) {
    const ayahMins = parseHHmmToMinutes(prefs.dailyAyahTime, 20 * 60);
    const key = 'daily_ayah';
    if (!fired.has(key) && isWithinMinuteWindow(localNowMins, ayahMins, 2)) {
      fired.add(key);
      const a = pickDailyAyahNotification(now);
      results.push(
        sendPushReminder(a.title, a.englishText, {
          category: 'ayah',
          subtitle: a.subtitle,
          arabicSnippet: a.arabicSnippet,
          reference: a.reference,
          surahNumber: a.surahNumber,
          ayahNumber: a.ayahNumber,
          tag: 'daily-ayah',
          playSound,
        })
      );
    }
  }

  // 4. Special Event Reminder (Jumu'ah Kahf, Mon/Thu Fast, Ayyam al-Bid, Ramadan/Sacred Days)
  if (prefs.specialEventReminders) {
    const eventMins = parseHHmmToMinutes(prefs.specialEventTime, 7 * 60);
    const key = 'special_event';
    if (!fired.has(key) && isWithinMinuteWindow(localNowMins, eventMins, 2)) {
      const todaysEvents = getTodaySpecialEventReminders(now);
      if (todaysEvents.length > 0) {
        fired.add(key);
        const top = todaysEvents[0];
        results.push(
          sendPushReminder(`Sacred Reminder · ${top.title}`, top.summary, {
            category: 'event',
            subtitle: top.hijriLabel,
            reference: top.hijriLabel,
            surahNumber: top.surahNumber,
            ayahNumber: top.ayahNumber,
            hijriYear: top.hijriYear,
            hijriMonth: top.hijriMonth,
            hijriDay: top.hijriDay,
            tag: `special-${top.id}`,
            playSound,
          })
        );
      }
    }
  }

  if (results.length > 0) {
    saveFiredKeysForDate(todayISO, fired);
  }

  return results;
}
