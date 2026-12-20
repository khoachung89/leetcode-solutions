/**
 * @param {number[][]} grid
 * @return {number}
 */
var countNegatives = function (grid) {
  // Staircase walk from the bottom-left corner.
  const m = grid.length, n = grid[0].length;
  let r = m - 1, c = 0, count = 0;
  while (r >= 0 && c < n) {
    if (grid[r][c] < 0) {
      count += n - c; // grid[r][c..n-1] are all negative
      r--;
    } else {
      c++;
    }
  }
  return count;
};

module.exports = { countNegatives };
