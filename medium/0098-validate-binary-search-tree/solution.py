from typing import Optional

from structures import TreeNode


class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        # Each entry: a node and the open interval (lo, hi) its value must lie in.
        stack = [(root, float("-inf"), float("inf"))]
        while stack:
            node, lo, hi = stack.pop()
            if node is None:
                continue
            if not lo < node.val < hi:
                return False
            stack.append((node.left, lo, node.val))  # left side: smaller than node
            stack.append((node.right, node.val, hi))  # right side: larger than node
        return True
