const MOD = 1_000_000_007;
const IDX: Record<string, number> = { F: 0, W: 1, E: 2 };

// Creature c beats creature (c + 2) % 3: F beats E, W beats F, E beats W.
function score(bob: number, alice: number): number {
  if (bob === alice) return 0;
  return (bob + 2) % 3 === alice ? 1 : -1;
}

export function countWinningSequences(s: string): number {
  const n = s.length;
  const off = n; // diff = Bob's points - Alice's points, stored at index diff + n
  const size = 2 * n + 1;
  // dp[c][d]: Bob sequences so far that end with creature c and have diff d - n.
  let dp: number[][] = [0, 1, 2].map(() => new Array<number>(size).fill(0));
  let a = IDX[s[0]];
  for (let c = 0; c < 3; c++) dp[c][off + score(c, a)] = 1;
  for (let i = 1; i < n; i++) {
    a = IDX[s[i]];
    const total = new Array<number>(size);
    for (let d = 0; d < size; d++) total[d] = dp[0][d] + dp[1][d] + dp[2][d];
    const next: number[][] = [0, 1, 2].map(() => new Array<number>(size).fill(0));
    for (let c = 0; c < 3; c++) {
      const shift = score(c, a);
      const prev = dp[c], row = next[c];
      const lo = Math.max(0, -shift), hi = Math.min(size, size - shift);
      for (let d = lo; d < hi; d++) {
        const v = total[d] - prev[d]; // previous creature must differ from c
        if (v) row[d + shift] = v % MOD;
      }
    }
    dp = next;
  }
  let ans = 0;
  for (let c = 0; c < 3; c++) for (let d = off + 1; d < size; d++) ans = (ans + dp[c][d]) % MOD;
  return ans;
}
