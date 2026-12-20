export function diagonalSort(mat: number[][]): number[][] {
  const m = mat.length, n = mat[0].length;
  const sortFrom = (r0: number, c0: number): void => {
    const len = Math.min(m - r0, n - c0);
    const values: number[] = [];
    for (let k = 0; k < len; k++) values.push(mat[r0 + k][c0 + k]);
    values.sort((a, b) => a - b);
    for (let k = 0; k < len; k++) mat[r0 + k][c0 + k] = values[k];
  };
  for (let c = 0; c < n; c++) sortFrom(0, c);
  for (let r = 1; r < m; r++) sortFrom(r, 0);
  return mat;
}
