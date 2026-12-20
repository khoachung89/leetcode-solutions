export function transpose(matrix: number[][]): number[][] {
  const m = matrix.length, n = matrix[0].length;
  // Row j of the result is column j of the input.
  const result: number[][] = [];
  for (let j = 0; j < n; j++) {
    const row: number[] = new Array(m);
    for (let i = 0; i < m; i++) row[i] = matrix[i][j];
    result.push(row);
  }
  return result;
}
