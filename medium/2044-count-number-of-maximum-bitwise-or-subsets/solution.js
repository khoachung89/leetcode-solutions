/**
 * @param {number[]} nums
 * @return {number}
 */
function countMaxOrSubsets(nums) {
  let target = 0;
  for (const x of nums) target |= x; // the OR of everything is the largest possible OR
  const n = nums.length;

  const dfs = (i, current) => {
    // every way of choosing among the rest keeps the OR at target
    if (current === target) return 2 ** (n - i);
    if (i === n) return 0;
    return dfs(i + 1, current | nums[i]) + dfs(i + 1, current);
  };

  return dfs(0, 0);
}

module.exports = { countMaxOrSubsets };
