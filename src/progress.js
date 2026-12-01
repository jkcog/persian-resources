// Reads each sibling app's own localStorage key to show real progress on
// this page. This only works because every jkcog.github.io/* app shares
// one browser origin, so jkcog.github.io/persian-resources/ can read
// jkcog.github.io/noghteh/'s localStorage directly, same as any two pages
// on the same origin - no API, no iframe, no postMessage.
//
// loghat, dastur and benevis are still private repos as this is written,
// so they are not live at that origin yet and their keys will simply be
// absent. Every reader below is wrapped so a missing or malformed key - or
// localStorage being unavailable at all (e.g. a locked-down browser) -
// degrades to `{ available: false }` instead of throwing. Callers show a
// neutral "not started yet" state for that case rather than an error.

function readJSON(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function readNumber(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return undefined;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : undefined;
  } catch {
    return undefined;
  }
}

const NOGHTEH_TOTAL_WORDS = 276;
const HARF_BEZAN_TOTAL_LESSONS = 6;
const DASTUR_TOTAL_TOPICS = 10;

/** { [word]: masteryLevel } - key count is words practiced out of 276. */
export function getNoghtehProgress() {
  const mastery = readJSON('noghteh_mastery');
  const streak = readNumber('noghteh_streak');
  if (!mastery || typeof mastery !== 'object') return { available: false };
  const practiced = Object.keys(mastery).length;
  return {
    available: true,
    practiced,
    total: NOGHTEH_TOTAL_WORDS,
    streak: streak ?? 0,
    label: `${practiced}/${NOGHTEH_TOTAL_WORDS} words practiced`,
  };
}

/** { [lessonId]: { at, missed, total } } - key count is lessons completed. */
export function getHarfBezanProgress() {
  const done = readJSON('hb_done');
  if (!done || typeof done !== 'object') return { available: false };
  const completed = Object.keys(done).length;
  return {
    available: true,
    completed,
    total: HARF_BEZAN_TOTAL_LESSONS,
    label: `${completed}/${HARF_BEZAN_TOTAL_LESSONS} lessons done`,
  };
}

/** { [topicId]: { attempted, correct, mastered } } - count mastered: true. */
export function getDasturProgress() {
  const progress = readJSON('dastur_progress');
  if (!progress || typeof progress !== 'object') return { available: false };
  const mastered = Object.values(progress).filter((t) => t && t.mastered).length;
  return {
    available: true,
    mastered,
    total: DASTUR_TOTAL_TOPICS,
    label: `${mastered}/${DASTUR_TOTAL_TOPICS} topics mastered`,
  };
}

/** { [itemId]: { attempts, bestScore, mastered } } - count mastered: true. */
export function getBenevisProgress() {
  const progress = readJSON('benevis_progress');
  if (!progress || typeof progress !== 'object') return { available: false };
  const items = Object.values(progress);
  const mastered = items.filter((i) => i && i.mastered).length;
  return {
    available: true,
    mastered,
    attempted: items.length,
    label: `${mastered}/${items.length || '?'} items mastered`,
  };
}

/** Array of favorited lexicon keys/ids. */
export function getLoghatFavorites() {
  const favorites = readJSON('loghat_favorites');
  if (!Array.isArray(favorites)) return { available: false };
  return {
    available: true,
    count: favorites.length,
    label: `${favorites.length} word${favorites.length === 1 ? '' : 's'} saved`,
  };
}
