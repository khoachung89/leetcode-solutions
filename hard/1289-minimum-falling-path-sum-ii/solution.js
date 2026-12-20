/**
 * @param {number[][]} grid
 * @return {number}
 */
var minFallingPathSum = function (grid) {
  const n = grid.length;
  // Best path sums ending at each column of the previous row are summarised by
  // the smallest value, its column, and the second smallest value.
  let best1 = 0;
  let best1Col = -1;
  let best2 = 0;
  for (const row of grid) {
    let n1 = Infinity;
    let n1Col = -1;
    let n2 = Infinity;
    for (let c = 0; c < n; c++) {
      // Coming from the same column as the previous minimum is not allowed.
      const cur = row[c] + (c === best1Col ? best2 : best1);
      if (cur < n1) {
        n2 = n1;
        n1 = cur;
        n1Col = c;
      } else if (cur < n2) {
        n2 = cur;
      }
    }
    best1 = n1;
    best1Col = n1Col;
    best2 = n2;
  }
  return best1;
};

module.exports = { minFallingPathSum };
