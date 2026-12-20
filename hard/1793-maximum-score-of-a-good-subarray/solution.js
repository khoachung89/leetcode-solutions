/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function (nums, k) {
  const n = nums.length;
  let i = k;
  let j = k;
  let low = nums[k];
  let best = low;
  while (i > 0 || j < n - 1) {
    // Grow toward the larger neighbour so the minimum drops as slowly as possible.
    const left = i > 0 ? nums[i - 1] : -1;
    const right = j < n - 1 ? nums[j + 1] : -1;
    if (left >= right) {
      i--;
      low = Math.min(low, left);
    } else {
      j++;
      low = Math.min(low, right);
    }
    best = Math.max(best, low * (j - i + 1));
  }
  return best;
};

module.exports = { maximumScore };
