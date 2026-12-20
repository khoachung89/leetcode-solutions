/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var smallestDistancePair = function (nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  // number of pairs (i < j) with a[j] - a[i] <= d, by a sliding window
  const countAtMost = (d) => {
    let count = 0;
    let left = 0;
    for (let right = 0; right < n; right++) {
      while (a[right] - a[left] > d) left++;
      count += right - left;
    }
    return count;
  };
  let lo = 0;
  let hi = a[n - 1] - a[0];
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (countAtMost(mid) >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { smallestDistancePair };
