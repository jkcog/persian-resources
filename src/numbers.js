// Persian cardinal numbers 0-100, generated rather than typed out by hand
// (less room for a stray typo across 101 entries). Spellings and
// romanizations for 0-10 and 100 match persian-core's seed lexicon exactly
// (see persian-core/src/lexicon/seed.json); 11-19 and the tens are not in
// the lexicon yet, so they're written here in the same macron scheme
// (ā/ī/ū) persian-core uses, for consistency.

const ONES = [
  { fa: 'صفر', tr: 'sefr', en: 'zero' },
  { fa: 'یک', tr: 'yek', en: 'one' },
  { fa: 'دو', tr: 'do', en: 'two' },
  { fa: 'سه', tr: 'seh', en: 'three' },
  { fa: 'چهار', tr: 'chahār', en: 'four' },
  { fa: 'پنج', tr: 'panj', en: 'five' },
  { fa: 'شش', tr: 'shesh', en: 'six' },
  { fa: 'هفت', tr: 'haft', en: 'seven' },
  { fa: 'هشت', tr: 'hasht', en: 'eight' },
  { fa: 'نه', tr: 'noh', en: 'nine' },
];

// Index 0 unused; TEENS[i] is the word for (10 + i), i = 0..9.
const TEENS = [
  { fa: 'ده', tr: 'dah', en: 'ten' },
  { fa: 'یازده', tr: 'yāzdah', en: 'eleven' },
  { fa: 'دوازده', tr: 'davāzdah', en: 'twelve' },
  { fa: 'سیزده', tr: 'sīzdah', en: 'thirteen' },
  { fa: 'چهارده', tr: 'chahārdah', en: 'fourteen' },
  { fa: 'پانزده', tr: 'pānzdah', en: 'fifteen' },
  { fa: 'شانزده', tr: 'shānzdah', en: 'sixteen' },
  { fa: 'هفده', tr: 'hefdah', en: 'seventeen' },
  { fa: 'هجده', tr: 'hejdah', en: 'eighteen' },
  { fa: 'نوزده', tr: 'nūzdah', en: 'nineteen' },
];

// TENS[i] is the word for (10 * i), i = 2..9 (TENS[1] would duplicate dah).
const TENS = {
  2: { fa: 'بیست', tr: 'bīst', en: 'twenty' },
  3: { fa: 'سی', tr: 'sī', en: 'thirty' },
  4: { fa: 'چهل', tr: 'chehel', en: 'forty' },
  5: { fa: 'پنجاه', tr: 'panjāh', en: 'fifty' },
  6: { fa: 'شصت', tr: 'shast', en: 'sixty' },
  7: { fa: 'هفتاد', tr: 'haftād', en: 'seventy' },
  8: { fa: 'هشتاد', tr: 'hashtād', en: 'eighty' },
  9: { fa: 'نود', tr: 'navad', en: 'ninety' },
};

const HUNDRED = { fa: 'صد', tr: 'sad', en: 'one hundred' };

function wordFor(n) {
  if (n === 100) return HUNDRED;
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  if (ones === 0) return TENS[tens];
  // Compound numbers join with "و" ("and"), elided to "-o-" in speech even
  // in formal counting - e.g. 21 = "بیست و یک" / bīst-o-yek.
  return {
    fa: `${TENS[tens].fa} و ${ONES[ones].fa}`,
    tr: `${TENS[tens].tr}-o-${ONES[ones].tr}`,
    en: `${TENS[tens].en}-${ONES[ones].en}`,
  };
}

/** [{ n, fa, tr, en }, ...] for every integer 0..100. */
export const PERSIAN_NUMBERS = Array.from({ length: 101 }, (_, n) => ({
  n,
  ...wordFor(n),
}));

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Renders an integer (or numeric string) using Persian-script digits, e.g. 1403 -> "۱۴۰۳". */
export function toPersianDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);
}
