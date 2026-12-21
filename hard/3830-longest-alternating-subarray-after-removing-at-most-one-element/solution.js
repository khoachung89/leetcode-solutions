/**
 * @param {number[]} nums
 * @return {number}
 */
var longestAlternating = function (nums) {
  const n = nums.length;
  const sign = (a, b) => (b > a ? 1 : b < a ? -1 : 0); // direction of the step a -> b

  const left = new Array(n).fill(1); // longest alternating subarray ending at i
  for (let i = 1; i < n; i++) {
    const s = sign(nums[i - 1], nums[i]);
    if (s === 0) left[i] = 1;
    else if (i >= 2 && sign(nums[i - 2], nums[i - 1]) === -s) left[i] = left[i - 1] + 1;
    else left[i] = 2;
  }
  const right = new Array(n).fill(1); // longest alternating subarray starting at i
  for (let i = n - 2; i >= 0; i--) {
    const s = sign(nums[i], nums[i + 1]);
    if (s === 0) right[i] = 1;
    else if (i + 2 < n && sign(nums[i + 1], nums[i + 2]) === -s) right[i] = right[i + 1] + 1;
    else right[i] = 2;
  }

  let best = 0;
  for (const v of left) best = Math.max(best, v);
  // remove nums[i] and glue the run ending at i - 1 to the run starting at i + 1
  for (let i = 1; i < n - 1; i++) {
    const s = sign(nums[i - 1], nums[i + 1]);
    if (s === 0) continue;
    const a = i >= 2 && sign(nums[i - 2], nums[i - 1]) === -s ? left[i - 1] : 1;
    const b = i + 2 < n && sign(nums[i + 1], nums[i + 2]) === -s ? right[i + 1] : 1;
    best = Math.max(best, a + b);
  }
  return best;
};

module.exports = { longestAlternating };
