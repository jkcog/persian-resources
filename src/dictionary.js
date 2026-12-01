// Inline dictionary quick-search, backed directly by persian-core's
// lexicon - the same data loghat will use. Search is intentionally dumb
// (substring match over three fields) since the lexicon is only ~615
// entries; no fuzzy-matching library is worth the weight here.
import { all, toAscii } from 'persian-core';

function foldAscii(s) {
  return s.normalize('NFC').toLowerCase();
}

// Build the search index once. Each entry is matched against:
// - its Persian spelling, as-is (script search doesn't need folding)
// - its canonical macron romanization, lowercased (e.g. "khāneh")
// - the same romanization flattened to plain ASCII (e.g. "khaneh") - this
//   is what lets a search for "khooneh" or "ketab" find a result typed
//   without macrons
// - its English gloss, lowercased
let index;
function getIndex() {
  if (!index) {
    index = all().map((entry) => ({
      entry,
      persian: entry.persian,
      canonicalLower: foldAscii(entry.canonical),
      asciiLower: foldAscii(toAscii(entry.canonical)),
      glossLower: foldAscii(entry.gloss),
    }));
  }
  return index;
}

/**
 * Searches the lexicon by Persian script, romanization (macron or plain
 * ASCII) or English gloss. Returns up to `limit` entries, exact-match
 * entries first.
 */
export function searchDictionary(query, limit = 6) {
  const q = query.trim();
  if (!q) return [];
  const qLower = foldAscii(q);
  const results = [];
  for (const row of getIndex()) {
    const exact =
      row.persian === q || row.canonicalLower === qLower || row.asciiLower === qLower;
    const partial =
      row.persian.includes(q) ||
      row.canonicalLower.includes(qLower) ||
      row.asciiLower.includes(qLower) ||
      row.glossLower.includes(qLower);
    if (exact || partial) results.push({ ...row.entry, _exact: exact });
  }
  results.sort((a, b) => Number(b._exact) - Number(a._exact));
  return results.slice(0, limit);
}

export function dictionarySize() {
  return all().length;
}
