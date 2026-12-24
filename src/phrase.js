// The sentence the front page carries through every tool: lesson 10 of Harf Bezan.
export const PHRASE = [
  [['می\u200c', 'mī', 'prefix'], ['خوا', 'khā', 'stem'], ['م', 'm', 'ending']],
  [['فارسی', 'fārsī', 'plain']],
  [['حرف', 'harf', 'plain']],
  [['ب', 'be', 'prefix'], ['زن', 'zan', 'stem'], ['م', 'am', 'ending']],
];

const draw = (which) =>
  PHRASE.map((word) => `<span class="w">${word.map((p) => `<span class="is-${p[2]}">${p[which]}</span>`).join('')}</span>`).join(' ');

export const inPersian = () => draw(0);
export const inLatin = () => draw(1);

// The same letters with their dots taken off.
const BARE = { ی: 'ى', خ: 'ح', ف: 'ڡ', ب: 'ٮ', ز: 'ر', ن: 'ں' };
export const plain = PHRASE.map((word) => word.map((p) => p[0]).join('')).join(' ');
export const dotless = plain.replace(/[یخفبزن]/g, (c) => BARE[c]);
