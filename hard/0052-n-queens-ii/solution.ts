export function totalNQueens(n: number): number {
  const full = (1 << n) - 1; // n ones: every column of a row

  // cols/diag/anti are bitmasks of columns attacked in the current row.
  const count = (cols: number, diag: number, anti: number): number => {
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
}
