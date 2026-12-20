from typing import Optional

from structures import TreeNode


class Solution:
    def minDiffInBST(self, root: Optional[TreeNode]) -> int:
        # In-order traversal of a BST visits values in sorted order, so the closest
        # pair is always two consecutive visits.
        best = float("inf")
        prev = None
        stack = []
        node = root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            if prev is not None:
                best = min(best, node.val - prev)
            prev = node.val
            node = node.right
        return int(best)
