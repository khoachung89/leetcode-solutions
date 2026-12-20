export function cherryPickup(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  const NEG = -Infinity;
  // dp[a][b]: best total so far with robot 1 in column a and robot 2 in column b.
  let dp: number[][] = Array.from({ length: cols }, () => new Array<number>(cols).fill(NEG));
  dp[0][cols - 1] = grid[0][0] + (cols > 1 ? grid[0][cols - 1] : 0);
  for (let r = 1; r < rows; r++) {
    const next: number[][] = Array.from({ length: cols }, () => new Array<number>(cols).fill(NEG));
    for (let a = 0; a < cols; a++) {
      for (let b = 0; b < cols; b++) {
        let best = NEG;
        for (let pa = a - 1; pa <= a + 1; pa++) {
          if (pa < 0 || pa >= cols) continue;
          for (let pb = b - 1; pb <= b + 1; pb++) {
            if (pb >= 0 && pb < cols && dp[pa][pb] > best) best = dp[pa][pb];
          }
        }
        if (best === NEG) continue;
        next[a][b] = best + grid[r][a] + (a !== b ? grid[r][b] : 0);
      }
    }
    dp = next;
  }
  let ans = 0;
  for (const row of dp) for (const v of row) if (v > ans) ans = v;
  return ans;
}
