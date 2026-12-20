/**
 * @param {number[]} beans
 * @return {number}
 */
var minimumRemoval = function (beans) {
  const sorted = [...beans].sort((a, b) => a - b);
  const n = sorted.length;
  let total = 0;
  let keep = 0;
  for (let i = 0; i < n; i++) {
    total += sorted[i];
    // If every bag keeps sorted[i] (bags before i are emptied), we keep sorted[i] * (n - i).
    keep = Math.max(keep, sorted[i] * (n - i));
  }
  return total - keep;
};

module.exports = { minimumRemoval };
