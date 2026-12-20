/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var findSubsequences = function (nums) {
  const result = [];
  const path = [];
  const backtrack = (start) => {
    if (path.length >= 2) result.push([...path]);
    const used = new Set(); // values already placed at this position of the path
    for (let i = start; i < nums.length; i++) {
      if ((path.length > 0 && nums[i] < path[path.length - 1]) || used.has(nums[i])) continue;
      used.add(nums[i]);
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };
  backtrack(0);
  return result;
};

module.exports = { findSubsequences };
