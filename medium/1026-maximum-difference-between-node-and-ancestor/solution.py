from typing import Optional

from structures import TreeNode


class Solution:
    def maxAncestorDiff(self, root: Optional[TreeNode]) -> int:
        best = 0
        # Each entry: a node and the smallest / largest value on the path from the root to it.
        stack = [(root, root.val, root.val)] if root else []
        while stack:
            node, lo, hi = stack.pop()
            lo, hi = min(lo, node.val), max(hi, node.val)
            best = max(best, hi - lo)
            for child in (node.left, node.right):
                if child:
                    stack.append((child, lo, hi))
        return best
