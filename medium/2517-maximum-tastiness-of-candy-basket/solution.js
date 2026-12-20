/**
 * @param {number[]} price
 * @param {number} k
 * @return {number}
 */
var maximumTastiness = function (price, k) {
  const p = [...price].sort((a, b) => a - b);
  // Greedily pick the cheapest candy, then the next one at least `gap` more expensive.
  const can = (gap) => {
    let count = 1;
    let last = p[0];
    for (let i = 1; i < p.length; i++) {
      if (p[i] - last >= gap) {
        count++;
        last = p[i];
        if (count >= k) return true;
      }
    }
    return count >= k;
  };
  let lo = 0;
  let hi = Math.floor((p[p.length - 1] - p[0]) / (k - 1));
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (can(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maximumTastiness };
