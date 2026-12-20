from typing import Optional

from structures import TreeNode


class Solution:
    def goodNodes(self, root: Optional[TreeNode]) -> int:
        # Each entry: a node and the largest value on the path from the root down to its parent.
        count = 0
        stack = [(root, float("-inf"))] if root else []
        while stack:
            node, best = stack.pop()
            if node.val >= best:
                count += 1
                best = node.val
            if node.left:
                stack.append((node.left, best))
            if node.right:
                stack.append((node.right, best))
        return count
