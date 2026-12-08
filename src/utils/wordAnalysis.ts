import {
  CURATED_QURAN_WORDS,
  CuratedWordEntry,
  QURAN_ROOT_LEXICON,
  QuranRootEntry,
} from '../data/quranRootDictionary';

export interface PronunciationTip {
  letter: string;
  rule: string;
  howTo: string;
}

export interface ApiWordToken {
  position: number;
  textArabic: string;
  translation: string;
  transliteration: string;
  audioUrl?: string;
}

export interface AnalyzedQuranWord {
  position: number; // 1-based word index in ayah
  arabic: string; // Full Uthmani script word with harakat
  bare: string; // Stripped consonantal skeleton
  transliteration: string;
  syllables: string;
  literalMeaning: string;
  deepMeaning: string;
  grammarRole: string;
  rootEntry: QuranRootEntry | null;
  inferredRootSpaced: string | null;
  inferredRootTranslit: string | null;
  morphologyNotes: string[];
  pronunciationTips: PronunciationTip[];
  pronunciationNote?: string;
  audioUrl?: string;
  hasExactTranslation: boolean;
}

const SUN_LETTERS = new Set([
  'ت', 'ث', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ل', 'ن',
]);

const THROAT_LETTERS: Record<string, PronunciationTip> = {
  ح: {
    letter: 'ح (ḥ)',
    rule: 'Middle Throat — Sharp Breath',
    howTo: 'Whisper air smoothly through the middle throat like fogging up glasses; keep it lighter than "kh" and sharper than English "h".',
  },
  ع: {
    letter: 'ع (ʿ)',
    rule: 'Middle Throat — Voiced Squeeze',
    howTo: 'Gently tighten the middle throat with vocal vibration; avoid flattening it into an open English "a".',
  },
  خ: {
    letter: 'خ (kh)',
    rule: 'Upper Throat — Soft Friction',
    howTo: 'Lightly brush air near the upper soft palate (like "ch" in "Bach"), keeping it crisp rather than harsh.',
  },
  غ: {
    letter: 'غ (gh)',
    rule: 'Upper Throat — Voiced Gargle',
    howTo: 'Similar spot to "kh", but add vocal-cord vibration like a gentle gargle or Parisian "r".',
  },
  ق: {
    letter: 'ق (q)',
    rule: 'Deep Uvular Heavy Stop',
    howTo: 'Tap the very back of your tongue against the soft palate/uvula (deeper and heavier than "k").',
  },
};

const HEAVY_LETTERS: Record<string, PronunciationTip> = {
  ص: {
    letter: 'ص (ṣ)',
    rule: 'Heavy Emphatic (Tafkhīm)',
    howTo: 'Raise the back of your tongue toward the roof while whisking a rounded "s" — sounds deeper than thin "s".',
  },
  ض: {
    letter: 'ض (ḍ)',
    rule: 'Heavy Lateral Emphatic',
    howTo: 'Press the side edge(s) of the tongue against the upper molars with a full hollow mouth resonance.',
  },
  ط: {
    letter: 'ط (ṭ)',
    rule: 'Heavy Dental Stop',
    howTo: 'Touch behind the upper teeth with the back of the tongue raised—much fuller and darker than English "t".',
  },
  ظ: {
    letter: 'ظ (ẓ)',
    rule: 'Heavy Interdental',
    howTo: 'Gently touch the tip of the tongue to the upper teeth edges while lowering the jaw and lifting the back of the tongue.',
  },
};

const INTERDENTAL_LIGHT: Record<string, PronunciationTip> = {
  ث: {
    letter: 'ث (th)',
    rule: 'Soft Tongue-Tip (Light)',
    howTo: 'Rest the tongue tip lightly on the edge of the upper front teeth like "th" in "think" (never "s").',
  },
  ذ: {
    letter: 'ذ (dh)',
    rule: 'Voiced Tongue-Tip (Light)',
    howTo: 'Rest the tongue tip lightly on the upper teeth edge with voice like "th" in "this" (never "z").',
  },
};

const QALQALAH_LETTERS = new Set(['ق', 'ط', 'ب', 'ج', 'د']);

