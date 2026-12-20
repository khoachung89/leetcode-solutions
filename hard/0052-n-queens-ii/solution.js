/**
 * @param {number} n
 * @return {number}
 */
var totalNQueens = function (n) {
  const full = (1 << n) - 1; // n ones: every column of a row

  // cols/diag/anti are bitmasks of columns attacked in the current row.
  const count = (cols, diag, anti) => {
    if (cols === full) return 1;
    let total = 0;
    let free = full & ~(cols | diag | anti);
    while (free) {
      const bit = free & -free; // lowest free column
      free ^= bit;
      total += count(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1);
    }
    return total;
  };

  return count(0, 0, 0);
};

module.exports = { totalNQueens };
