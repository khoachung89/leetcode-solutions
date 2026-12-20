/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var combinationSum4 = function (nums, target) {
  // ways[t]: number of ordered sequences of nums that add up to t.
  // Intermediate counts may exceed 2^53, so add modulo 2^32 (| 0):
  // the final answer fits in a 32-bit int, so it comes out exact.
  const ways = new Array(target + 1).fill(0);
  ways[0] = 1;
  for (let t = 1; t <= target; t++) {
    for (const x of nums) {
      if (x <= t) ways[t] = (ways[t] + ways[t - x]) | 0; // sequences whose last element is x
    }
  }
  return ways[target];
};

module.exports = { combinationSum4 };
