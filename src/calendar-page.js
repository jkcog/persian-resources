import './style.css';
import { PERSIAN_NUMBERS, toPersianDigits } from './numbers.js';
import { WEEKDAYS, RELATIVE_DAYS, TIME_PHRASES } from './dateVocab.js';
import { toJalaali, toGregorian, JALAALI_MONTH_NAMES, jalaaliMonthLength } from './jalaali.js';

const GREGORIAN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function renderNumberGrid() {
  const grid = document.getElementById('num-grid');
  if (!grid) return;
  PERSIAN_NUMBERS.forEach(({ n, fa, tr }) => {
    const cell = document.createElement('div');
    cell.className = 'num-cell';
    cell.innerHTML = `<span class="n">${n}</span><span class="fa">${fa}</span><span class="tr">${tr}</span>`;
    grid.appendChild(cell);
  });
}

function renderPhraseList(containerId, heading, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const h = document.createElement('h2');
  h.textContent = heading;
  container.appendChild(h);
  items.forEach(({ fa, tr, en }) => {
    const row = document.createElement('div');
    row.className = 'phrase';
    row.innerHTML = `<span class="fa">${fa}</span><span class="tr">${tr}</span><span class="en">${en}</span>`;
    container.appendChild(row);
  });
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
  gM.value = 11; // November, to match the default day/year below
  populateMonthSelect(jM, JALAALI_MONTH_NAMES.map((m) => `${m.romanized} (${m.fa})`), true);
  jM.value = 9; // Azar, to match the default day/year below (today's reference date)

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
      gResult.innerHTML = `${jd} ${month.romanized} ${jy} — <span class="fa" dir="rtl">${faDay} ${month.fa} ${faYear}</span>`;
    } catch {
      showError(gResult, 'That date is outside the range this converter supports.');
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
      jResult.textContent = `${GREGORIAN_MONTHS[gm - 1]} ${gd}, ${gy}`;
    } catch {
      showError(jResult, 'That date is outside the range this converter supports.');
    }
  }

  [gY, gM, gD].forEach((el) => el.addEventListener('input', updateFromGregorian));
  [jY, jM, jD].forEach((el) => el.addEventListener('input', updateFromJalaali));

  updateFromGregorian();
  updateFromJalaali();
}

renderNumberGrid();
renderPhraseList('weekdays', 'Days of the week', WEEKDAYS);
renderPhraseList('relative-days', 'Today, tomorrow, yesterday…', RELATIVE_DAYS);
renderPhraseList('time-phrases', 'Telling the time', TIME_PHRASES);
initConverter();
