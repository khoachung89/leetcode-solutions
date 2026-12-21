/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var minimumSumSubarray = function (nums, l, r) {
  const n = nums.length;
  let best = -1;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = i; j < Math.min(n, i + r); j++) {
      s += nums[j];
      if (j - i + 1 >= l && s > 0 && (best === -1 || s < best)) best = s;
    }
  }
  return best;
};

module.exports = { minimumSumSubarray };