const ARABIC_BASE_TRANSLIT: Record<string, string> = {
  ا: 'a',
  أ: 'a',
  إ: 'i',
  آ: 'ā',
  ٱ: '',
  ب: 'b',
  ت: 't',
  ث: 'th',
  ج: 'j',
  ح: 'ḥ',
  خ: 'kh',
  د: 'd',
  ذ: 'dh',
  ر: 'r',
  ز: 'z',
  س: 's',
  ش: 'sh',
  ص: 'ṣ',
  ض: 'ḍ',
  ط: 'ṭ',
  ظ: 'ẓ',
  ع: 'ʿ',
  غ: 'gh',
  ف: 'f',
  ق: 'q',
  ك: 'k',
  ل: 'l',
  م: 'm',
  ن: 'n',
  ه: 'h',
  ة: 'h',
  و: 'w',
  ي: 'y',
  ى: 'ā',
  ء: 'ʾ',
  ئ: 'ʾ',
  ؤ: 'ʾ',
};

const ARABIC_TO_LATIN_ROOT: Record<string, string> = {
  ا: 'ʾ', أ: 'ʾ', إ: 'ʾ', آ: 'ʾ', ء: 'ʾ',
  ب: 'b', ت: 't', ث: 'th', ج: 'j', ح: 'ḥ', خ: 'kh',
  د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh',
  ص: 'ṣ', ض: 'ḍ', ط: 'ṭ', ظ: 'ẓ', ع: 'ʿ', غ: 'gh',
  ف: 'f', ق: 'q', ك: 'k', ل: 'l', م: 'm', ن: 'n',
  ه: 'h', و: 'w', ي: 'y', ى: 'y',
};

/**
 * Splits a Qur'anic Ayah string cleanly into individual Arabic word tokens,
 * stripping BOM, zero-width marks, and standalone waqf pause symbols.
 */
export function tokenizeAyahWords(arabicText: string): string[] {
  if (!arabicText) return [];
  const cleaned = arabicText
    .replace(/[\uFEFF\u200B-\u200F\u0640]/g, '')
    // Remove standalone Uthmani waqf/ornament symbols
    .replace(/[\u06D6-\u06ED\u06DD\u06DE]/g, ' ')
    .trim();

  return cleaned
    .split(/\s+/)
    .map((w) => w.trim())
    // Filter out tokens without at least one Arabic letter
    .filter((w) => /[\u0621-\u064A\u0671]/.test(w));
}

/**
 * Strips diacritics & normalizes hamza/alif shapes to a clean consonantal skeleton
 * matching CURATED_QURAN_WORDS and root tables.
 */
