from typing import Optional

from structures import TreeNode


class Solution:
    def longestZigZag(self, root: Optional[TreeNode]) -> int:
        # Each entry: (node, a, b) where a = length of the zigzag that reached the node
        # by a left step, b = length of the one that reached it by a right step.
        best = 0
        stack = [(root, 0, 0)]
        while stack:
            node, a, b = stack.pop()
            if node is None:
                continue
            best = max(best, a, b)
            # Stepping left continues a path whose last step was right, and vice versa;
            # the other option starts a fresh path of length 1.
            if node.left:
                stack.append((node.left, b + 1, 0))
            if node.right:
                stack.append((node.right, 0, a + 1))
        return best
