from typing import Optional

from structures import TreeNode


class Solution:
    def countDominantNodes(self, root: Optional[TreeNode]) -> int:
        count = 0

        def subtree_max(node: Optional[TreeNode]) -> int:
            nonlocal count
            if node is None:
                return 0  # values are at least 1
            below = max(subtree_max(node.left), subtree_max(node.right))
            if node.val >= below:
                count += 1
            return max(node.val, below)

        # The tree is complete, so its height is about log2(n): recursion depth is small.
        subtree_max(root)
        return count
