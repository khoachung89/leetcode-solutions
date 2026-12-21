export function sumOfPower(nums: number[], k: number): number {
  const MOD = 1_000_000_007;
  // ways[s]: over pairs (outer subsequence, inner subset of it), how many have inner sum s
  const ways: number[] = new Array(k + 1).fill(0);
  ways[0] = 1;
  for (const x of nums) {
    for (let s = k; s >= 0; s--) {
      // x outside the outer one, or in it but not in the inner subset: 2 ways
      // x in both: comes from inner sum s - x
      ways[s] = (2 * ways[s] + (s >= x ? ways[s - x] : 0)) % MOD;
    }
  }
  return ways[k];
}
