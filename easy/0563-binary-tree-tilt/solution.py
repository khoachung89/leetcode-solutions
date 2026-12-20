from typing import Optional

from structures import TreeNode


class Solution:
    def findTilt(self, root: Optional[TreeNode]) -> int:
        total = 0

        def subtree_sum(node: Optional[TreeNode]) -> int:
            # Post-order: both child sums are known before the node's tilt is added.
            nonlocal total
            if node is None:
                return 0
            left = subtree_sum(node.left)
            right = subtree_sum(node.right)
            total += abs(left - right)
            return left + right + node.val

        subtree_sum(root)
        return total
