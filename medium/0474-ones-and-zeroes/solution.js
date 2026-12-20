/**
 * @param {string[]} strs
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var findMaxForm = function (strs, m, n) {
  // best[z][o]: largest subset using at most z zeros and o ones.
  const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (const s of strs) {
    let zeros = 0;
    for (const ch of s) if (ch === "0") zeros++;
    const ones = s.length - zeros;
    // Go downward so each string is used at most once (0/1 knapsack).
    for (let z = m; z >= zeros; z--) {
      for (let o = n; o >= ones; o--) {
        best[z][o] = Math.max(best[z][o], best[z - zeros][o - ones] + 1);
      }
    }
  }
  return best[m][n];
};

module.exports = { findMaxForm };
