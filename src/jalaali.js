// Gregorian <-> Jalaali (Solar Hijri) calendar conversion.
//
// Implements the algorithm described by Kazimierz M. Borkowski in
// "The Jalali Calendar" (1984, refined by Roozbeh Pournader / Mohammad
// Toossi), which is what libraries such as jalaali-js are also built on.
// It computes the Jalaali leap-year pattern from a 2820-year grand cycle
// (composed of 29- and 33-year sub-cycles) rather than a fixed 4- or
// 33-year rule, which is what makes it accurate arbitrarily far from the
// present. Pure JS, no dependencies, no network calls.
//
// Reference dates double-checked by hand against the Afghan/Iranian
// calendar (see jalaali.test.js for the actual assertions):
//   1979-02-19 (Gregorian) == 1357-11-30 (Jalaali) -- day before Nowruz 1358
//   1979-03-21 (Gregorian) == 1358-01-01 (Jalaali) -- Nowruz 1358
//   2024-03-20 (Gregorian) == 1403-01-01 (Jalaali) -- Nowruz 1403
//   2026-11-30 (Gregorian) == 1405-09-09 (Jalaali)

const BREAKS = [
  -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097,
  2192, 2262, 2324, 2394, 2456, 3178,
];

function div(a, b) {
  return ~~(a / b);
}

function mod(a, b) {
  return a - ~~(a / b) * b;
}

/** Number of leap days added before (Jalaali) year `jy`, plus break info. */
function jalCal(jy) {
  const breaksLength = BREAKS.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = BREAKS[0];
  if (jy < jp || jy >= BREAKS[breaksLength - 1]) {
    throw new Error(`Jalaali year ${jy} is out of the supported range.`);
  }

  let jump = 0;
  let leap;
  let n;
  let i;
  for (i = 1; i < breaksLength; i += 1) {
    const jm = BREAKS[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  n = jy - jp;

  leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;

  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;

  if (jump - n < 6) n = n - jump + div(jump, 33) * 33;
  leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;

  return { leap, gy, march };
}

function g2d(gy, gm, gd) {
  let d =
    div((gy + div(gm - 8, 6) + 100100) * 1461, 4) +
    div(153 * mod(gm + 9, 12) + 2, 5) +
    gd -
    34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}

function d2g(jdn) {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { gy, gm, gd };
}

function jalIsLeap(jy) {
  return jalCal(jy).leap === 0;
}

/** Julian day number of Farvardin 1 (Nowruz) of Jalaali year jy. */
function jalCalToJdn(jy) {
  const r = jalCal(jy);
  return g2d(r.gy, 3, r.march);
}

/**
 * Converts a Gregorian date (proleptic Gregorian, astronomical year
 * numbering) to its Jalaali (Solar Hijri) equivalent.
 * @returns {{ jy: number, jm: number, jd: number }}
 */
export function toJalaali(gy, gm, gd) {
  return d2j(g2d(gy, gm, gd));
}

// jdn -> Jalaali date. gy (the Gregorian year containing jdn) tells us
// which Jalaali year's Nowruz (jdn1f) to measure from; if jdn falls before
// that Nowruz, it actually belongs to the *previous* Jalaali year, handled
// by the k < 0 branch (Esfand of the harder-to-reach leap case included).
function d2j(jdn) {
  const gy = d2g(jdn).gy;
  let jy = gy - 621;
  const r = jalCal(jy);
  const jdn1f = g2d(gy, 3, r.march);
  let k = jdn - jdn1f;
  let jm;
  let jd;
  if (k >= 0) {
    if (k <= 185) {
      jm = 1 + div(k, 31);
      jd = mod(k, 31) + 1;
      return { jy, jm, jd };
    }
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }
  jm = 7 + div(k, 30);
  jd = mod(k, 30) + 1;
  return { jy, jm, jd };
}

/**
 * Converts a Jalaali (Solar Hijri) date to its Gregorian equivalent.
 * @returns {{ gy: number, gm: number, gd: number }}
 */
export function toGregorian(jy, jm, jd) {
  const jdn = jalCalToJdn(jy) + 31 * (jm - 1) - div(jm, 7) * (jm - 7) + jd - 1;
  return d2g(jdn);
}

export function jalaaliMonthLength(jy, jm) {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return jalIsLeap(jy) ? 30 : 29;
}

export const isLeapJalaaliYear = jalIsLeap;

export const JALAALI_MONTH_NAMES = [
  { fa: 'فروردین', romanized: 'Farvardīn' },
  { fa: 'اردیبهشت', romanized: 'Ordībehesht' },
  { fa: 'خرداد', romanized: 'Khordād' },
  { fa: 'تیر', romanized: 'Tīr' },
  { fa: 'مرداد', romanized: 'Mordād' },
  { fa: 'شهریور', romanized: 'Shahrīvar' },
  { fa: 'مهر', romanized: 'Mehr' },
  { fa: 'آبان', romanized: 'Ābān' },
  { fa: 'آذر', romanized: 'Āzar' },
  { fa: 'دی', romanized: 'Dey' },
  { fa: 'بهمن', romanized: 'Bahman' },
  { fa: 'اسفند', romanized: 'Esfand' },
];
