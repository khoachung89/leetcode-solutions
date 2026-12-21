/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumIncrements = function (nums, target) {
  const m = target.length, full = (1 << m) - 1;
  const CAP = 1e9; // an lcm above this costs more than the trivial answer, treat it as impossible
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const lcm = new Array(full + 1).fill(1);
  for (let mask = 1; mask <= full; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    const prev = lcm[mask & (mask - 1)];
    lcm[mask] = prev > CAP ? prev : (prev / gcd(prev, target[low])) * target[low];
  }
  let dp = new Array(full + 1).fill(Infinity); // dp[mask]: min cost so that the targets in mask are covered
  dp[0] = 0;
  const cost = new Array(full + 1).fill(0);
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
};

module.exports = { minimumIncrements };
