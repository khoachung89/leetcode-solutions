export function differenceOfDistinctValues(grid: number[][]): number[][] {
  const m = grid.length, n = grid[0].length;
  const answer: number[][] = Array.from({ length: m }, () => new Array(n).fill(0));
  // every diagonal starts on the top row or the left column
  const starts: [number, number][] = [];
  for (let c = 0; c < n; c++) starts.push([0, c]);
  for (let r = 1; r < m; r++) starts.push([r, 0]);
  for (const [r0, c0] of starts) {
    const cells: [number, number][] = [];
    for (let r = r0, c = c0; r < m && c < n; r++, c++) cells.push([r, c]);
    let seen = new Set<number>();
    for (const [r, c] of cells) { // distinct values strictly above-left
      answer[r][c] = seen.size;
      seen.add(grid[r][c]);
    }
    seen = new Set<number>();
    for (let k = cells.length - 1; k >= 0; k--) { // strictly below-right
      const [r, c] = cells[k];
      answer[r][c] = Math.abs(answer[r][c] - seen.size);
      seen.add(grid[r][c]);
    }
  }
  return answer;
}
