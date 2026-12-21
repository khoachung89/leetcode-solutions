export function findDegrees(matrix: number[][]): number[] {
  return matrix.map((row) => row.reduce((sum, x) => sum + x, 0));
}
