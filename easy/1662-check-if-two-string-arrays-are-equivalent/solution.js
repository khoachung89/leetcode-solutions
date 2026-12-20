/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */
var arrayStringsAreEqual = function (word1, word2) {
  // Walk both concatenations character by character without building them.
  let i = 0, a = 0; // word index and char index in word1
  let j = 0, b = 0; // word index and char index in word2
  while (i < word1.length && j < word2.length) {
    if (word1[i][a] !== word2[j][b]) return false;
    if (++a === word1[i].length) { i++; a = 0; }
    if (++b === word2[j].length) { j++; b = 0; }
  }
  return i === word1.length && j === word2.length;
};

module.exports = { arrayStringsAreEqual };
