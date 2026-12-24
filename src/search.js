import { all, normalizeKey } from 'persian-core';

// However someone types a word, it folds to the same plain letters: khūneh,
// khuneh, khooneh and khune all become khune.
export const fold = (latin) =>
  latin
    .toLowerCase()
    .replace(/ā|aa/g, 'a')
    .replace(/ī|ee|ii/g, 'i')
    .replace(/ū|oo|uu/g, 'u')
    .replace(/q/g, 'gh')
    .replace(/eh(?![a-z])/g, 'e')
    .replace(/[\s'’-]/g, '');

const ENTRIES = all().map((e) => ({
  ...e,
  key: normalizeKey(e.persian),
  plain: fold(e.canonical),
  meanings: e.gloss.toLowerCase().split(/[/,;()]|\bor\b/).map((m) => m.trim().replace(/^(to|a|an|the|i|it's|it is) /, '')).filter(Boolean),
}));

// Lower is better. A whole match beats the start of a word, which beats the middle.
function rank(entry, text) {
  if (/[\u0600-\u06ff]/.test(text)) {
    const key = normalizeKey(text);
    return entry.key === key ? 0 : entry.key.startsWith(key) ? 2 : entry.key.includes(key) ? 4 : null;
  }
  const word = text.toLowerCase();
  const plain = fold(text);
  if (entry.meanings.includes(word)) return 0;
  if (entry.plain === plain) return 1;
  if (entry.gloss.toLowerCase().split(/[^a-z']+/).includes(word)) return 2;
  if (plain.length > 1 && entry.plain.startsWith(plain)) return 3;
  if (word.length > 2 && entry.gloss.toLowerCase().includes(word)) return 4;
  if (plain.length > 2 && entry.plain.includes(plain)) return 5;
  return null;
}

export function search(query, limit = 40) {
  const text = query.trim();
  if (!text) return [];
  return ENTRIES.map((e) => [rank(e, text), e])
    .filter(([r]) => r !== null)
    .sort(([a, x], [b, y]) => a - b || x.canonical.length - y.canonical.length)
    .slice(0, limit)
    .map(([, e]) => e);
}

export const total = ENTRIES.length;
