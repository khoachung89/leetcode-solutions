const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function (nums) {
  // Balanced BST holding nums[lo..hi] (inclusive); recursion depth is only O(log n).
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1; // middle element (the left one of two middles)
    return new TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi));
  };
  return build(0, nums.length - 1);
};

module.exports = { sortedArrayToBST };
