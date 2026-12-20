export function maxCompatibilitySum(students: number[][], mentors: number[][]): number {
  const m = students.length;
  // score[i][j]: number of matching answers between student i and mentor j
  const score = students.map((s) => mentors.map((t) => s.reduce((acc, a, k) => acc + (a === t[k] ? 1 : 0), 0)));
  const popcount = (x: number): number => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
  // dp[mask]: best total when the first popcount(mask) students got the mentors in mask
  const dp: number[] = new Array(1 << m).fill(-1);
  dp[0] = 0;
  for (let mask = 0; mask < 1 << m; mask++) {
    if (dp[mask] < 0) continue;
    const i = popcount(mask);
    if (i === m) continue;
    for (let j = 0; j < m; j++) {
      if (mask & (1 << j)) continue;
      const next = mask | (1 << j);
      dp[next] = Math.max(dp[next], dp[mask] + score[i][j]);
    }
  }
  return dp[(1 << m) - 1];
}
