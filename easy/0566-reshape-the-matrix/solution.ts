export function matrixReshape(mat: number[][], r: number, c: number): number[][] {
  const m = mat.length;
  const n = mat[0].length;
  if (m * n !== r * c) return mat; // impossible: return the original matrix
  const result: number[][] = Array.from({ length: r }, () => new Array<number>(c).fill(0));
  // Element number k in row-major order sits at (k / n, k % n) before and (k / c, k % c) after.
  for (let k = 0; k < m * n; k++) {
    result[Math.floor(k / c)][k % c] = mat[Math.floor(k / n)][k % n];
  }
  return result;
}
