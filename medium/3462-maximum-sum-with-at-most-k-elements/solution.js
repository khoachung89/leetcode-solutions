/**
 * @param {number[][]} grid
 * @param {number[]} limits
 * @param {number} k
 * @return {number}
 */
var maxSum = function (grid, limits, k) {
  const pool = [];
  grid.forEach((row, i) => {
    pool.push(...[...row].sort((a, b) => b - a).slice(0, limits[i]));
  });
  pool.sort((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < Math.min(k, pool.length); i++) total += pool[i];
  return total;
};

module.exports = { maxSum };
