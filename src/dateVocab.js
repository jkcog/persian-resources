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

// The Iranian week runs from Saturday to Friday, which is the day off.
export const WEEKDAYS = [
  fromLexicon('شنبه', { fa: 'شنبه', tr: 'shanbeh', en: 'Saturday' }),
  fromLexicon('یکشنبه', { fa: 'یکشنبه', tr: 'yekshanbeh', en: 'Sunday' }),
  fromLexicon('دوشنبه', { fa: 'دوشنبه', tr: 'doshanbeh', en: 'Monday' }),
  { fa: 'سه‌شنبه', tr: 'sehshanbeh', en: 'Tuesday' }, // not in persian-core yet
  fromLexicon('چهارشنبه', { fa: 'چهارشنبه', tr: 'chahārshanbeh', en: 'Wednesday' }),
  fromLexicon('پنجشنبه', { fa: 'پنجشنبه', tr: 'panjshanbeh', en: 'Thursday' }),
  fromLexicon('جمعه', { fa: 'جمعه', tr: "jom'eh", en: 'Friday' }),
];

export const RELATIVE_DAYS = [
  { fa: 'دیروز', tr: 'dīrūz', en: 'yesterday' },
  { fa: 'امروز', tr: 'emrūz', en: 'today' },
  { fa: 'فردا', tr: 'fardā', en: 'tomorrow' },
  { fa: 'دیشب', tr: 'dīshab', en: 'last night' },
  { fa: 'امشب', tr: 'emshab', en: 'tonight' },
  { fa: 'صبح', tr: 'sobh', en: 'morning' },
  { fa: 'شب', tr: 'shab', en: 'night, evening' },
];

// How people say the time out loud.
export const TIME_PHRASES = [
  { fa: 'ساعت چنده؟', tr: "sā'at chandeh?", en: 'What time is it?' },
  { fa: 'ساعت سه‌ست', tr: "sā'at sehst", en: 'It’s three o’clock' },
  { fa: 'سه و نیم', tr: 'seh o nīm', en: 'half past three' },
  { fa: 'سه و ربع', tr: "seh o rob'", en: 'quarter past three' },
  { fa: 'یه ربع به چهار', tr: "yeh rob' beh chahār", en: 'quarter to four' },
  { fa: 'پنج و ده دقیقه', tr: 'panj o dah daghīgheh', en: 'ten past five' },
];
