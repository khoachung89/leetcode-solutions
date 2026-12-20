from typing import Optional

from structures import TreeNode


class Solution:
    def isUnivalTree(self, root: Optional[TreeNode]) -> bool:
        # Every node must hold the root's value.
        target = root.val
        stack = [root]
        while stack:
            node = stack.pop()
            if node is None:
                continue
            if node.val != target:
                return False
            stack.append(node.left)
            stack.append(node.right)
        return True
