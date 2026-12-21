/**
 * @param {number} m
 * @param {number} n
 * @return {string[]}
 */
var createGrid = function (m, n) {
  // Open the first row and the last column; block everything else.
  // The only route is then: all the way right, then all the way down.
  const grid = [];
  for (let i = 0; i < m; i++) {
    grid.push(i === 0 ? ".".repeat(n) : "#".repeat(n - 1) + ".");
  }
  return grid;
};

module.exports = { createGrid };
