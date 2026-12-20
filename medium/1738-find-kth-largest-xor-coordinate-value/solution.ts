export function kthLargestValue(matrix: number[][], k: number): number {
  const m = matrix.length, n = matrix[0].length;
  // pre[i+1][j+1] = XOR of the rectangle from (0, 0) to (i, j)
  const pre: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  const values: number[] = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      pre[i + 1][j + 1] = pre[i][j + 1] ^ pre[i + 1][j] ^ pre[i][j] ^ matrix[i][j];
      values.push(pre[i + 1][j + 1]);
    }
  }
  values.sort((x, y) => y - x);
  return values[k - 1];
}
