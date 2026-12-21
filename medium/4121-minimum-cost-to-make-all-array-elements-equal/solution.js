/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function (nums) {
  const n = nums.length;
  let best = Infinity;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j + 1 < n && nums[j + 1] === nums[i]) j++;
    const length = j - i + 1;
    // A single element at either end can never be the source of an operation.
    if (!(length === 1 && (i === 0 || i === n - 1))) {
      best = Math.min(best, nums[i] * (n - length));
    }
    i = j + 1;
  }
  return best;
};

module.exports = { minCost };
