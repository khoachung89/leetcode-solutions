/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSum = function (nums) {
  const n = nums.length;
  let best = -1;
  for (let j = 1; j < n - 1; j++) {
    let left = Infinity, right = Infinity;
    for (let i = 0; i < j; i++) left = Math.min(left, nums[i]); // smallest before the peak
    for (let k = j + 1; k < n; k++) right = Math.min(right, nums[k]); // smallest after the peak
    if (left < nums[j] && right < nums[j]) {
      const total = left + nums[j] + right;
      if (best === -1 || total < best) best = total;
    }
  }
  return best;
};

module.exports = { minimumSum };
