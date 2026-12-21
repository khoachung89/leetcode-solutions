/**
 * @param {string} s
 * @param {character} c
 * @return {number}
 */
var countSubstrings = function (s, c) {
  let m = 0;
  for (const ch of s) if (ch === c) m++;
  // choose a start and an end among the m positions (possibly the same one)
  return (m * (m + 1)) / 2;
};

module.exports = { countSubstrings };
