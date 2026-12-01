import { describe, it, expect } from 'vitest';
import { toJalaali, toGregorian, isLeapJalaaliYear, jalaaliMonthLength } from './jalaali.js';

describe('toJalaali', () => {
  it('converts Nowruz 1358 (the 1979 Iranian revolution year)', () => {
    expect(toJalaali(1979, 3, 21)).toEqual({ jy: 1358, jm: 1, jd: 1 });
  });

  it('converts the day before Nowruz 1358', () => {
    expect(toJalaali(1979, 3, 20)).toEqual({ jy: 1357, jm: 12, jd: 29 });
  });

  it('converts Nowruz 1403 (a recent, well-documented leap year)', () => {
    expect(toJalaali(2024, 3, 20)).toEqual({ jy: 1403, jm: 1, jd: 1 });
  });

  it("converts today's reference date (2026-11-30)", () => {
    expect(toJalaali(2026, 11, 30)).toEqual({ jy: 1405, jm: 9, jd: 9 });
  });

  it('converts the Unix epoch', () => {
    expect(toJalaali(1970, 1, 1)).toEqual({ jy: 1348, jm: 10, jd: 11 });
  });
});

describe('toGregorian', () => {
  it('is the exact inverse of toJalaali for Nowruz 1403', () => {
    expect(toGregorian(1403, 1, 1)).toEqual({ gy: 2024, gm: 3, gd: 20 });
  });

  it('is the exact inverse of toJalaali for the 1979 revolution date', () => {
    expect(toGregorian(1358, 1, 1)).toEqual({ gy: 1979, gm: 3, gd: 21 });
  });

  it('round-trips a large sample of dates through both directions', () => {
    for (let y = 1300; y <= 1420; y += 7) {
      for (const [gm, gd] of [[1, 15], [6, 30], [9, 9], [12, 31]]) {
        const { jy, jm, jd } = toJalaali(y, gm, gd);
        const back = toGregorian(jy, jm, jd);
        expect(back).toEqual({ gy: y, gm, gd });
      }
    }
  });
});

describe('leap years and month lengths', () => {
  it('flags 1403 as a Jalaali leap year (its Esfand has 30 days)', () => {
    expect(isLeapJalaaliYear(1403)).toBe(true);
    expect(jalaaliMonthLength(1403, 12)).toBe(30);
  });

  it('flags 1404 as a common year (its Esfand has 29 days)', () => {
    expect(isLeapJalaaliYear(1404)).toBe(false);
    expect(jalaaliMonthLength(1404, 12)).toBe(29);
  });

  it('gives the first six months 31 days and the next five 30 days', () => {
    expect(jalaaliMonthLength(1402, 1)).toBe(31);
    expect(jalaaliMonthLength(1402, 6)).toBe(31);
    expect(jalaaliMonthLength(1402, 7)).toBe(30);
    expect(jalaaliMonthLength(1402, 11)).toBe(30);
  });
});
