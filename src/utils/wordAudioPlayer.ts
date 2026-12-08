/**
 * Single-Word Arabic Pronunciation Player
 * 1) Plays real studio word audio (QuranCDN) if URL available & cached/online,
 *    automatically caching MP3s into CacheStorage ('annur-word-audio-v1') for offline replay.
 * 2) Falls back cleanly to OS Arabic SpeechSynthesis or phonetic guide offline.
 */

const WORD_AUDIO_CACHE = 'annur-word-audio-v1';

class WordAudioPlayerController {
  private activeAudio: HTMLAudioElement | null = null;
  private activeObjectUrl: string | null = null;
  private listeners = new Set<(playingKey: string | null) => void>();
  private currentKey: string | null = null;

  public subscribe(fn: (playingKey: string | null) => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private setCurrentKey(key: string | null) {
    this.currentKey = key;
    this.listeners.forEach((fn) => fn(key));
  }

  public getCurrentKey(): string | null {
    return this.currentKey;
  }

  public stop() {
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.src = '';
      } catch {
        // ignore
      }
      this.activeAudio = null;
    }
    if (this.activeObjectUrl) {
      try {
        URL.revokeObjectURL(this.activeObjectUrl);
      } catch {
        // ignore
      }
      this.activeObjectUrl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
    }
    this.setCurrentKey(null);
  }

  private async resolveCachedOrRemoteUrl(remoteUrl: string): Promise<string> {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return remoteUrl;
    }
    try {
      const cache = await window.caches.open(WORD_AUDIO_CACHE);
      const cachedRes = await cache.match(remoteUrl);
      if (cachedRes) {
        const blob = await cachedRes.blob();
        const objUrl = URL.createObjectURL(blob);
        this.activeObjectUrl = objUrl;
        return objUrl;
      }
      if (typeof navigator === 'undefined' || navigator.onLine) {
        const fetched = await fetch(remoteUrl);
        if (fetched.ok) {
          const clone = fetched.clone();
          cache.put(remoteUrl, clone).catch(() => {});
          const blob = await fetched.blob();
          const objUrl = URL.createObjectURL(blob);
          this.activeObjectUrl = objUrl;
          return objUrl;
        }
      }
    } catch {
      // Fall back to direct URL if online
    }
    return remoteUrl;
  }

  private speakOfflineFallback(arabicText: string, phoneticFallback: string, speed: number, key: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.setCurrentKey(null);
      return;
    }
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      const pool = isOffline && voices.some((v) => v.localService)
        ? voices.filter((v) => v.localService)
        : voices;

      const arVoice = pool.find(
        (v) => v.lang.toLowerCase().startsWith('ar') || v.name.toLowerCase().includes('arabic')
      );

      const textToSpeak = arVoice ? arabicText : phoneticFallback.replace(/·/g, ' ');
      const utt = new SpeechSynthesisUtterance(textToSpeak);
      if (arVoice) {
        utt.voice = arVoice;
        utt.lang = arVoice.lang || 'ar-SA';
      } else {
        utt.lang = 'en-US';
      }
      utt.rate = Math.max(0.55, Math.min(1.2, speed));
      utt.onend = () => {
        if (this.currentKey === key) this.setCurrentKey(null);
      };
      utt.onerror = () => {
        if (this.currentKey === key) this.setCurrentKey(null);
      };

      this.setCurrentKey(key);
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        window.setTimeout(() => {
          try {
            window.speechSynthesis.speak(utt);
          } catch {
            this.setCurrentKey(null);
          }
        }, 50);
      } else {
        window.speechSynthesis.speak(utt);
      }
    } catch {
      this.setCurrentKey(null);
    }
  }

  public async playWord(options: {
    key: string;
    arabic: string;
    phoneticFallback: string;
    audioUrl?: string;
    slowMode?: boolean;
  }) {
    const { key, arabic, phoneticFallback, audioUrl, slowMode = false } = options;
    const wasSame = this.currentKey === key;
    this.stop();
    if (wasSame) return;

    const rate = slowMode ? 0.72 : 1.0;

    if (audioUrl) {
      this.setCurrentKey(key);
      try {
        const playableSrc = await this.resolveCachedOrRemoteUrl(audioUrl);
        if (this.currentKey !== key) return;

        const audio = new Audio(playableSrc);
        audio.playbackRate = rate;
        this.activeAudio = audio;
        audio.onended = () => {
          if (this.currentKey === key) this.stop();
        };
        audio.onerror = () => {
          if (this.currentKey === key) {
            this.speakOfflineFallback(arabic, phoneticFallback, rate, key);
          }
        };
        await audio.play();
        return;
      } catch {
        if (this.currentKey === key) {
          this.speakOfflineFallback(arabic, phoneticFallback, rate, key);
        }
        return;
      }
    }

    this.speakOfflineFallback(arabic, phoneticFallback, rate, key);
  }
}

export const wordAudioPlayer = new WordAudioPlayerController();
