export function maxScore(grid: number[][]): number {
  const rows = grid.length;
  // for each value, the bitmask of rows that contain it
  const rowsOf = new Map<number, number>();
  grid.forEach((row, r) => {
    for (const v of row) rowsOf.set(v, (rowsOf.get(v) || 0) | (1 << r));
  });

  const full = 1 << rows;
  let dp: number[] = new Array(full).fill(-1); // dp[mask] = best sum using exactly the rows in mask
  dp[0] = 0;
  for (const [v, maskV] of rowsOf) {
    const next = dp.slice(); // skipping value v is always allowed
    for (let mask = 0; mask < full; mask++) {
      if (dp[mask] < 0) continue;
      let free = maskV & ~mask;
      while (free) {
        const bit = free & -free;
        free ^= bit;
        const cand = dp[mask] + v;
        if (cand > next[mask | bit]) next[mask | bit] = cand;
      }
    }
    dp = next;
  }
  return Math.max(...dp);
}
