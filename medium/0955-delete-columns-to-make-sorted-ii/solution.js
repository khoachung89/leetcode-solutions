/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function (strs) {
  const n = strs.length;
  // settled[i] is true once the kept columns already make strs[i] < strs[i + 1].
  const settled = new Array(Math.max(n - 1, 0)).fill(false);
  let deleted = 0;
  for (let col = 0; col < strs[0].length; col++) {
    // A column must go if it puts some unsettled pair out of order.
    let bad = false;
    for (let i = 0; i + 1 < n; i++) {
      if (!settled[i] && strs[i][col] > strs[i + 1][col]) {
        bad = true;
        break;
      }
    }
    if (bad) {
      deleted++;
      continue;
    }
    // Keep it: pairs that differ here are now decided for good.
    for (let i = 0; i + 1 < n; i++) {
      if (strs[i][col] < strs[i + 1][col]) settled[i] = true;
    }
  }
  return deleted;
};

module.exports = { minDeletionSize };
