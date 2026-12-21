// first index with arr[i] >= x
function lowerBound(arr, x) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} numOperations
 * @return {number}
 */
var maxFrequency = function (nums, k, numOperations) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  let best = 0;
  // target equal to an existing value v: its copies are free, the others in [v-k, v+k] cost one operation each
  for (let i = 0; i < n; ) {
    let j = i;
    while (j < n && a[j] === a[i]) j++;
    const reach = lowerBound(a, a[i] + k + 1) - lowerBound(a, a[i] - k);
    best = Math.max(best, Math.min(reach, j - i + numOperations));
    i = j;
  }
  // any target: every element changed, so count the most values inside a window of width 2k
  let left = 0;
  for (let right = 0; right < n; right++) {
    while (a[right] - a[left] > 2 * k) left++;
    best = Math.max(best, Math.min(right - left + 1, numOperations));
  }
  return best;
};

module.exports = { maxFrequency };
