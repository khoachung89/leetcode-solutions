export function diagonalSum(mat: number[][]): number {
  const n = mat.length;
  let total = 0;
  for (let i = 0; i < n; i++) total += mat[i][i] + mat[i][n - 1 - i];
  if (n % 2 === 1) total -= mat[n >> 1][n >> 1]; // the centre was counted twice
  return total;
}
