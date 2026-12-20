export function oddCells(m: number, n: number, indices: number[][]): number {
  const rowOdd: boolean[] = new Array(m).fill(false);
  const colOdd: boolean[] = new Array(n).fill(false);
  for (const [r, c] of indices) {
    rowOdd[r] = !rowOdd[r];
    colOdd[c] = !colOdd[c];
  }
  const oddRows = rowOdd.filter(Boolean).length;
  const oddCols = colOdd.filter(Boolean).length;
  // A cell is odd when exactly one of its row and column was hit an odd number of times.
  return oddRows * (n - oddCols) + oddCols * (m - oddRows);
}
