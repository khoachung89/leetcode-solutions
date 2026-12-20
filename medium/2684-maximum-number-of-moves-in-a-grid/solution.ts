export function maxMoves(grid: number[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  let reach: boolean[] = new Array(m).fill(true); // cells of the current column that some path can reach
  for (let c = 1; c < n; c++) {
    const next: boolean[] = new Array(m).fill(false);
    let any = false;
    for (let r = 0; r < m; r++) {
      for (let pr = r - 1; pr <= r + 1; pr++) {
        if (pr >= 0 && pr < m && reach[pr] && grid[pr][c - 1] < grid[r][c]) {
          next[r] = true;
          any = true;
          break;
        }
      }
    }
    if (!any) return c - 1;
    reach = next;
  }
  return n - 1;
}
