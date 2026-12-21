/**
 * @param {number[][]} lists
 * @return {number}
 */
var minMergeCost = function (lists) {
  const n = lists.length;
  const full = (1 << n) - 1;
  const all = [];
  for (const l of lists) for (const v of l) all.push(v);
  all.sort((a, b) => a - b);
  const upperBound = (arr, v) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] <= v) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const size = new Array(full + 1).fill(0);
  const median = new Array(full + 1).fill(0);
  for (let mask = 1; mask <= full; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    size[mask] = size[mask & (mask - 1)] + lists[low].length;
    const need = ((size[mask] - 1) >> 1) + 1;
    const members = [];
    for (let i = 0; i < n; i++) if ((mask >> i) & 1) members.push(lists[i]);
    let lo = 0, hi = all.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let cnt = 0;
      for (const l of members) cnt += upperBound(l, all[mid]);
      if (cnt >= need) hi = mid;
      else lo = mid + 1;
    }
    median[mask] = all[lo];
  }
  const dp = new Array(full + 1).fill(Infinity);
  for (let i = 0; i < n; i++) dp[1 << i] = 0;
  for (let mask = 1; mask <= full; mask++) {
    if ((mask & (mask - 1)) === 0) continue;
    const low = mask & -mask;
    let best = Infinity;
    for (let sub = (mask - 1) & mask; sub > 0; sub = (sub - 1) & mask) {
      if ((sub & low) === 0) continue;
      const rest = mask ^ sub;
      const cost = dp[sub] + dp[rest] + Math.abs(median[sub] - median[rest]);
      if (cost < best) best = cost;
    }
    dp[mask] = best + size[mask];
  }
  return dp[full];
};

module.exports = { minMergeCost };
