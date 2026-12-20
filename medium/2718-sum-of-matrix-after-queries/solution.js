/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number}
 */
var matrixSumQueries = function (n, queries) {
  const rowsDone = new Set(), colsDone = new Set();
  let total = 0; // at most 10^4 * 10^4 * 10^5 = 10^13, safe as a double
  // walking backwards, the first write to a line is the one that survives
  for (let k = queries.length - 1; k >= 0; k--) {
    const [kind, index, val] = queries[k];
    if (kind === 0) {
      if (!rowsDone.has(index)) {
        rowsDone.add(index);
        total += val * (n - colsDone.size); // cells not overwritten by later columns
      }
    } else if (!colsDone.has(index)) {
      colsDone.add(index);
      total += val * (n - rowsDone.size);
    }
  }
  return total;
};

module.exports = { matrixSumQueries };
