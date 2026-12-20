from typing import Optional

from structures import TreeNode


class Solution:
    def convertBST(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        # Reverse in-order (right, node, left) visits values from largest to smallest.
        running = 0
        stack = []
        node = root
        while stack or node:
            while node:
                stack.append(node)
                node = node.right
            node = stack.pop()
            running += node.val  # sum of every value >= this one
            node.val = running
            node = node.left
        return root
