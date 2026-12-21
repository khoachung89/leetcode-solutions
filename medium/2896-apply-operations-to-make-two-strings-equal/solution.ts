export function minOperations(s1: string, s2: string, x: number): number {
  const pos: number[] = [];
  for (let i = 0; i < s1.length; i++) if (s1[i] !== s2[i]) pos.push(i);
  const m = pos.length;
  if (m % 2 === 1) return -1; // every operation flips two bits
  if (m === 0) return 0;
  // costs are doubled so that "half of x" per mismatch stays an integer
  let prev2 = 0;
  let prev1 = x; // dp[0] = 0, dp[1] = x
  for (let i = 2; i <= m; i++) {
    const cur = Math.min(prev1 + x, prev2 + 2 * (pos[i - 1] - pos[i - 2]));
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1 / 2;
}
