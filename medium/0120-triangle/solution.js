/**
 * @param {number[][]} triangle
 * @return {number}
 */
var minimumTotal = function (triangle) {
  // best[j] = cheapest path from position j of the current row down to the bottom.
  const best = [...triangle[triangle.length - 1]];
  for (let i = triangle.length - 2; i >= 0; i--) {
    const row = triangle[i];
    for (let j = 0; j < row.length; j++) {
      // best[j + 1] is still the lower row's value; best[j] is overwritten last.
      best[j] = row[j] + Math.min(best[j], best[j + 1]);
    }
  }
  return best[0];
};

module.exports = { minimumTotal };
