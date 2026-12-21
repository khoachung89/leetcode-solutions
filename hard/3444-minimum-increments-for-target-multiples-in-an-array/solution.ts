export function minimumIncrements(nums: number[], target: number[]): number {
  const m = target.length, full = (1 << m) - 1;
  const CAP = 1e9; // an lcm above this costs more than the trivial answer, treat it as impossible
  const gcd = (a: number, b: number): number => { while (b) [a, b] = [b, a % b]; return a; };
  const lcm: number[] = new Array(full + 1).fill(1);
  for (let mask = 1; mask <= full; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    const prev = lcm[mask & (mask - 1)];
    lcm[mask] = prev > CAP ? prev : (prev / gcd(prev, target[low])) * target[low];
  }
  let dp: number[] = new Array(full + 1).fill(Infinity); // dp[mask]: min cost so that the targets in mask are covered
  dp[0] = 0;
  const cost: number[] = new Array(full + 1).fill(0);
  for (const x of nums) {
    for (let mask = 1; mask <= full; mask++) {
      const l = lcm[mask];
      cost[mask] = l > CAP ? Infinity : (l - (x % l)) % l;
    }
    const next = dp.slice();
    for (let mask = 1; mask <= full; mask++) {
      for (let sub = mask; sub; sub = (sub - 1) & mask) {
        const v = dp[mask ^ sub] + cost[sub];
        if (v < next[mask]) next[mask] = v;
      }
    }
    dp = next;
  }
  return dp[full];
}
