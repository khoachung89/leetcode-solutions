from typing import Optional

from structures import TreeNode


class Solution:
    def sumNumbers(self, root: Optional[TreeNode]) -> int:
        total = 0
        stack = [(root, 0)] if root else []  # node and the number formed above it
        while stack:
            node, above = stack.pop()
            cur = above * 10 + node.val  # append this digit
            if not node.left and not node.right:
                total += cur  # a leaf finishes one number
                continue
            if node.left:
                stack.append((node.left, cur))
            if node.right:
                stack.append((node.right, cur))
        return total
