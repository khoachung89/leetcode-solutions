export function reverseSubmatrix(grid: number[][], x: number, y: number, k: number): number[][] {
  let top = x, bottom = x + k - 1;
  while (top < bottom) {
    for (let c = y; c < y + k; c++) {
      const tmp = grid[top][c];
      grid[top][c] = grid[bottom][c];
      grid[bottom][c] = tmp;
    }
    top++;
    bottom--;
  }
  return grid;
}
