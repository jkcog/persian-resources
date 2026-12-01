// Day names and day/time vocabulary pulled straight from persian-core's
// lexicon wherever it has the word, so the romanization always matches the
// canonical scheme the other apps use. Tuesday and the clock-time phrases
// aren't in the seed lexicon yet, so they're added by hand in the same
// macron scheme (ā/ī/ū) alongside them.
import { lookup } from 'persian-core';

function fromLexicon(persian, fallback) {
  const [hit] = lookup(persian);
  if (hit) return { fa: hit.persian, tr: hit.canonical, en: hit.gloss };
  return fallback;
}

// The Iranian week runs Saturday -> Friday, with Friday as the weekend day.
export const WEEKDAYS = [
  fromLexicon('شنبه', { fa: 'شنبه', tr: 'shanbeh', en: 'Saturday' }),
  fromLexicon('یکشنبه', { fa: 'یکشنبه', tr: 'yekshanbeh', en: 'Sunday' }),
  fromLexicon('دوشنبه', { fa: 'دوشنبه', tr: 'doshanbeh', en: 'Monday' }),
  { fa: 'سه‌شنبه', tr: 'seshanbeh', en: 'Tuesday' }, // not yet in persian-core's seed lexicon
  fromLexicon('چهارشنبه', { fa: 'چهارشنبه', tr: 'chahārshanbeh', en: 'Wednesday' }),
  fromLexicon('پنجشنبه', { fa: 'پنجشنبه', tr: 'panjshanbeh', en: 'Thursday' }),
  fromLexicon('جمعه', { fa: 'جمعه', tr: "jom'eh", en: 'Friday (weekend)' }),
];

export const RELATIVE_DAYS = [
  fromLexicon('دیروز', { fa: 'دیروز', tr: 'dīrūz', en: 'yesterday' }),
  fromLexicon('امروز', { fa: 'امروز', tr: 'emrūz', en: 'today' }),
  fromLexicon('فردا', { fa: 'فردا', tr: 'fardā', en: 'tomorrow' }),
  fromLexicon('دیشب', { fa: 'دیشب', tr: 'dīshab', en: 'last night' }),
  fromLexicon('امشب', { fa: 'امشب', tr: 'emshab', en: 'tonight' }),
  fromLexicon('صبح', { fa: 'صبح', tr: 'sobh', en: 'morning' }),
  fromLexicon('شب', { fa: 'شب', tr: 'shab', en: 'night / evening' }),
];

// Clock time isn't in the seed lexicon (it's phrase-level, not word-level),
// so these are written directly in the same macron scheme.
export const TIME_PHRASES = [
  { fa: 'ساعت چند است؟', tr: "sā'at chand ast?", en: 'What time is it? (formal)' },
  { fa: 'ساعت چنده؟', tr: "sā'at chande?", en: 'What time is it? (colloquial)' },
  { fa: 'ساعت سه است.', tr: "sā'at se ast.", en: "It's three o'clock. (formal)" },
  { fa: 'ساعت سه‌ونیمه.', tr: "sā'at se-o-nīmeh.", en: "It's half past three. (colloquial)" },
  { fa: 'ربع به چهار', tr: "rob' be chahār", en: 'quarter to four' },
  { fa: 'ده دقیقه گذشته از پنج', tr: 'dah daqīqeh gozashteh az panj', en: 'ten past five' },
];
