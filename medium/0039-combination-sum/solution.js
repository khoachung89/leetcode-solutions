/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function (candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];

  const backtrack = (start, remaining) => {
    if (remaining === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < nums.length; i++) {
      if (nums[i] > remaining) break; // sorted, so every later candidate is too big as well
      path.push(nums[i]);
      backtrack(i, remaining - nums[i]); // i, not i + 1: the same number may be reused
      path.pop();
    }
  };

  backtrack(0, target);
  return result;
};

module.exports = { combinationSum };
