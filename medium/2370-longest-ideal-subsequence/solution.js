/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestIdealString = function (s, k) {
  const best = new Array(26).fill(0); // best[c]: longest ideal subsequence ending with letter c
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    const lo = Math.max(0, c - k), hi = Math.min(25, c + k);
    let m = 0;
    for (let d = lo; d <= hi; d++) m = Math.max(m, best[d]);
    best[c] = m + 1;
  }
  return Math.max(...best);
};

module.exports = { longestIdealString };