export function normalizeArabicBare(word: string): string {
  return word
    .replace(/[\uFEFF\u200B-\u200F\u0640]/g, '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .trim();
}

/**
 * Normalizes a candidate root skeleton without altering hamza too aggressively.
 */
function normalizeForRootSearch(word: string): string {
  return word
    .replace(/[\uFEFF\u200B-\u200F\u0640]/g, '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, '')
    .trim();
}

const FATHA = '\u064E';
const DAMMA = '\u064F';
const KASRA = '\u0650';
const FATHATAN = '\u064B';
const DAMMATAN = '\u064C';
const KASRATAN = '\u064D';
const SHADDA = '\u0651';
const SUKUN = '\u0652';
const DAGGER_ALIF = '\u0670';
const MADDAH = '\u0653';

const IS_DIACRITIC = (ch: string): boolean => /[\u064B-\u065F\u0670]/.test(ch);

/**
 * Rule-based Arabic Uthmani Tashkeel-to-Phonetic transliterator & syllable splitter.
 */
export function transliterateArabicWord(arabicWord: string): {
  transliteration: string;
  syllables: string;
} {
  const bare = normalizeArabicBare(arabicWord);
  const curated = CURATED_QURAN_WORDS[bare];
  if (curated?.transliteration && curated?.syllables) {
    return {
      transliteration: curated.transliteration,
      syllables: curated.syllables,
    };
  }

  // Handle common divine name compounds cleanly
  if (bare === 'الله' || bare === 'اللهم') {
    return {
      transliteration: bare === 'اللهم' ? 'Allāhumma' : 'Allāh',
      syllables: bare === 'اللهم' ? 'Al · lā · hum · ma' : 'Al · lāh',
    };
  }

  const clean = arabicWord.replace(/[\uFEFF\u200B-\u200F\u0640\u06D6-\u06ED]/g, '').trim();
  const units: { base: string; marks: string }[] = [];

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (IS_DIACRITIC(ch)) {
      if (units.length > 0) {
        units[units.length - 1].marks += ch;
      }
    } else {
      units.push({ base: ch, marks: '' });
    }
  }

  const syllableChunks: string[] = [];
  let currentChunk = '';

  const pushSyllableBoundary = () => {
    if (currentChunk) {
      syllableChunks.push(currentChunk);
      currentChunk = '';
    }
  };

  for (let i = 0; i < units.length; i++) {
    const { base, marks } = units[i];
    const next = units[i + 1];
    const hasShadda = marks.includes(SHADDA);
    const hasSukun = marks.includes(SUKUN);
    const hasDagger = marks.includes(DAGGER_ALIF);

    // Handle definite article الـ / ٱلـ at start (or after single-letter prefix و/ف/ب/ك/ل)
    const isArticleStart =
      (i === 0 || (i === 1 && ['و', 'ف', 'ب', 'ك', 'ل'].includes(units[0].base))) &&
      (base === 'ا' || base === 'ٱ') &&
      next?.base === 'ل' &&
      units[i + 2];

    if (isArticleStart) {
      const targetAfterL = units[i + 2].base;
      const isSun = SUN_LETTERS.has(targetAfterL);
      const artVowel = i === 0 ? 'a' : '';
      if (isSun) {
        const sunSound = ARABIC_BASE_TRANSLIT[targetAfterL] || targetAfterL;
        currentChunk += `${artVowel}${sunSound}`;
        pushSyllableBoundary();
      } else {
        currentChunk += `${artVowel}l`;
        pushSyllableBoundary();
      }
      // Skip the assimilated or moon L unit
      i += 1;
      continue;
    }

    // Long vowel lengthening letters ا (without hamza), و with sukun/empty after u, ي with sukun/empty after i
    if (base === 'ا' && !marks.includes(FATHA) && !marks.includes(KASRA) && !marks.includes(DAMMA) && i > 0) {
      if (marks.includes(MADDAH)) {
        currentChunk += 'āā';
      } else if (marks.includes(FATHATAN)) {
        currentChunk += 'an';
      } else {
        // Silent alif otiose after plural ـوا
        if (!(units[i - 1]?.base === 'و' && i === units.length - 1)) {
          currentChunk = currentChunk.replace(/a$/, '') + 'ā';
        }
      }
      continue;
    }

    if (base === 'ى') {
      currentChunk = currentChunk.replace(/a$/, '') + 'ā';
      continue;
    }

    if (base === 'و' && !marks.includes(FATHA) && !marks.includes(KASRA) && !marks.includes(DAMMA) && !hasShadda && i > 0) {
      const prevMarks = units[i - 1]?.marks || '';
      if (prevMarks.includes(DAMMA)) {
        currentChunk = currentChunk.replace(/u$/, '') + 'ū';
        continue;
      }
      if (prevMarks.includes(FATHA) && hasSukun) {
        currentChunk += 'w';
        pushSyllableBoundary();
        continue;
      }
    }

    if (base === 'ي' && !marks.includes(FATHA) && !marks.includes(KASRA) && !marks.includes(DAMMA) && !hasShadda && i > 0) {
      const prevMarks = units[i - 1]?.marks || '';
      if (prevMarks.includes(KASRA)) {
        currentChunk = currentChunk.replace(/i$/, '') + 'ī';
        continue;
      }
      if (prevMarks.includes(FATHA) && hasSukun) {
        currentChunk += 'y';
        pushSyllableBoundary();
        continue;
      }
    }

    let consonant = ARABIC_BASE_TRANSLIT[base] ?? '';
    if (base === 'ة') {
      consonant = i === units.length - 1 ? 'h' : 't';
    }

    // Shaddah doubles consonant: first closes previous syllable, second starts next
    if (hasShadda && consonant) {
      currentChunk += consonant;
      pushSyllableBoundary();
    }

    currentChunk += consonant;

    let vowel = '';
    if (marks.includes(FATHATAN)) vowel = 'an';
    else if (marks.includes(DAMMATAN)) vowel = 'un';
    else if (marks.includes(KASRATAN)) vowel = 'in';
    else if (hasDagger) vowel = 'ā';
    else if (marks.includes(FATHA)) vowel = 'a';
    else if (marks.includes(DAMMA)) vowel = 'u';
    else if (marks.includes(KASRA)) vowel = 'i';

    currentChunk += vowel;

    if (hasSukun || (vowel && next && !next.marks.includes(SUKUN) && next.base !== 'ا' && next.base !== 'ى')) {
      // Wait if next is a pure long vowel letter or closing sukun consonant
      const nextIsLongVowel =
        next &&
        ((next.base === 'ا' && !next.marks.includes(FATHA) && !next.marks.includes(DAMMA) && !next.marks.includes(KASRA)) ||
          next.base === 'ى' ||
          (next.base === 'و' && vowel === 'u' && !next.marks.includes(FATHA) && !next.marks.includes(DAMMA) && !next.marks.includes(KASRA)) ||
          (next.base === 'ي' && vowel === 'i' && !next.marks.includes(FATHA) && !next.marks.includes(DAMMA) && !next.marks.includes(KASRA)));

      const nextClosesSyllable = next?.marks.includes(SUKUN);
      if (!nextIsLongVowel && !nextClosesSyllable) {
        pushSyllableBoundary();
      }
    }
  }

  pushSyllableBoundary();

  // Merge tiny 1-char orphaned trailing consonants into previous syllable
  const merged: string[] = [];
  for (const s of syllableChunks) {
    if (merged.length > 0 && s.length === 1 && !/[aeiouāīū]/.test(s)) {
      merged[merged.length - 1] += s;
    } else {
      merged.push(s);
    }
  }

  const syllables = merged.join(' · ') || clean;
  const transliteration = merged.join('') || clean;

  return { transliteration, syllables };
}

/**
 * Extracts Tajweed & Arabic letter pronunciation guidance tailored specifically
 * to the letters and vowel marks present in this word.
 */
export function getWordPronunciationTips(arabicWord: string): PronunciationTip[] {
  const tips: PronunciationTip[] = [];
  const seen = new Set<string>();
  const addTip = (key: string, tip: PronunciationTip) => {
    if (!seen.has(key)) {
      seen.add(key);
      tips.push(tip);
    }
  };

  const clean = arabicWord.replace(/[\uFEFF\u200B-\u200F\u0640\u06D6-\u06ED]/g, '');

  // 1. Check Sun-letter assimilation on الـ
  const bare = normalizeArabicBare(clean);
  if (/^(و|ف|ب|ك|ل)?ال(.)/.test(bare)) {
    const match = bare.match(/^(?:و|ف|ب|ك|ل)?ال(.)/);
    const afterL = match?.[1];
    if (afterL && SUN_LETTERS.has(afterL)) {
      addTip('sun-lam', {
        letter: `الـ + ${afterL}`,
        rule: 'Lām ash-Shamsiyyah (Silent L)',
        howTo: `Do not pronounce the "L" — blend straight into a doubled "${ARABIC_BASE_TRANSLIT[afterL] || afterL}" (assimilation).`,
      });
    }
  }

  // 2. Scan letters for special articulation spots
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const nextChar = clean[i + 1] || '';
    const nextTwo = clean.slice(i + 1, i + 3);

    if (THROAT_LETTERS[ch]) {
      addTip(ch, THROAT_LETTERS[ch]);
    } else if (HEAVY_LETTERS[ch]) {
      addTip(ch, HEAVY_LETTERS[ch]);
    } else if (INTERDENTAL_LIGHT[ch]) {
      addTip(ch, INTERDENTAL_LIGHT[ch]);
    }

    // Ghunnah (nasal hum on نّ or مّ)
    if ((ch === 'ن' || ch === 'م') && nextTwo.includes(SHADDA)) {
      addTip('ghunnah', {
        letter: `${ch}ّ`,
        rule: 'Ghunnah (2-Beat Nasal Hum)',
        howTo: 'Hold a clear nasal hum through the nose for 2 steady counts before releasing.',
      });
    }

    // Qalqalah (bounce on ق ط ب ج د with sukun or word-final pause)
    if (QALQALAH_LETTERS.has(ch) && nextChar === SUKUN) {
      addTip('qalqalah', {
        letter: `${ch}ْ`,
        rule: 'Qalqalah (Crisp Echo Bounce)',
        howTo: `Release "${ARABIC_BASE_TRANSLIT[ch]}" with a brief rebounding echo without adding an extra "a/u/i" vowel.`,
      });
    }

    // Maddah (long 4-5 beat vowel)
    if (nextChar === MADDAH || ch === 'آ') {
      addTip('madd', {
        letter: 'آ / ـٓ',
        rule: 'Madd Elongation (4–6 Beats)',
        howTo: 'Stretch this vowel smoothly for 4 to 6 steady counts rather than rushing past it.',
      });
    }
  }

  return tips.slice(0, 4);
}

