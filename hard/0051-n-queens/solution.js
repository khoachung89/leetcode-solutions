/**
 * @param {number} n
 * @return {string[][]}
 */
var solveNQueens = function (n) {
  const result = [];
  const cols = new Array(n).fill(0); // cols[r] = column of the queen in row r
  const usedCol = new Array(n).fill(false);
  const usedDiag = new Array(2 * n - 1).fill(false); // index row - col + n - 1
  const usedAnti = new Array(2 * n - 1).fill(false); // index row + col

  const place = (row) => {
    if (row === n) {
      result.push(cols.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      const d = row - c + n - 1;
      const a = row + c;
      if (usedCol[c] || usedDiag[d] || usedAnti[a]) continue;
      cols[row] = c;
      usedCol[c] = usedDiag[d] = usedAnti[a] = true;
      place(row + 1);
      usedCol[c] = usedDiag[d] = usedAnti[a] = false;
    }
  };

  place(0);
  return result;
};

module.exports = { solveNQueens };
