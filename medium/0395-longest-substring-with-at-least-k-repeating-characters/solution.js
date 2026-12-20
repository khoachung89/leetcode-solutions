/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestSubstring = function (s, k) {
  // Longest valid substring inside s[lo, hi).
  const solve = (lo, hi) => {
    if (hi - lo < k) return 0;
    const count = new Array(26).fill(0);
    for (let i = lo; i < hi; i++) count[s.charCodeAt(i) - 97]++;
    let best = 0, start = lo, split = false;
    for (let i = lo; i < hi; i++) {
      // A letter that occurs fewer than k times here can never be inside
      // an answer, so it cuts the range into independent pieces.
      if (count[s.charCodeAt(i) - 97] < k) {
        split = true;
        best = Math.max(best, solve(start, i));
        start = i + 1;
      }
    }
    if (!split) return hi - lo;
    return Math.max(best, solve(start, hi));
  };
  return solve(0, s.length);
};

module.exports = { longestSubstring };
