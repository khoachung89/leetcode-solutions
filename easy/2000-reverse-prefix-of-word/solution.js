/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
var reversePrefix = function (word, ch) {
  const k = word.indexOf(ch);
  if (k === -1) return word;
  return word.slice(0, k + 1).split("").reverse().join("") + word.slice(k + 1);
};

module.exports = { reversePrefix };
