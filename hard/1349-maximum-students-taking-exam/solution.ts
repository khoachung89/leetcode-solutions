export function maxStudents(seats: string[][]): number {
  const n = seats[0].length;
  const full = 1 << n;
  const popcount = (x: number): number => {
    let c = 0;
    for (; x; x &= x - 1) c++;
    return c;
  };
  // dp[mask]: most students so far when the current row's seated columns are `mask` (-1 = impossible).
  let dp: number[] = new Array(full).fill(-1);
  dp[0] = 0;
  for (const row of seats) {
    let free = 0;
    for (let c = 0; c < n; c++) if (row[c] === ".") free |= 1 << c;
    const next: number[] = new Array(full).fill(-1);
    for (let mask = 0; mask < full; mask++) {
      // Only good seats, and nobody directly beside another student in the row.
      if (mask & ~free || mask & (mask >> 1)) continue;
      let best = -1;
      for (let prev = 0; prev < full; prev++) {
        if (dp[prev] < 0) continue;
        // No student in front-left or front-right (diagonally ahead).
        if (mask & (prev << 1) || mask & (prev >> 1)) continue;
        best = Math.max(best, dp[prev]);
      }
      if (best >= 0) next[mask] = best + popcount(mask);
    }
    dp = next;
  }
  return Math.max(...dp);
}
