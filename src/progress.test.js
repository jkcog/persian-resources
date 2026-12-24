import { beforeEach, describe, expect, it } from 'vitest';
import { nextUp, readAll } from './progress.js';

const saved = (data) => {
  globalThis.localStorage = { getItem: (k) => data[k] ?? null };
};
const json = JSON.stringify;

describe('reading progress', () => {
  beforeEach(() => saved({}));

  it('counts nothing as not started', () => {
    expect(readAll()).toEqual({ lessons: 0, harfBezan: null, noghteh: null, benevis: null, dastur: null });
  });

  it('survives damaged data and blocked storage', () => {
    saved({ hb_done: '{oops', noghteh_mastery: '[1,2]', dastur_progress: 'null' });
    expect(readAll().lessons).toBe(0);
    globalThis.localStorage = { getItem() { throw new Error('blocked'); } };
    expect(readAll().harfBezan).toBeNull();
  });

  it('counts only what was finished', () => {
    saved({
      hb_done: json({ l01: {}, l02: {}, review: {} }),
      noghteh_mastery: json({ 1: 2, 2: 0, 3: 1 }),
      benevis_progress: json({ a: { mastered: true }, b: { mastered: false } }),
      dastur_progress: json({ nouns: { mastered: true }, past: null }),
    });
    expect(readAll()).toEqual({
      lessons: 2,
      harfBezan: '2 of 12 lessons done',
      noghteh: '2 words learned',
      benevis: '1 letter or word mastered',
      dastur: '1 topic mastered',
    });
  });
});

describe('what comes next', () => {
  const at = (over) => nextUp({ lessons: 0, noghteh: null, benevis: null, ...over }).label;
  it('starts with speaking, then brings in reading, writing and real people', () => {
    expect(at({})).toBe('Say your first sentence');
    expect(at({ lessons: 1 })).toBe('Go on to lesson 2');
    expect(at({ lessons: 2 })).toBe('Next, learn to read it');
    expect(at({ lessons: 2, noghteh: '1 word learned' })).toBe('Go on to lesson 3');
    expect(at({ lessons: 12, noghteh: 'x' })).toBe('Next, write it');
    expect(at({ lessons: 12, noghteh: 'x', benevis: 'x' })).toBe('Next, hear it on YouTube');
  });
});
