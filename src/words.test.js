import { existsSync } from 'node:fs';
import { all, lookup } from 'persian-core';
import { PAIRS } from './about-page.data.js';
import { describe, expect, it } from 'vitest';
import { RELATIVE_DAYS, TIME_PHRASES, WEEKDAYS } from './dateVocab.js';
import { PERSIAN_NUMBERS } from './numbers.js';
import { dotless, plain } from './phrase.js';
import { fold, search } from './search.js';
import { clipName } from './say.js';
import { SOUNDS } from './sound-list.js';

const first = (q) => search(q)[0]?.canonical;

describe('search', () => {
  it('finds a word however it is typed', () => {
    for (const q of ['khūneh', 'khuneh', 'khooneh', 'khune', 'خونه']) expect(first(q), q).toBe('khūneh');
    expect(first('qalb')).toBe('ghalb');
    expect(first("so'al")).toBe("so'āl");
  });

  it('puts the exact meaning first', () => {
    expect(['khāneh', 'khūneh']).toContain(first('house'));
    expect(first('water')).toBe('āb');
    expect(first('good')).toBe('khūb');
  });

  it('gives nothing for nothing', () => {
    expect(search('  ')).toEqual([]);
    expect(search('zzzz')).toEqual([]);
    expect(fold('')).toBe('');
  });
});

describe('spelling', () => {
  it('matches persian-core for every word it has', () => {
    const says = [
      ...PERSIAN_NUMBERS.map((x) => [x.fa, x.tr.replaceAll('-', ' ')]),
      ...[...WEEKDAYS, ...RELATIVE_DAYS, ...TIME_PHRASES].map((x) => [x.fa, x.tr]),
      ...Object.values(SOUNDS).flat().map((x) => [x[3], x[2]]),
    ];
    for (const [fa, latin] of says) {
      const words = fa.replace('؟', '').split(' ');
      const read = latin.replace('?', '').split(' ');
      expect(read, fa).toHaveLength(words.length);
      words.forEach((w, i) => {
        const known = lookup(w).map((e) => e.canonical);
        if (known.length) expect(known, `${w} in ${fa}`).toContain(read[i]);
      });
    }
  });

  it('takes the dots off without changing the length', () => {
    expect([...dotless]).toHaveLength([...plain].length);
    expect(dotless).not.toMatch(/[بپتثنزخفقی]/);
  });
});

describe('sound', () => {
  it('has a recording for everything with a Listen button', () => {
    const says = [
      'mīkhām fārsī harf bezanam',
      ...all().map((e) => e.canonical),
      ...[...PERSIAN_NUMBERS, ...WEEKDAYS, ...RELATIVE_DAYS, ...TIME_PHRASES].map((x) => x.tr),
      ...Object.values(SOUNDS).flat().map((x) => x[2]),
      ...PAIRS.flatMap((x) => [x[2], x[4]]),
    ];
    expect(says.filter((x) => !existsSync(`public/audio/${clipName(x)}.mp3`))).toEqual([]);
  });
});
