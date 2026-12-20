/**
 * @param {string} word
 * @return {number}
 */
var countVowels = function (word) {
  const n = word.length;
  let total = 0; // at most about n^3 / 6 < 2^53, so a double is exact
  for (let i = 0; i < n; i++) {
    if ("aeiou".includes(word[i])) {
      // substrings that contain index i: (i + 1) choices of start, (n - i) choices of end
      total += (i + 1) * (n - i);
    }
  }
  return total;
};

module.exports = { countVowels };
