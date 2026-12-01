import { describe, it, expect } from 'vitest';
import { searchDictionary, dictionarySize } from './dictionary.js';

describe('searchDictionary', () => {
  it('reports the real lexicon size (persian-core has 616 seed entries)', () => {
    expect(dictionarySize()).toBeGreaterThan(600);
  });

  it('finds a word by exact Persian script', () => {
    const results = searchDictionary('آب');
    expect(results.some((r) => r.gloss === 'water')).toBe(true);
  });

  it('finds a word by macron romanization', () => {
    const results = searchDictionary('khāneh');
    expect(results.some((r) => r.gloss?.toLowerCase().includes('house'))).toBe(true);
  });

  it('finds a word by plain-ASCII romanization (no macrons typed)', () => {
    const results = searchDictionary('khaneh');
    expect(results.some((r) => r.canonical === 'khāneh')).toBe(true);
  });

  it('finds a word by English gloss substring', () => {
    const results = searchDictionary('water');
    expect(results.some((r) => r.persian === 'آب')).toBe(true);
  });

  it('returns an empty array for an empty query', () => {
    expect(searchDictionary('')).toEqual([]);
    expect(searchDictionary('   ')).toEqual([]);
  });

  it('respects the limit', () => {
    expect(searchDictionary('a', 3).length).toBeLessThanOrEqual(3);
  });

  it('ranks exact matches first', () => {
    const results = searchDictionary('do', 10);
    expect(results[0].canonical).toBe('do');
  });
});
