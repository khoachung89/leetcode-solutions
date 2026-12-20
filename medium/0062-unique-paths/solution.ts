export function uniquePaths(m: number, n: number): number {
  // row[c] = number of paths to column c of the current row.
  const row: number[] = new Array(n).fill(1); // the top row: only one way (keep going right)
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) row[c] += row[c - 1]; // from above (old row[c]) + from the left
  }
  return row[n - 1];
}
