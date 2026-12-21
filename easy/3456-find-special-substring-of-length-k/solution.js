/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var hasSpecialSubstring = function (s, k) {
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    if (j - i === k) return true; // a maximal run of exactly k equal characters
    i = j;
  }
  return false;
};

module.exports = { hasSpecialSubstring };
