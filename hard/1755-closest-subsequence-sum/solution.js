/**
 * @param {number[]} nums
 * @param {number} goal
 * @return {number}
 */
var minAbsDifference = function (nums, goal) {
  const subsetSums = (arr) => {
    const sums = [0];
    for (const x of arr) {
      const m = sums.length;
      for (let i = 0; i < m; i++) sums.push(sums[i] + x);
    }
    return sums;
  };
  const half = nums.length >> 1;
  const left = subsetSums(nums.slice(0, half));
  const right = Float64Array.from(subsetSums(nums.slice(half))).sort();
  let best = Math.abs(goal);
  for (const s of left) {
    const need = goal - s;
    let lo = 0, hi = right.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (right[mid] < need) lo = mid + 1;
      else hi = mid;
    }
    if (lo < right.length) best = Math.min(best, right[lo] - need);
    if (lo > 0) best = Math.min(best, need - right[lo - 1]);
    if (best === 0) return 0;
  }
  return best;
};

module.exports = { minAbsDifference };
