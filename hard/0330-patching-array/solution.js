/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number}
 */
var minPatches = function (nums, n) {
  let miss = 1; // every sum in [1, miss) is already reachable
  let i = 0;
  let patches = 0;
  while (miss <= n) {
    if (i < nums.length && nums[i] <= miss) {
      miss += nums[i++]; // extends reach to [1, miss + nums[i])
    } else {
      miss += miss; // patch with miss itself: doubles the reach
      patches++;
    }
  }
  return patches;
};

module.exports = { minPatches };
