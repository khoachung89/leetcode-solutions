/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countSubmatrices = function (grid, k) {
  const cols = grid[0].length;
  const colsum = new Array(cols).fill(0); // column sums of the rows seen so far
  let count = 0;
  for (const row of grid) {
    let prefix = 0;
    for (let j = 0; j < cols; j++) {
      colsum[j] += row[j];
      prefix += colsum[j]; // sum of the rectangle (0,0)..(i,j)
      // sums only grow to the right and downward, so later rows stop here too
      if (prefix > k) break;
      count++;
    }
  }
  return count;
};

module.exports = { countSubmatrices };
