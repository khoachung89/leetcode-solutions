/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequence = function (s) {
  const first = new Array(26).fill(-1);
  const last = new Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] === -1) first[c] = i;
    last[c] = i;
  }
  let total = 0;
  // A palindrome "c x c" exists iff some x occurs strictly between the first and last c.
  for (let c = 0; c < 26; c++) {
    if (first[c] === -1 || last[c] - first[c] < 2) continue;
    let mask = 0;
    for (let i = first[c] + 1; i < last[c]; i++) mask |= 1 << (s.charCodeAt(i) - 97);
    while (mask) {
      mask &= mask - 1;
      total++;
    }
  }
  return total;
};

module.exports = { countPalindromicSubsequence };
