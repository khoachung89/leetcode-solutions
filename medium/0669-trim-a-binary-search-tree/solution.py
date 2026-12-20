from typing import Optional

from structures import TreeNode


class Solution:
    def trimBST(self, root: Optional[TreeNode], low: int, high: int) -> Optional[TreeNode]:
        # 1. Walk down until the root itself lies in [low, high].
        while root and not (low <= root.val <= high):
            root = root.right if root.val < low else root.left
        if root is None:
            return None
        # 2. Left side: everything is <= high already; cut nodes that are < low.
        node = root
        while node:
            while node.left and node.left.val < low:
                node.left = node.left.right  # the whole left part of node.left is too small too
            node = node.left
        # 3. Right side: everything is >= low already; cut nodes that are > high.
        node = root
        while node:
            while node.right and node.right.val > high:
                node.right = node.right.left
            node = node.right
        return root
