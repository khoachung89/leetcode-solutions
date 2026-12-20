/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function (strs) {
  // Keep the longest chain of columns i < j where every row has
  // strs[r][i] <= strs[r][j]; delete the rest.
  const m = strs[0].length;
  const best = new Array(m).fill(1); // longest chain of kept columns ending at j
  for (let j = 0; j < m; j++) {
    for (let i = 0; i < j; i++) {
      if (best[i] + 1 > best[j] && strs.every((row) => row[i] <= row[j])) {
        best[j] = best[i] + 1;
      }
    }
  }
  return m - Math.max(...best);
};

module.exports = { minDeletionSize };
