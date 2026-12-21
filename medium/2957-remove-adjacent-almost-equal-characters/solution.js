/**
 * @param {string} word
 * @return {number}
 */
var removeAlmostEqualCharacters = function (word) {
  let changes = 0;
  let i = 1;
  while (i < word.length) {
    if (Math.abs(word.charCodeAt(i) - word.charCodeAt(i - 1)) <= 1) {
      // Change word[i]; the pair (i, i + 1) is fixed by the same change.
      changes++;
      i += 2;
    } else {
      i++;
    }
  }
  return changes;
};

module.exports = { removeAlmostEqualCharacters };
