/**
 * @param {string[]} startWords
 * @param {string[]} targetWords
 * @return {number}
 */
var wordCount = function (startWords, targetWords) {
  const mask = (word) => {
    let m = 0;
    for (let i = 0; i < word.length; i++) m |= 1 << (word.charCodeAt(i) - 97);
    return m;
  };
  const startMasks = new Set(startWords.map(mask));
  let count = 0;
  for (const w of targetWords) {
    const m = mask(w);
    for (let i = 0; i < w.length; i++) {
      if (startMasks.has(m ^ (1 << (w.charCodeAt(i) - 97)))) {
        count++;
        break;
      }
    }
  }
  return count;
};

module.exports = { wordCount };
