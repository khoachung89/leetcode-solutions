/**
 * @param {character[][]} grid
 * @return {number}
 */
var numberOfSubmatrices = function (grid) {
  const cols = grid[0].length;
  // colBal[j] / colX[j]: (#X - #Y) and #X in column j over the rows seen so far
  const colBal = new Int32Array(cols);
  const colX = new Int32Array(cols);
  let count = 0;
  for (const row of grid) {
    let bal = 0, xs = 0; // running totals of the rectangle (0, 0) .. (current row, j)
    for (let j = 0; j < cols; j++) {
      const ch = row[j];
      if (ch === "X") {
        colBal[j]++;
        colX[j]++;
      } else if (ch === "Y") {
        colBal[j]--;
      }
      bal += colBal[j];
      xs += colX[j];
      if (bal === 0 && xs > 0) count++;
    }
  }
  return count;
};

module.exports = { numberOfSubmatrices };
