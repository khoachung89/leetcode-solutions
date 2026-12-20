import sys
from typing import Optional

from structures import TreeNode


class Solution:
    def sufficientSubset(self, root: Optional[TreeNode], limit: int) -> Optional[TreeNode]:
        sys.setrecursionlimit(max(10000, sys.getrecursionlimit()))

        def keep(node: TreeNode, above: int) -> bool:
            # True when some root-to-leaf path through node reaches the limit.
            total = above + node.val
            if node.left is None and node.right is None:
                return total >= limit
            left_ok = node.left is not None and keep(node.left, total)
            right_ok = node.right is not None and keep(node.right, total)
            if not left_ok:
                node.left = None
            if not right_ok:
                node.right = None
            return left_ok or right_ok  # a node whose children are all cut is cut too

        return root if root is not None and keep(root, 0) else None
