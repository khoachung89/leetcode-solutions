/**
 * @param {number} n
 * @return {number}
 */
var countVowelStrings = function (n) {
  // Sorted strings of length n over 5 vowels = multisets of size n from 5 kinds = C(n + 4, 4).
  return ((n + 1) * (n + 2) * (n + 3) * (n + 4)) / 24;
};

module.exports = { countVowelStrings };
