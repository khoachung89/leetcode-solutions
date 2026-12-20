export function countSquares(matrix: number[][]): number {
  const n = matrix[0].length;
  // side of the largest all-ones square ending at (row, j) = squares ending there
  let prev: number[] = new Array(n).fill(0);
  let total = 0;
  for (const row of matrix) {
    const cur: number[] = new Array(n).fill(0);
    for (let j = 0; j < n; j++) {
      if (row[j]) {
        cur[j] = j === 0 ? 1 : 1 + Math.min(prev[j], cur[j - 1], prev[j - 1]);
        total += cur[j];
      }
    }
    prev = cur;
  }
  return total;
}
