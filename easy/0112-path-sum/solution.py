from typing import Optional

from structures import TreeNode


class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        # Each entry: a node and the amount still needed when we arrive at it.
        stack = [(root, targetSum)] if root else []
        while stack:
            node, need = stack.pop()
            need -= node.val
            if node.left is None and node.right is None and need == 0:
                return True
            if node.right:
                stack.append((node.right, need))
            if node.left:
                stack.append((node.left, need))
        return False