/**
 * Strips proclitics/enclitics to locate a word's Arabic root & grammatical breakdown
 * even when the exact inflected word is not in the curated table.
 */
function inferMorphologyAndRoot(bare: string): {
  rootEntry: QuranRootEntry | null;
  inferredRootSpaced: string | null;
  inferredRootTranslit: string | null;
  morphologyNotes: string[];
  curatedStem: CuratedWordEntry | null;
} {
  const morphologyNotes: string[] = [];
  let stem = normalizeForRootSearch(bare);

  // Check exact match first
  const exactBare = normalizeArabicBare(bare);
  if (CURATED_QURAN_WORDS[exactBare]) {
    const entry = CURATED_QURAN_WORDS[exactBare];
    const rootEntry = entry.rootCompact ? QURAN_ROOT_LEXICON[entry.rootCompact] || null : null;
    return {
      rootEntry,
      inferredRootSpaced: rootEntry?.rootSpaced || null,
      inferredRootTranslit: rootEntry?.transliteration || null,
      morphologyNotes: [entry.grammarRole],
      curatedStem: entry,
    };
  }

  // Strip common Arabic proclitics iteratively
  const prefixes: [string, string][] = [
    ['وبال', 'Prefix: وَ (and) + بِـ (with/by) + الـ (the)'],
    ['وال', 'Prefix: وَ (and) + الـ (the)'],
    ['فال', 'Prefix: فَـ (so/then) + الـ (the)'],
    ['بال', 'Prefix: بِـ (by/with) + الـ (the)'],
    ['كال', 'Prefix: كَـ (like) + الـ (the)'],
    ['لل', 'Prefix: لِـ (for/to) + الـ (the)'],
    ['ال', 'Definite Article: الـ (the)'],
    ['و', 'Conjunction Prefix: وَ (and)'],
    ['ف', 'Conjunction Prefix: فَـ (then/so)'],
    ['ب', 'Preposition Prefix: بِـ (in/with/by)'],
    ['ل', 'Preposition Prefix: لِـ (for/to/verily)'],
    ['ك', 'Preposition Prefix: كَـ (like/as)'],
    ['س', 'Future Tense Prefix: سَـ (will soon)'],
  ];

  for (const [pref, label] of prefixes) {
    if (stem.startsWith(pref) && stem.length - pref.length >= 3) {
      stem = stem.slice(pref.length);
      morphologyNotes.push(label);
      if (CURATED_QURAN_WORDS[stem]) {
        const entry = CURATED_QURAN_WORDS[stem];
        const rootEntry = entry.rootCompact ? QURAN_ROOT_LEXICON[entry.rootCompact] || null : null;
        return {
          rootEntry,
          inferredRootSpaced: rootEntry?.rootSpaced || null,
          inferredRootTranslit: rootEntry?.transliteration || null,
          morphologyNotes: [...morphologyNotes, entry.grammarRole],
          curatedStem: entry,
        };
      }
      break;
    }
  }

  // Strip common suffixes (pronouns, plurals, duals)
  const suffixes: [string, string][] = [
    ['كم', 'Attached Pronoun: ـكُمْ (you plural / your)'],
    ['هم', 'Attached Pronoun: ـهُمْ (them / their)'],
    ['هن', 'Attached Pronoun: ـهُنَّ (them fem.)'],
    ['ها', 'Attached Pronoun: ـهَا (her / it)'],
    ['نا', 'Attached Pronoun: ـنَا (us / our)'],
    ['ون', 'Plural Suffix: ـُونَ (masculine plural / they)'],
    ['ين', 'Plural Suffix: ـِينَ (masculine plural)'],
    ['ات', 'Plural Suffix: ـَات (feminine plural)'],
    ['تم', 'Past Verb Ending: ـتُمْ (you plural did)'],
    ['وا', 'Past Verb Ending: ـُوا (they did)'],
    ['ه', 'Attached Pronoun: ـهُ (him / his / it)'],
    ['ك', 'Attached Pronoun: ـكَ (you / your)'],
    ['ي', 'Pronoun Suffix: ـي (my / me)'],
  ];

  for (const [suf, label] of suffixes) {
    if (stem.endsWith(suf) && stem.length - suf.length >= 3) {
      stem = stem.slice(0, stem.length - suf.length);
      morphologyNotes.push(label);
      if (CURATED_QURAN_WORDS[stem]) {
        const entry = CURATED_QURAN_WORDS[stem];
        const rootEntry = entry.rootCompact ? QURAN_ROOT_LEXICON[entry.rootCompact] || null : null;
        return {
          rootEntry,
          inferredRootSpaced: rootEntry?.rootSpaced || null,
          inferredRootTranslit: rootEntry?.transliteration || null,
          morphologyNotes: [...morphologyNotes, entry.grammarRole],
          curatedStem: entry,
        };
      }
      break;
    }
  }

  // Try Form VIII/X/IV/II stem reduction against QURAN_ROOT_LEXICON
  const candidates: string[] = [stem];
  // Imperfect verb prefixes ي ت أ ن
  if (stem.length >= 4 && /^[يتانم]/.test(stem)) {
    candidates.push(stem.slice(1));
  }
  // Form X استـ
  if (stem.startsWith('است') && stem.length >= 6) {
    candidates.push(stem.slice(3));
  }
  // Strip weak/infix letters (ا و ي ت م ن) when > 3 chars to find 3-consonant skeleton
  const strippedWeak = stem.replace(/[اوي]/g, '');
  if (strippedWeak.length >= 3) candidates.push(strippedWeak);

  const strippedNoMim = stem.startsWith('م') && stem.length >= 4 ? stem.slice(1) : stem;
  candidates.push(strippedNoMim);
  candidates.push(strippedNoMim.replace(/[اوي]/g, ''));

  for (const cand of candidates) {
    if (QURAN_ROOT_LEXICON[cand]) {
      const rootEntry = QURAN_ROOT_LEXICON[cand];
      return {
        rootEntry,
        inferredRootSpaced: rootEntry.rootSpaced,
        inferredRootTranslit: rootEntry.transliteration,
        morphologyNotes,
        curatedStem: null,
      };
    }
    // Check if cand matches root consonants in lexicon order (e.g. hollow roots like قل -> قول)
    for (const key of Object.keys(QURAN_ROOT_LEXICON)) {
      const keyConsonants = key.replace(/[اوي]/g, '');
      const candConsonants = cand.replace(/[اوي]/g, '');
      if (candConsonants.length >= 2 && keyConsonants === candConsonants && cand.includes(key[0])) {
        const rootEntry = QURAN_ROOT_LEXICON[key];
        return {
          rootEntry,
          inferredRootSpaced: rootEntry.rootSpaced,
          inferredRootTranslit: rootEntry.transliteration,
          morphologyNotes,
          curatedStem: null,
        };
      }
    }
  }

  // Fallback: extract up to 3 core consonantal root letters heuristically
  let rootLetters = stem.replace(/[ة]/g, '');
  if (rootLetters.length > 3 && /^[يتانم]/.test(rootLetters)) {
    rootLetters = rootLetters.slice(1);
  }
  if (rootLetters.length > 3) {
    const noLongAlif = rootLetters.replace(/ا/g, '');
    if (noLongAlif.length >= 3) rootLetters = noLongAlif;
  }
  const finalRootChars = Array.from(rootLetters).slice(0, 3);
  const spaced = finalRootChars.length >= 2 ? finalRootChars.join(' - ') : null;
  const translit =
    finalRootChars.length >= 2
      ? finalRootChars.map((c) => ARABIC_TO_LATIN_ROOT[c] || c).join('-')
      : null;

  return {
    rootEntry: null,
    inferredRootSpaced: spaced,
    inferredRootTranslit: translit,
    morphologyNotes,
    curatedStem: null,
  };
}

