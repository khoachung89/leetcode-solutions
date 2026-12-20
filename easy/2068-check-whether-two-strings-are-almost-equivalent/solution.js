/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var checkAlmostEquivalent = function (word1, word2) {
  const diff = new Array(26).fill(0); // count in word1 minus count in word2, per letter
  for (const ch of word1) diff[ch.charCodeAt(0) - 97]++;
  for (const ch of word2) diff[ch.charCodeAt(0) - 97]--;
  return diff.every((d) => Math.abs(d) <= 3);
};

module.exports = { checkAlmostEquivalent };
