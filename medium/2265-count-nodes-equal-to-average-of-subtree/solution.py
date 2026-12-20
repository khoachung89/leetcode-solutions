import sys
from typing import Optional, Tuple

from structures import TreeNode

sys.setrecursionlimit(10000)  # a chain of 1000 nodes is deeper than Python's default allows


class Solution:
    def averageOfSubtree(self, root: Optional[TreeNode]) -> int:
        count = 0

        def dfs(node: Optional[TreeNode]) -> Tuple[int, int]:
            # Returns (sum of values, number of nodes) of the subtree.
            nonlocal count
            if node is None:
                return 0, 0
            ls, lc = dfs(node.left)
            rs, rc = dfs(node.right)
            s, c = ls + rs + node.val, lc + rc + 1
            if s // c == node.val:
                count += 1
            return s, c

        dfs(root)
        return count
