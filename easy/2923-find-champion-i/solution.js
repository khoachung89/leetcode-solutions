/**
 * @param {number[][]} grid
 * @return {number}
 */
var findChampion = function (grid) {
  // Elimination: keep a candidate; whoever beats it takes its place.
  let cand = 0;
  for (let i = 1; i < grid.length; i++) {
    if (grid[i][cand] === 1) cand = i;
  }
  return cand;
};

module.exports = { findChampion };
