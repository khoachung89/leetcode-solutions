/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
var countRangeSum = function (nums, lower, upper) {
  const n = nums.length;
  const pre = new Array(n + 1);
  pre[0] = 0;
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i]; // stays below 2^53
  const tmp = new Array(n + 1);

  // Count pairs i < j in pre[lo, hi) with lower <= pre[j] - pre[i] <= upper,
  // and leave pre[lo, hi) sorted.
  const sortCount = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sortCount(lo, mid) + sortCount(mid, hi);
    let a = mid;
    let b = mid;
    for (let i = lo; i < mid; i++) {
      while (a < hi && pre[a] - pre[i] < lower) a++;
      while (b < hi && pre[b] - pre[i] <= upper) b++;
      count += b - a;
    }
    let i = lo;
    let j = mid;
    let t = lo;
    while (i < mid || j < hi) {
      if (j >= hi || (i < mid && pre[i] <= pre[j])) tmp[t++] = pre[i++];
      else tmp[t++] = pre[j++];
    }
    for (let x = lo; x < hi; x++) pre[x] = tmp[x];
    return count;
  };

  return sortCount(0, n + 1);
};

module.exports = { countRangeSum };
