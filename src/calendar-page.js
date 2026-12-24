import './look.css';
import './style.css';
import { fa, listenForSay, sayButton } from './say.js';
import { PERSIAN_NUMBERS, toPersianDigits } from './numbers.js';
import { WEEKDAYS, RELATIVE_DAYS, TIME_PHRASES } from './dateVocab.js';
import { toJalaali, toGregorian, JALAALI_MONTH_NAMES, jalaaliMonthLength } from './jalaali.js';

const GREGORIAN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const numberCell = ({ n, fa: persian, tr }) => `${fa(persian)}${sayButton(tr)}<span class="quiet">${toPersianDigits(n)}</span>`;

function renderNumbers() {
  const picked = document.getElementById('number');
  const input = document.getElementById('n');
  const show = () => {
    const found = PERSIAN_NUMBERS[input.valueAsNumber];
    picked.innerHTML = found ? numberCell(found) : '<p class="quiet">Pick a whole number from 0 to 100.</p>';
  };
  input.addEventListener('input', show);
  show();
  document.getElementById('num-grid').innerHTML = PERSIAN_NUMBERS
    .filter(({ n }) => n > 0 && (n <= 20 || n % 10 === 0))
    .map((x) => `<li><b>${x.n}</b>${numberCell(x)}</li>`).join('');
}

function renderSays(id, items) {
  document.getElementById(id).innerHTML = items
    .map(({ fa: persian, tr, en }) => `<li><span class="about"><strong>${sayButton(tr)}</strong><span>${en}</span></span>${fa(persian)}</li>`)
    .join('');
}

const now = new Date();
const today = toJalaali(now.getFullYear(), now.getMonth() + 1, now.getDate());

function renderToday() {
  const month = JALAALI_MONTH_NAMES[today.jm - 1];
  document.getElementById('today').innerHTML = `
    <p class="quiet">In Iran, today is</p>
    ${fa(`${toPersianDigits(today.jd)} ${month.fa} ${toPersianDigits(today.jy)}`)}
    <p>${today.jd} ${month.romanized} ${today.jy}</p>`;
}

function populateMonthSelect(select, months, oneIndexed) {
  months.forEach((label, i) => {
    const opt = document.createElement('option');
    opt.value = oneIndexed ? i + 1 : i;
    opt.textContent = label;
    select.appendChild(opt);
  });
}

function initConverter() {
  const gY = document.getElementById('g-y');
  const gM = document.getElementById('g-m');
  const gD = document.getElementById('g-d');
  const gResult = document.getElementById('g-result');
  const jY = document.getElementById('j-y');
  const jM = document.getElementById('j-m');
  const jD = document.getElementById('j-d');
  const jResult = document.getElementById('j-result');
  if (!gY || !jY) return;

  populateMonthSelect(gM, GREGORIAN_MONTHS, true);
  gD.value = now.getDate();
  gM.value = now.getMonth() + 1;
  gY.value = now.getFullYear();
  populateMonthSelect(jM, JALAALI_MONTH_NAMES.map((m) => `${m.romanized} (${m.fa})`), true);
  jD.value = today.jd;
  jM.value = today.jm;
  jY.value = today.jy;

  function showError(el, message) {
    el.innerHTML = `<p class="conv-error">${message}</p>`;
  }

  function updateFromGregorian() {
    const gy = parseInt(gY.value, 10);
    const gm = parseInt(gM.value, 10);
    const gd = parseInt(gD.value, 10);
    if (!Number.isFinite(gy) || !Number.isFinite(gm) || !Number.isFinite(gd)) return;
    try {
      const { jy, jm, jd } = toJalaali(gy, gm, gd);
      const month = JALAALI_MONTH_NAMES[jm - 1];
      const faDay = toPersianDigits(jd);
      const faYear = toPersianDigits(jy);
      gResult.innerHTML = `${fa(`${faDay} ${month.fa} ${faYear}`)}<span>${jd} ${month.romanized} ${jy}</span>`;
    } catch {
      showError(gResult, 'That date is too far away for this to work out.');
    }
  }

  function updateFromJalaali() {
    const jy = parseInt(jY.value, 10);
    const jm = parseInt(jM.value, 10);
    const jd = parseInt(jD.value, 10);
    if (!Number.isFinite(jy) || !Number.isFinite(jm) || !Number.isFinite(jd)) return;
    const maxDay = jalaaliMonthLength(jy, jm);
    if (jd < 1 || jd > maxDay) {
      showError(jResult, `${JALAALI_MONTH_NAMES[jm - 1].romanized} ${jy} only has ${maxDay} days.`);
      return;
    }
    try {
      const { gy, gm, gd } = toGregorian(jy, jm, jd);
      jResult.textContent = `${gd} ${GREGORIAN_MONTHS[gm - 1]} ${gy}`;
    } catch {
      showError(jResult, 'That date is too far away for this to work out.');
    }
  }

  [gY, gM, gD].forEach((el) => el.addEventListener('input', updateFromGregorian));
  [jY, jM, jD].forEach((el) => el.addEventListener('input', updateFromJalaali));

  updateFromGregorian();
  updateFromJalaali();
}

renderToday();
renderNumbers();
renderSays('weekdays', WEEKDAYS);
renderSays('relative-days', RELATIVE_DAYS);
renderSays('time-phrases', TIME_PHRASES);
initConverter();
listenForSay();
