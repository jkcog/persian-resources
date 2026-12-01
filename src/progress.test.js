import { describe, it, expect, beforeEach } from 'vitest';
import {
  getNoghtehProgress,
  getHarfBezanProgress,
  getDasturProgress,
  getBenevisProgress,
  getLoghatFavorites,
} from './progress.js';

// A minimal in-memory localStorage stand-in - this file runs in Vitest's
// plain "node" environment (no jsdom), and these functions must work with
// whatever localStorage the real browser gives them, not a Storage class.
function installFakeLocalStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
}

describe('progress readers', () => {
  beforeEach(() => {
    delete globalThis.localStorage;
  });

  it('degrades gracefully when localStorage throws (e.g. locked-down browser)', () => {
    globalThis.localStorage = {
      getItem() {
        throw new Error('blocked');
      },
    };
    expect(getNoghtehProgress()).toEqual({ available: false });
    expect(getHarfBezanProgress()).toEqual({ available: false });
    expect(getDasturProgress()).toEqual({ available: false });
    expect(getBenevisProgress()).toEqual({ available: false });
    expect(getLoghatFavorites()).toEqual({ available: false });
  });

  it('degrades gracefully when localStorage is entirely absent', () => {
    // No globalThis.localStorage at all - simulates running before the
    // sibling app is live, same effect as noghteh/loghat/etc. not existing
    // at this origin yet.
    expect(getNoghtehProgress()).toEqual({ available: false });
    expect(getLoghatFavorites()).toEqual({ available: false });
  });

  it('degrades gracefully on malformed JSON', () => {
    installFakeLocalStorage({ noghteh_mastery: '{not json', hb_done: 'null' });
    expect(getNoghtehProgress()).toEqual({ available: false });
    expect(getHarfBezanProgress()).toEqual({ available: false });
  });

  it('reads real noghteh progress (key count out of 276)', () => {
    installFakeLocalStorage({
      noghteh_mastery: JSON.stringify({ āb: 3, ātash: 1 }),
      noghteh_streak: '4',
    });
    expect(getNoghtehProgress()).toMatchObject({
      available: true,
      practiced: 2,
      total: 276,
      streak: 4,
    });
  });

  it('reads real harf-bezan progress (key count out of 6 lessons)', () => {
    installFakeLocalStorage({
      hb_done: JSON.stringify({ l1: { at: 1, missed: 0, total: 5 } }),
    });
    expect(getHarfBezanProgress()).toMatchObject({ available: true, completed: 1, total: 6 });
  });

  it('reads real dastur progress (counts only mastered: true topics)', () => {
    installFakeLocalStorage({
      dastur_progress: JSON.stringify({
        ezafe: { attempted: 5, correct: 5, mastered: true },
        negation: { attempted: 2, correct: 1, mastered: false },
      }),
    });
    expect(getDasturProgress()).toMatchObject({ available: true, mastered: 1, total: 10 });
  });

  it('reads real benevis progress (counts only mastered: true items)', () => {
    installFakeLocalStorage({
      benevis_progress: JSON.stringify({
        alef: { attempts: 3, bestScore: 90, mastered: true },
        be: { attempts: 1, bestScore: 40, mastered: false },
      }),
    });
    expect(getBenevisProgress()).toMatchObject({ available: true, mastered: 1, attempted: 2 });
  });

  it('reads real loghat favorites', () => {
    installFakeLocalStorage({ loghat_favorites: JSON.stringify(['āb', 'ātash']) });
    expect(getLoghatFavorites()).toMatchObject({ available: true, count: 2 });
  });
});
