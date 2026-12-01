import './style.css';
import { searchDictionary, dictionarySize } from './dictionary.js';
import {
  getNoghtehProgress,
  getBenevisProgress,
  getDasturProgress,
  getHarfBezanProgress,
  getLoghatFavorites,
} from './progress.js';

// ---------- learning path ----------

const PATH = [
  {
    fa: 'نقطه',
    name: 'Noghteh',
    kind: 'Web app',
    live: 'https://jkcog.github.io/noghteh/',
    source: 'https://github.com/jkcog/noghteh',
    desc: 'Start here: learn to read the alphabet. Persian letters share base shapes and differ only by their dots — Noghteh shows a word\'s letter skeletons and you place the right dots on each one, across ~276 everyday words and all four contextual letter forms.',
    progress() {
      const p = getNoghtehProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: 'بنویس',
    name: 'Benevis',
    kind: 'Web app',
    live: 'https://jkcog.github.io/benevis/',
    source: 'https://github.com/jkcog/benevis',
    desc: 'Then learn to produce it: practice handwriting and typing. Benevis is the production complement to Noghteh\'s recognition — joining letters by hand and on the keyboard until it\'s automatic.',
    progress() {
      const p = getBenevisProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: 'دستور',
    name: 'Dastur',
    kind: 'Web app',
    live: 'https://jkcog.github.io/dastur/',
    source: 'https://github.com/jkcog/dastur',
    desc: 'Learn the formal, written grammar: ezāfe, conjugation tables, negation, comparatives. This is the register you\'ll read in books, news and signs — the formal counterpart to Harf Bezan\'s colloquial focus below.',
    progress() {
      const p = getDasturProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: 'حرف بزن',
    name: 'Harf Bezan',
    kind: 'Web app',
    live: 'https://jkcog.github.io/harf-bezan/',
    source: 'https://github.com/jkcog/harf-bezan',
    desc: 'Learn to speak the way people actually talk. Colloquial Persian drops and contracts sounds the formal grammar above doesn\'t — six lessons build spoken sentences from recurring pieces instead of vocabulary lists.',
    progress() {
      const p = getHarfBezanProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: null,
    name: 'Finglish Subs',
    kind: 'Chrome extension',
    live: 'https://jkcog.github.io/finglish-subs/',
    source: 'https://github.com/jkcog/finglish-subs',
    store: 'https://chromewebstore.google.com/detail/gbajokfmmefepepjkonnedafbdmbnemc',
    desc: 'Immerse: watch Persian YouTube with Finglish (Latin-letter) subtitles over the native captions. Tap any word for its meaning and save it to spaced-repetition flashcards.',
    isExtension: true,
  },
  {
    fa: 'لغت',
    name: 'Loghat',
    kind: 'Web app',
    live: 'https://jkcog.github.io/loghat/',
    source: 'https://github.com/jkcog/loghat',
    desc: 'Useful at every stage: a Persian↔English dictionary searchable by script, romanization or gloss, powered by the same persian-core lexicon as the quick search below.',
    progress() {
      const p = getLoghatFavorites();
      return p.available ? { text: p.label, kind: 'store' } : { text: 'Reference tool — no progress to track', kind: 'none' };
    },
  },
];

function renderPathCard(app) {
  const el = document.createElement('div');
  el.className = 'path-card';

  const title = document.createElement('h3');
  if (app.fa) {
    const fa = document.createElement('span');
    fa.className = 'fa';
    fa.textContent = app.fa;
    title.appendChild(fa);
  }
  title.appendChild(document.createTextNode(` ${app.name} `));
  const kind = document.createElement('span');
  kind.className = 'kind';
  kind.textContent = app.kind;
  title.appendChild(kind);
  el.appendChild(title);

  const desc = document.createElement('p');
  desc.className = 'desc';
  desc.textContent = app.desc;
  el.appendChild(desc);

  const actions = document.createElement('div');
  actions.className = 'actions';

  const cta = document.createElement('a');
  cta.href = app.live;
  cta.textContent = `Open ${app.name} →`;
  cta.className = app.isExtension ? 'cta store' : 'cta';
  actions.appendChild(cta);

  if (app.isExtension) {
    const badge = document.createElement('a');
    badge.href = app.store;
    badge.className = 'source';
    badge.textContent = 'Get it on the Chrome Web Store →';
    actions.appendChild(badge);
  } else {
    const prog = app.progress();
    const badge = document.createElement('span');
    badge.className = `progress ${prog.kind}`;
    badge.textContent = prog.text;
    actions.appendChild(badge);

    const source = document.createElement('a');
    source.href = app.source;
    source.className = 'source';
    source.textContent = 'Source';
    actions.appendChild(source);
  }

  el.appendChild(actions);
  return el;
}

function renderPath() {
  const container = document.getElementById('path-cards');
  if (!container) return;
  PATH.forEach((app) => container.appendChild(renderPathCard(app)));
}

// ---------- dictionary search ----------

function renderDictRow(entry) {
  const row = document.createElement('div');
  row.className = 'dict-row';

  const fa = document.createElement('span');
  fa.className = 'fa';
  fa.textContent = entry.persian;
  row.appendChild(fa);

  const tr = document.createElement('span');
  tr.className = 'tr';
  tr.textContent = entry.canonical;
  row.appendChild(tr);

  const gloss = document.createElement('span');
  gloss.className = 'gloss';
  gloss.textContent = `— ${entry.gloss}`;
  row.appendChild(gloss);

  const reg = document.createElement('span');
  reg.className = 'reg';
  reg.textContent = entry.register;
  row.appendChild(reg);

  return row;
}

function initDictionarySearch() {
  const form = document.getElementById('dict-form');
  const input = document.getElementById('dict-q');
  const results = document.getElementById('dict-results');
  const hint = document.getElementById('dict-hint');
  if (!form || !input || !results) return;

  hint.textContent = `Type a Persian word, a romanization, or an English meaning — searching ${dictionarySize()} lexicon entries.`;

  function runSearch() {
    const q = input.value;
    results.innerHTML = '';
    if (!q.trim()) return;
    const matches = searchDictionary(q, 6);
    if (matches.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'dict-empty';
      empty.textContent = `No matches for "${q}". Try the full dictionary →`;
      results.appendChild(empty);
      return;
    }
    matches.forEach((entry) => results.appendChild(renderDictRow(entry)));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch();
  });
  input.addEventListener('input', runSearch);
}

renderPath();
initDictionarySearch();
