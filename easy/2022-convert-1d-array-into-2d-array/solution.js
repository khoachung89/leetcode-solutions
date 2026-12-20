/**
 * @param {number[]} original
 * @param {number} m
 * @param {number} n
 * @return {number[][]}
 */
var construct2DArray = function (original, m, n) {
  if (m * n !== original.length) return [];
  const grid = [];
  for (let r = 0; r < m; r++) grid.push(original.slice(r * n, (r + 1) * n));
  return grid;
};

module.exports = { construct2DArray };
