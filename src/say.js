// Recordings are named after how the words sound: khāneh-ye mā is
// khaaneh-ye-maa.mp3. scripts/clip-list.mjs lists them all.
const LONG = { ā: 'aa', ī: 'ii', ū: 'uu' };

export const clipName = (latin) =>
  latin
    .toLowerCase()
    .replace(/[āīū]/g, (c) => LONG[c])
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '');

let playing = null;

export function say(latin) {
  playing?.pause();
  playing = new Audio(`${import.meta.env.BASE_URL}audio/${clipName(latin)}.mp3`);
  playing.play().catch(() => {});
}

// Any element with data-say plays that word when pressed.
export function listenForSay() {
  document.addEventListener('click', (e) => {
    const latin = e.target.closest('[data-say]')?.dataset.say;
    if (latin) say(latin);
  });
}

export const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const fa = (s) => `<span class="fa" lang="fa" dir="rtl">${escape(s)}</span>`;
export const sayButton = (latin, inside = escape(latin)) =>
  `<button type="button" class="text" data-say="${escape(latin)}" aria-label="Listen to ${escape(latin)}">${inside}</button>`;
