export function isToeplitzMatrix(matrix: number[][]): boolean {
  // Every diagonal is constant exactly when each cell equals its upper-left neighbour.
  for (let r = 1; r < matrix.length; r++) {
    for (let c = 1; c < matrix[0].length; c++) {
      if (matrix[r][c] !== matrix[r - 1][c - 1]) return false;
    }
  }
  return true;
}
