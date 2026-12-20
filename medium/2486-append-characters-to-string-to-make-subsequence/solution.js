/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var appendCharacters = function (s, t) {
  // Greedily match the longest prefix of t that is a subsequence of s.
  let j = 0;
  for (let i = 0; i < s.length && j < t.length; i++) {
    if (s[i] === t[j]) j++;
  }
  return t.length - j; // the unmatched tail must be appended
};

module.exports = { appendCharacters };