/**
 * Produces complete deep analysis for every Arabic word in an Ayah, merging:
 *  1) Offline curated Qur'anic dictionary + Classical Root Lexicon
 *  2) Offline Uthmani Tashkeel phoneticizer & Tajweed articulation tips
 *  3) Optional cached/hydrated Quran.com v4 word-by-word translations & audio URLs
 */
export function analyzeAyahWords(
  arabicText: string,
  apiWords?: ApiWordToken[] | null
): AnalyzedQuranWord[] {
  const tokens = tokenizeAyahWords(arabicText);
  if (tokens.length === 0) return [];

  return tokens.map((arabic, idx) => {
    const bare = normalizeArabicBare(arabic);
    const apiMatch = apiWords?.[idx];
    const curatedExact = CURATED_QURAN_WORDS[bare];
    const morph = inferMorphologyAndRoot(bare);
    const activeCurated = curatedExact || morph.curatedStem;

    const phonetic = transliterateArabicWord(arabic);
    const tips = getWordPronunciationTips(arabic);

    const apiTranslit =
      apiMatch?.transliteration && apiMatch.transliteration.trim().length > 0
        ? apiMatch.transliteration.trim()
        : null;

    const literalMeaning =
      activeCurated?.literalMeaning ||
      apiMatch?.translation ||
      (morph.rootEntry ? `Related to "${morph.rootEntry.coreConcept.split(',')[0]}"` : 'Qur’anic Arabic word');

    let deepMeaning = '';
    if (activeCurated?.deepMeaning) {
      deepMeaning = activeCurated.deepMeaning;
    } else if (morph.rootEntry) {
      deepMeaning = `This word stems from the classical root ${morph.rootEntry.rootSpaced} (${morph.rootEntry.coreConcept}). ${morph.rootEntry.deepMeaning}`;
    } else if (apiMatch?.translation) {
      const morphSummary =
        morph.morphologyNotes.length > 0 ? ` (${morph.morphologyNotes.join('; ')})` : '';
      deepMeaning = `Means "${apiMatch.translation}" in this verse's context${morphSummary}.`;
    } else {
      deepMeaning =
        morph.morphologyNotes.length > 0
          ? `Inflected Arabic form (${morph.morphologyNotes.join(' · ')}) derived from root letters ${morph.inferredRootSpaced || bare}.`
          : `Classical Qur’anic expression built upon root pattern ${morph.inferredRootSpaced || bare}.`;
    }

    const grammarRole =
      activeCurated?.grammarRole ||
      (morph.morphologyNotes.length > 0
        ? morph.morphologyNotes[morph.morphologyNotes.length - 1]
        : 'Qur’anic Word / Inflected Form');

    return {
      position: idx + 1,
      arabic,
      bare,
      transliteration: activeCurated?.transliteration || apiTranslit || phonetic.transliteration,
      syllables: activeCurated?.syllables || phonetic.syllables,
      literalMeaning,
      deepMeaning,
      grammarRole,
      rootEntry: morph.rootEntry,
      inferredRootSpaced: morph.rootEntry?.rootSpaced || morph.inferredRootSpaced,
      inferredRootTranslit: morph.rootEntry?.transliteration || morph.inferredRootTranslit,
      morphologyNotes: morph.morphologyNotes,
      pronunciationTips: tips,
      pronunciationNote: activeCurated?.pronunciationNote,
      audioUrl: apiMatch?.audioUrl,
      hasExactTranslation: Boolean(activeCurated?.literalMeaning || apiMatch?.translation),
    };
  });
}
