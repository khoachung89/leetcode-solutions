/**
 * @param {number[]} nums
 * @return {number}
 */
var medianOfUniquenessArray = function (nums) {
  const n = nums.length;
  const total = (n * (n + 1)) / 2;
  const need = Math.floor((total + 1) / 2); // rank of the (lower) median

  // number of subarrays with at most k distinct values (sliding window)
  const atMost = (k) => {
    const count = new Map();
    let left = 0, res = 0;
    for (let right = 0; right < n; right++) {
      count.set(nums[right], (count.get(nums[right]) || 0) + 1);
      while (count.size > k) {
        const w = nums[left++];
        const c = count.get(w) - 1;
        if (c === 0) count.delete(w);
        else count.set(w, c);
      }
      res += right - left + 1;
    }
    return res;
  };

  let lo = 1, hi = new Set(nums).size;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (atMost(mid) >= need) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { medianOfUniquenessArray };
