/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
var minimizeMax = function (nums, p) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  // Greedy: pair neighbours from the left whenever their gap fits.
  const pairsWithin = (limit) => {
    let count = 0;
    for (let i = 1; i < n; ) {
      if (a[i] - a[i - 1] <= limit) {
        count++;
        i += 2;
      } else i++;
    }
    return count;
  };
  let lo = 0;
  let hi = n ? a[n - 1] - a[0] : 0;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (pairsWithin(mid) >= p) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimizeMax };
