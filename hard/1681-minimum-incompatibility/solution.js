/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumIncompatibility = function (nums, k) {
  const n = nums.length;
  const size = n / k;
  if (size === 1) return 0;
  // A value that appears more than k times cannot be spread over k groups.
  const freq = new Map();
  for (const v of nums) {
    freq.set(v, (freq.get(v) || 0) + 1);
    if (freq.get(v) > k) return -1;
  }
  const full = (1 << n) - 1;
  const INF = Infinity;

  // cost[mask] for every valid group: exactly `size` indexes, all values distinct.
  const cost = new Int32Array(full + 1);
  const byLow = Array.from({ length: n }, () => []); // valid groups by lowest index
  for (let mask = 1; mask <= full; mask++) {
    let cnt = 0;
    let seen = 0; // values are 1..n, so a bitmask of values works
    let lo = Infinity;
    let hi = -Infinity;
    let ok = true;
    let low = -1;
    for (let i = 0; i < n && ok; i++) {
      if ((mask >> i) & 1) {
        if (low < 0) low = i;
        cnt++;
        const v = nums[i];
        if ((seen >> v) & 1) ok = false;
        seen |= 1 << v;
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
    }
    if (!ok || cnt !== size) continue;
    cost[mask] = hi - lo;
    byLow[low].push(mask);
  }

  // dp[mask]: least total incompatibility for filling the indexes in mask with
  // whole groups. The next group always takes the lowest free index.
  const dp = new Float64Array(full + 1).fill(INF);
  dp[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    if (dp[mask] === INF) continue;
    const free = full ^ mask;
    const low = 31 - Math.clz32(free & -free);
    for (const g of byLow[low]) {
      if ((g & mask) === 0) {
        const val = dp[mask] + cost[g];
        if (val < dp[mask | g]) dp[mask | g] = val;
      }
    }
  }
  return dp[full] === INF ? -1 : dp[full];
};

module.exports = { minimumIncompatibility };
