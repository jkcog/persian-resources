import { describe, it, expect } from 'vitest';
import { PERSIAN_NUMBERS, toPersianDigits } from './numbers.js';

describe('PERSIAN_NUMBERS', () => {
  it('covers every integer from 0 to 100 once, in order', () => {
    expect(PERSIAN_NUMBERS).toHaveLength(101);
    PERSIAN_NUMBERS.forEach((entry, i) => expect(entry.n).toBe(i));
  });

  it('matches persian-core for the simple numbers it also defines', () => {
    expect(PERSIAN_NUMBERS[0]).toMatchObject({ fa: 'صفر', tr: 'sefr' });
    expect(PERSIAN_NUMBERS[1]).toMatchObject({ fa: 'یک', tr: 'yek' });
    expect(PERSIAN_NUMBERS[5]).toMatchObject({ fa: 'پنج', tr: 'panj' });
    expect(PERSIAN_NUMBERS[100]).toMatchObject({ fa: 'صد', tr: 'sad' });
  });

  it('builds compound numbers with the tens word, "و", then the ones word', () => {
    expect(PERSIAN_NUMBERS[21]).toMatchObject({ fa: 'بیست و یک', tr: 'bīst-o-yek' });
    expect(PERSIAN_NUMBERS[99]).toMatchObject({ fa: 'نود و نه', tr: 'navad-o-noh' });
  });

  it('uses the bare tens word for exact multiples of ten', () => {
    expect(PERSIAN_NUMBERS[20]).toMatchObject({ fa: 'بیست', tr: 'bīst' });
    expect(PERSIAN_NUMBERS[90]).toMatchObject({ fa: 'نود', tr: 'navad' });
  });
});

describe('toPersianDigits', () => {
  it('maps each Latin digit to its Persian-script equivalent', () => {
    expect(toPersianDigits(0)).toBe('۰');
    expect(toPersianDigits(1403)).toBe('۱۴۰۳');
    expect(toPersianDigits('09')).toBe('۰۹');
  });

  it('leaves non-digit characters untouched', () => {
    expect(toPersianDigits('1403-09-09')).toBe('۱۴۰۳-۰۹-۰۹');
  });
});
