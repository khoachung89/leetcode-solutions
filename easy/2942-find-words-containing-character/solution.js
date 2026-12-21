/**
 * @param {string[]} words
 * @param {character} x
 * @return {number[]}
 */
var findWordsContaining = function (words, x) {
  const result = [];
  words.forEach((w, i) => {
    if (w.includes(x)) result.push(i);
  });
  return result;
};

module.exports = { findWordsContaining };
