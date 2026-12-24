import './look.css';
import './style.css';
import { escape, fa, listenForSay, sayButton } from './say.js';
import { search, total } from './search.js';

const input = document.getElementById('q');
const list = document.getElementById('results');
const count = document.getElementById('count');

const lesson = (id) => (id ? ` In lesson ${Number(id.slice(1, 3))} of Harf Bezan.` : '');

function show() {
  const text = input.value.trim();
  const found = search(text);
  count.textContent = !text ? `${total} everyday words, all with sound.`
    : found.length ? `${found.length === 40 ? 'The closest 40' : found.length === 1 ? '1 word' : `${found.length} words`}`
      : 'Nothing found. Try one word, or spell it the way it sounds.';
  list.innerHTML = found.map((e) => `
    <li>
      <span class="about"><strong>${sayButton(e.canonical)}</strong><span>${escape(e.gloss)}</span>
      <span class="quiet">${e.register === 'colloquial' ? 'Spoken form.' : ''}${lesson(e.sources?.harfBezan)}</span></span>
      ${fa(e.persian)}
    </li>`).join('');
  const url = new URL(location.href);
  if (text) url.searchParams.set('q', text); else url.searchParams.delete('q');
  history.replaceState(null, '', url);
}

input.value = new URLSearchParams(location.search).get('q') ?? '';
input.addEventListener('input', show);
input.form.addEventListener('submit', (e) => { e.preventDefault(); input.blur(); });
listenForSay();
show();
