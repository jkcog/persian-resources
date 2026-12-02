import './style.css';
import {
  getNoghtehProgress,
  getBenevisProgress,
  getDasturProgress,
  getHarfBezanProgress,
} from './progress.js';

// ---------- learning path ----------

const PATH = [
  {
    fa: 'حرف بزن',
    seal: 'ح',
    name: 'Harf Bezan',
    kind: 'Web app',
    live: 'https://jkcog.github.io/harf-bezan/',
    source: 'https://github.com/jkcog/harf-bezan',
    desc: 'A good place to start if you just want to speak. Colloquial Persian drops and contracts sounds that formal grammar doesn\'t. Lessons build spoken sentences from recurring pieces instead of vocabulary lists.',
    progress() {
      const p = getHarfBezanProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: 'نقطه',
    seal: 'ن',
    name: 'Noghteh',
    kind: 'Web app',
    live: 'https://jkcog.github.io/noghteh/',
    source: 'https://github.com/jkcog/noghteh',
    desc: 'Learn to read the alphabet. Persian letters share base shapes and differ only by their dots. Noghteh shows a word\'s letter skeletons and you place the right dots on each one, across ~276 everyday words and all four contextual letter forms.',
    progress() {
      const p = getNoghtehProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: 'بنویس',
    seal: 'ب',
    name: 'Benevis',
    kind: 'Web app',
    live: 'https://jkcog.github.io/benevis/',
    source: 'https://github.com/jkcog/benevis',
    desc: 'Learn to produce the script: practice handwriting and typing. Join letters by hand and on the keyboard until it\'s automatic.',
    progress() {
      const p = getBenevisProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: 'دستور',
    seal: 'د',
    name: 'Dastur',
    kind: 'Web app',
    live: 'https://jkcog.github.io/dastur/',
    source: 'https://github.com/jkcog/dastur',
    desc: 'Learn the formal, written grammar: ezāfe, conjugation tables, negation, comparatives. This is the register you\'ll read in books, news and signs.',
    progress() {
      const p = getDasturProgress();
      return p.available ? { text: p.label, kind: 'good' } : { text: 'Not started yet', kind: 'none' };
    },
  },
  {
    fa: null,
    seal: 'ف',
    name: 'Finglish Subs',
    kind: 'Chrome extension',
    live: 'https://jkcog.github.io/finglish-subs/',
    source: 'https://github.com/jkcog/finglish-subs',
    store: 'https://chromewebstore.google.com/detail/gbajokfmmefepepjkonnedafbdmbnemc',
    desc: 'Watch Persian YouTube with Finglish (Latin-letter) subtitles over the native captions. Tap any word for its meaning and save it to spaced-repetition flashcards.',
    isExtension: true,
  },
];

function renderPathCard(app) {
  const el = document.createElement('div');
  el.className = 'path-card';

  const seal = document.createElement('span');
  seal.className = 'seal fa';
  seal.setAttribute('aria-hidden', 'true');
  seal.textContent = app.seal;
  el.appendChild(seal);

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

renderPath();
