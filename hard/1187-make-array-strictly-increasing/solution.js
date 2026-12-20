/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
var makeArrayIncreasing = function (arr1, arr2) {
  const pool = [...new Set(arr2)].sort((a, b) => a - b);
  const firstAbove = (v) => {
    let lo = 0, hi = pool.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pool[mid] <= v) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  // dp: value of the last element so far -> fewest replacements to get there
  let dp = new Map([[-1, 0]]);
  for (const a of arr1) {
    const nxt = new Map();
    const relax = (v, c) => {
      const old = nxt.get(v);
      if (old === undefined || c < old) nxt.set(v, c);
    };
    for (const [last, cost] of dp) {
      if (a > last) relax(a, cost); // keep a
      const k = firstAbove(last);
      if (k < pool.length) relax(pool[k], cost + 1); // replace a
    }
    if (nxt.size === 0) return -1;
    dp = nxt;
  }
  return Math.min(...dp.values());
};

module.exports = { makeArrayIncreasing };
