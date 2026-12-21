/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s) {
  const n = s.length;
  // i and n-1-i form a mirrored pair, so checking the first half is enough
  for (let i = 0; i < Math.floor((n + 1) / 2); i++) {
    if (s[i] === s[n - 1 - i]) return i;
  }
  return -1;
};

module.exports = { firstMatchingIndex };
