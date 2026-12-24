import './look.css';
import './style.css';
import { fa, listenForSay, sayButton } from './say.js';
import { PAIRS } from './about-page.data.js';

const side = (name, persian, latin) => `<span class="side"><span class="quiet">${name}</span>${fa(persian)}${sayButton(latin)}</span>`;
document.getElementById('pairs').innerHTML = PAIRS.map(([en, w, wl, s, sl]) => `<li><strong>${en}</strong>${side('written', w, wl)}${side('spoken', s, sl)}</li>`).join('');
listenForSay();
