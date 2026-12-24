import './look.css';
import './style.css';
import { fa, listenForSay, sayButton } from './say.js';
import { SOUNDS } from './sound-list.js';

for (const [id, rows] of Object.entries(SOUNDS)) {
  document.getElementById(id).innerHTML = rows.map(([letters, how, latin, persian, meaning]) => `
    <li>
      <b class="letters">${letters}</b>
      <span class="about"><span>${how}</span><span>${sayButton(latin)} ${meaning}</span></span>
      ${fa(persian)}
    </li>`).join('');
}
listenForSay();
