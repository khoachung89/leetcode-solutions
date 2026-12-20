import sys
from typing import Optional

from structures import TreeNode


class Solution:
    def longestUnivaluePath(self, root: Optional[TreeNode]) -> int:
        sys.setrecursionlimit(max(sys.getrecursionlimit(), 30000))  # chains up to 10^4 deep
        best = 0

        def arm(node: Optional[TreeNode]) -> int:
            """Longest downward same-value path (in edges) that starts at node."""
            nonlocal best
            if node is None:
                return 0
            left, right = arm(node.left), arm(node.right)
            # Keep a child's arm only if the child has the same value.
            left = left + 1 if node.left and node.left.val == node.val else 0
            right = right + 1 if node.right and node.right.val == node.val else 0
            best = max(best, left + right)  # path that bends at node
            return max(left, right)  # a parent can extend only one side

        arm(root)
        return best
