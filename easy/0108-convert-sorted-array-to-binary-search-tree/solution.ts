import { TreeNode } from "../../tools/ts/structures";

export function sortedArrayToBST(nums: number[]): TreeNode | null {
  // Balanced BST holding nums[lo..hi] (inclusive); recursion depth is only O(log n).
  const build = (lo: number, hi: number): TreeNode | null => {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1; // middle element (the left one of two middles)
    return new TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi));
  };
  return build(0, nums.length - 1);
}
