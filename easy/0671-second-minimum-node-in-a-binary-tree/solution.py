from typing import Optional

from structures import TreeNode


class Solution:
    def findSecondMinimumValue(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return -1
        smallest = root.val  # every parent is the min of its children, so the root is the minimum
        best = -1
        stack = [root]
        while stack:
            node = stack.pop()
            if node is None:
                continue
            if node.val > smallest:
                # A candidate; nothing below it can be smaller, so do not go deeper.
                if best == -1 or node.val < best:
                    best = node.val
                continue
            stack.append(node.left)
            stack.append(node.right)
        return best
