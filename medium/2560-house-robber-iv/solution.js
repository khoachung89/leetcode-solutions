/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minCapability = function (nums, k) {
  const can = (cap) => {
    // Greedy: take every affordable house as early as possible, skipping its neighbour.
    let taken = 0;
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] <= cap) {
        if (++taken >= k) return true;
        i++;
      }
    }
    return false;
  };
  let lo = Math.min(...nums), hi = Math.max(...nums);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (can(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minCapability };
