import './look.css';
import './style.css';
import { dotless, inLatin, inPersian, plain } from './phrase.js';
import { nextUp, readAll } from './progress.js';
import { listenForSay } from './say.js';

const now = readAll();

const STEPS = [
  {
    title: 'Say it',
    name: 'Harf Bezan',
    url: 'https://jkcog.github.io/harf-bezan/',
    about: 'Twelve short lessons that build the grammar piece by piece. You speak before you see the answer, and there is nothing to memorise. Listen hands free when you are out.',
    art: `<p class="big-latin">${inLatin()}</p>`,
    done: now.harfBezan,
  },
  {
    title: 'Read it',
    name: 'Noghteh',
    url: 'https://jkcog.github.io/noghteh/',
    about: 'Many Persian letters are the same shape with different dots. Place the dots yourself and the alphabet stops being a blur.',
    art: `<button type="button" id="dots" class="art fa" lang="fa" dir="rtl" aria-label="Put the dots on">${dotless}</button><p class="quiet" id="dots-note">The same sentence without its dots. Tap to put them back.</p>`,
    done: now.noghteh,
  },
  {
    title: 'Write it',
    name: 'Benevis',
    url: 'https://jkcog.github.io/benevis/',
    about: 'Trace the letters with a finger, then type whole words on a Persian keyboard.',
    art: `<p class="art outline fa" lang="fa" dir="rtl" aria-hidden="true">${plain}</p>`,
    done: now.benevis,
  },
  {
    title: 'Hear it from real people',
    name: 'Finglish Subs',
    url: 'https://jkcog.github.io/finglish-subs/',
    about: 'Watch Persian YouTube with subtitles you can read. Tap a word for its meaning, and save it to practise. For Chrome on a computer.',
    art: '<p class="subtitle" aria-hidden="true"><span>mīkhām fārsī harf bezanam</span></p>',
  },
];

document.getElementById('phrase').innerHTML = inPersian();
document.getElementById('latin').innerHTML = inLatin();

document.getElementById('steps').innerHTML = STEPS.map((s) => `
  <li>
    <h2>${s.title}</h2>
    <div class="show">${s.art}</div>
    <div class="tool">
      <h3><a href="${s.url}">${s.name}</a></h3>
      <p>${s.about}</p>
      ${s.done ? `<p class="done">${s.done}</p>` : ''}
    </div>
  </li>`).join('');

const next = nextUp(now);
const button = document.getElementById('next');
button.href = next.url;
button.textContent = next.label;

const dots = document.getElementById('dots');
dots.addEventListener('click', () => {
  const on = dots.textContent === plain;
  dots.textContent = on ? dotless : plain;
  dots.setAttribute('aria-label', on ? 'Put the dots on' : 'Take the dots off');
  document.getElementById('dots-note').textContent = on
    ? 'The same sentence without its dots. Tap to put them back.'
    : 'Now it says something.';
});

listenForSay();
