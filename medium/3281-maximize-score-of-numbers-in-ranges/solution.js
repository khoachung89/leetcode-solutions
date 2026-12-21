/**
 * @param {number[]} start
 * @param {number} d
 * @return {number}
 */
var maxPossibleScore = function (start, d) {
  const a = [...start].sort((x, y) => x - y);
  const n = a.length;
  const feasible = (gap) => {
    // place each pick as low as possible while keeping at least `gap` from the previous one
    let cur = a[0];
    for (let i = 1; i < n; i++) {
      cur = Math.max(cur + gap, a[i]);
      if (cur > a[i] + d) return false;
    }
    return true;
  };
  let lo = 0;
  let hi = Math.floor((a[n - 1] + d - a[0]) / (n - 1));
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (feasible(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxPossibleScore };
