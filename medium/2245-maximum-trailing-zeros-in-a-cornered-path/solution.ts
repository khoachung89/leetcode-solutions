export function maxTrailingZeros(grid: number[][]): number {
  const m = grid.length, n = grid[0].length;
  const two: number[][] = [], five: number[][] = [];
  for (let i = 0; i < m; i++) {
    two.push(new Array<number>(n).fill(0));
    five.push(new Array<number>(n).fill(0));
    for (let j = 0; j < n; j++) {
      let x = grid[i][j];
      while (x % 2 === 0) { x /= 2; two[i][j]++; }
      while (x % 5 === 0) { x /= 5; five[i][j]++; }
    }
  }
  // row[i][j + 1] = sum of row i over columns 0..j; col[i + 1][j] = sum of column j over rows 0..i
  const row2: number[][] = [], row5: number[][] = [], col2: number[][] = [], col5: number[][] = [];
  for (let i = 0; i < m; i++) { row2.push(new Array<number>(n + 1).fill(0)); row5.push(new Array<number>(n + 1).fill(0)); }
  for (let i = 0; i <= m; i++) { col2.push(new Array<number>(n).fill(0)); col5.push(new Array<number>(n).fill(0)); }
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      row2[i][j + 1] = row2[i][j] + two[i][j];
      row5[i][j + 1] = row5[i][j] + five[i][j];
      col2[i + 1][j] = col2[i][j] + two[i][j];
      col5[i + 1][j] = col5[i][j] + five[i][j];
    }
  }
  let best = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const h: [number, number][] = [
        [row2[i][j + 1], row5[i][j + 1]],
        [row2[i][n] - row2[i][j], row5[i][n] - row5[i][j]],
      ];
      const v: [number, number][] = [
        [col2[i][j], col5[i][j]],
        [col2[m][j] - col2[i + 1][j], col5[m][j] - col5[i + 1][j]],
      ];
      for (const [h2, h5] of h)
        for (const [v2, v5] of v) best = Math.max(best, Math.min(h2 + v2, h5 + v5));
    }
  }
  return best;
}
