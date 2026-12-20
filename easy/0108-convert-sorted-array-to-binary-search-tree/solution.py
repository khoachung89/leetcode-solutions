from typing import List, Optional

from structures import TreeNode


class Solution:
    def sortedArrayToBST(self, nums: List[int]) -> Optional[TreeNode]:
        def build(lo: int, hi: int) -> Optional[TreeNode]:
            """Balanced BST holding nums[lo..hi] (inclusive)."""
            if lo > hi:
                return None
            mid = (lo + hi) // 2  # middle element (the left one of two middles)
            return TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi))

        return build(0, len(nums) - 1)  # recursion depth is only O(log n)
