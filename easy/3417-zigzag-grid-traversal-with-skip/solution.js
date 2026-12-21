/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var zigzagTraversal = function (grid) {
  const result = [];
  let take = true; // the skip pattern runs across row boundaries
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    const n = row.length;
    for (let k = 0; k < n; k++) {
      const v = r % 2 === 0 ? row[k] : row[n - 1 - k];
      if (take) result.push(v);
      take = !take;
    }
  }
  return result;
};

module.exports = { zigzagTraversal };
