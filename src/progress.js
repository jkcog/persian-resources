// Reads how far the learner has got in each tool. Every tool is served from
// jkcog.github.io, so they share one browser storage and this page can read it.
// Anything missing, damaged or blocked counts as not started.

function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

export const LESSONS = 12;
const count = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : null);

/** { [lessonId]: { at, missed, total } } */
const lessonsDone = () => Object.keys(read('hb_done')).filter((id) => /^l\d\d$/.test(id)).length;

export function readAll() {
  const lessons = lessonsDone();
  const topics = Object.values(read('dastur_progress')).filter((t) => t?.mastered).length;
  const written = Object.values(read('benevis_progress')).filter((t) => t?.mastered).length;
  const words = Object.values(read('noghteh_mastery')).filter((level) => level > 0).length;
  return {
    lessons,
    harfBezan: lessons ? `${lessons} of ${LESSONS} lessons done` : null,
    noghteh: count(words, 'word learned', 'words learned'),
    benevis: count(written, 'letter or word mastered', 'letters and words mastered'),
    dastur: count(topics, 'topic mastered', 'topics mastered'),
  };
}

/** What the big button offers. Speaking comes first, then reading, then writing. */
export function nextUp({ lessons, noghteh, benevis }) {
  if (lessons === 0) return { label: 'Say your first sentence', url: 'https://jkcog.github.io/harf-bezan/' };
  if (lessons >= 2 && !noghteh) return { label: 'Next, learn to read it', url: 'https://jkcog.github.io/noghteh/' };
  if (lessons < LESSONS) return { label: `Go on to lesson ${lessons + 1}`, url: 'https://jkcog.github.io/harf-bezan/' };
  if (!benevis) return { label: 'Next, write it', url: 'https://jkcog.github.io/benevis/' };
  return { label: 'Next, hear it on YouTube', url: 'https://jkcog.github.io/finglish-subs/' };
}
