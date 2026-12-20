/**
 * @param {number[]} packages
 * @param {number[][]} boxes
 * @return {number}
 */
var minWastedSpace = function (packages, boxes) {
  const MOD = 1000000007;
  packages.sort((a, b) => a - b);
  const n = packages.length;
  let totalPackages = 0;
  for (const p of packages) totalPackages += p;
  // first index in [lo, n) with packages[i] > x
  const upper = (x, lo) => {
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (packages[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let best = -1;
  for (const supplier of boxes) {
    supplier.sort((a, b) => a - b);
    if (supplier[supplier.length - 1] < packages[n - 1]) continue;
    let space = 0; // stays below 2^53 (at most 1e5 * 1e5)
    let start = 0;
    for (const b of supplier) {
      const end = upper(b, start);
      space += (end - start) * b;
      start = end;
      if (start === n) break;
    }
    if (best === -1 || space < best) best = space;
  }
  return best === -1 ? -1 : (best - totalPackages) % MOD;
};

module.exports = { minWastedSpace };
