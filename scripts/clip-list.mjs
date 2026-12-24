// Lists the recordings this site needs, for persian-core's voice to read.
//
//   node scripts/clip-list.mjs > clips.json
//   python ../persian-core/voice/speak.py --list clips.json public/audio/
import { all } from 'persian-core';
import { PAIRS } from '../src/about-page.data.js';
import { RELATIVE_DAYS, TIME_PHRASES, WEEKDAYS } from '../src/dateVocab.js';
import { PERSIAN_NUMBERS } from '../src/numbers.js';
import { clipName } from '../src/say.js';
import { SOUNDS } from '../src/sound-list.js';

const clips = new Map();
const add = (fa, latin, extra = {}) => {
  const id = clipName(latin);
  if (!clips.has(id)) clips.set(id, { id, fa, say: latin, ...extra });
};

// persian-core knows a verb's pieces, which is what the stress depends on.
for (const e of all()) {
  const [front, ...rest] = e.parts ?? [];
  const byFront = ['prefix', 'neg'].includes(front?.role);
  const say = front?.role === 'stem' && rest.length ? `${front.fin}-${rest.map((p) => p.fin).join('')}` : e.canonical;
  add(e.persian, e.canonical, { say, ...(byFront ? { verbs: [e.canonical] } : {}) });
}
add('می‌خوام فارسی حرف بزنم', 'mīkhām fārsī harf bezanam', { verbs: ['bezanam'] });
for (const x of PERSIAN_NUMBERS) add(x.fa, x.tr, { say: x.tr.replaceAll('-', ' ') });
for (const x of [...WEEKDAYS, ...RELATIVE_DAYS, ...TIME_PHRASES]) add(x.fa, x.tr);
for (const [, , latin, fa] of Object.values(SOUNDS).flat()) add(fa, latin);
for (const [, w, wl, s, sl] of PAIRS) { add(w, wl); add(s, sl); }

console.log(JSON.stringify([...clips.values()], null, 1));
