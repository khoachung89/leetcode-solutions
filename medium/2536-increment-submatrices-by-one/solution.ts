export function rangeAddQueries(n: number, queries: number[][]): number[][] {
  // 2D difference array with one spare row and column
  const diff: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0));
  for (const [r1, c1, r2, c2] of queries) {
    diff[r1][c1]++;
    diff[r1][c2 + 1]--;
    diff[r2 + 1][c1]--;
    diff[r2 + 1][c2 + 1]++;
  }
  const mat: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let v = diff[i][j];
      if (i > 0) v += mat[i - 1][j];
      if (j > 0) v += mat[i][j - 1];
      if (i > 0 && j > 0) v -= mat[i - 1][j - 1];
      mat[i][j] = v;
    }
  }
  return mat;
}
