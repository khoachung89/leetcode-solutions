/**
 * @param {string[]} sentences
 * @return {number}
 */
var mostWordsFound = function (sentences) {
  let best = 0;
  for (const s of sentences) {
    let words = 1; // single spaces separate words: words = spaces + 1
    for (const ch of s) if (ch === " ") words++;
    best = Math.max(best, words);
  }
  return best;
};

module.exports = { mostWordsFound };
