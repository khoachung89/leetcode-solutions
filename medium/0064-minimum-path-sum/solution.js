/**
 * @param {number[][]} grid
 * @return {number}
 */
var minPathSum = function (grid) {
  const cols = grid[0].length;
  // best[j] = cheapest cost to reach column j of the current row.
  const best = new Array(cols).fill(0);
  for (let i = 0; i < grid.length; i++) {
    const row = grid[i];
    for (let j = 0; j < cols; j++) {
      if (i === 0 && j === 0) best[j] = row[j];
      else if (i === 0) best[j] = best[j - 1] + row[j]; // first row: only from the left
      else if (j === 0) best[j] = best[j] + row[j]; // first column: only from above
      else best[j] = Math.min(best[j], best[j - 1]) + row[j];
    }
  }
  return best[cols - 1];
};

module.exports = { minPathSum };
