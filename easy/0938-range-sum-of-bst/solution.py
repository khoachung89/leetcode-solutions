from typing import Optional

from structures import TreeNode


class Solution:
    def rangeSumBST(self, root: Optional[TreeNode], low: int, high: int) -> int:
        total = 0
        stack = [root]
        while stack:
            node = stack.pop()
            if node is None:
                continue
            if node.val < low:
                stack.append(node.right)  # the whole left subtree is even smaller
            elif node.val > high:
                stack.append(node.left)  # the whole right subtree is even larger
            else:
                total += node.val
                stack.append(node.left)
                stack.append(node.right)
        return total
