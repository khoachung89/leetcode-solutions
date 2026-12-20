from typing import Optional

from structures import TreeNode


class Solution:
    def sumRootToLeaf(self, root: Optional[TreeNode]) -> int:
        total = 0
        # Each entry: a node and the number read on the path above it.
        stack = [(root, 0)] if root else []
        while stack:
            node, above = stack.pop()
            cur = above * 2 + node.val  # append this node's bit
            if node.left is None and node.right is None:
                total += cur
                continue
            if node.left:
                stack.append((node.left, cur))
            if node.right:
                stack.append((node.right, cur))
        return total
