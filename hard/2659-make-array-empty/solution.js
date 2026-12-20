/**
 * @param {number[]} nums
 * @return {number}
 */
var countOperationsToEmptyArray = function (nums) {
  const n = nums.length;
  const pos = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums[a] - nums[b]);
  let ops = n; // every element is removed once
  for (let i = 1; i < n; i++) {
    // wrap-around: one full lap over the n - i elements still present
    if (pos[i] < pos[i - 1]) ops += n - i;
  }
  return ops;
};

module.exports = { countOperationsToEmptyArray };
