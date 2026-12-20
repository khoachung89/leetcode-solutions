/**
 * @param {string[]} words
 * @param {string} s
 * @return {number}
 */
var countPrefixes = function (words, s) {
  let count = 0;
  for (const w of words) if (s.startsWith(w)) count++;
  return count;
};

module.exports = { countPrefixes };
