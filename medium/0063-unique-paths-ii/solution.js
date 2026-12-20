/**
 * @param {number[][]} obstacleGrid
 * @return {number}
 */
var uniquePathsWithObstacles = function (obstacleGrid) {
  const cols = obstacleGrid[0].length;
  // ways[j] = number of paths reaching column j of the current row.
  const ways = new Array(cols).fill(0);
  ways[0] = 1;
  for (const row of obstacleGrid) {
    for (let j = 0; j < cols; j++) {
      if (row[j] === 1) {
        ways[j] = 0; // nothing can pass through a blocked cell
      } else if (j > 0) {
        ways[j] += ways[j - 1]; // from above (old value) + from the left
      }
    }
  }
  return ways[cols - 1];
};

module.exports = { uniquePathsWithObstacles };
