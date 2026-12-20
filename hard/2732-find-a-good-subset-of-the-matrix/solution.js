/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var goodSubsetofBinaryMatrix = function (grid) {
  const first = new Map(); // row bitmask -> smallest row index with that mask
  for (let i = 0; i < grid.length; i++) {
    let mask = 0;
    for (let j = 0; j < grid[i].length; j++) mask |= grid[i][j] << j;
    if (mask === 0) return [i]; // an all-zero row is good on its own
    if (!first.has(mask)) first.set(mask, i);
  }
  // With at most 5 columns there are at most 32 distinct masks: try every pair.
  for (const [a, i] of first) {
    for (const [b, j] of first) {
      if ((a & b) === 0) return [Math.min(i, j), Math.max(i, j)];
    }
  }
  return [];
};

module.exports = { goodSubsetofBinaryMatrix };
