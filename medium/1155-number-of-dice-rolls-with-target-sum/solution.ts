export function numRollsToTarget(n: number, k: number, target: number): number {
  const MOD = 1000000007;
  // ways[s]: number of ways the dice rolled so far add up to s.
  let ways: number[] = new Array(target + 1).fill(0);
  ways[0] = 1;
  for (let die = 0; die < n; die++) {
    const next: number[] = new Array(target + 1).fill(0);
    let window = 0; // ways[s-k] + ... + ways[s-1]
    for (let s = 1; s <= target; s++) {
      window += ways[s - 1];
      if (s - k - 1 >= 0) window -= ways[s - k - 1];
      window = ((window % MOD) + MOD) % MOD;
      next[s] = window;
    }
    ways = next;
  }
  return ways[target];
}
