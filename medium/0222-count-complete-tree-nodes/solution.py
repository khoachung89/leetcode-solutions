from typing import Optional

from structures import TreeNode


class Solution:
    def countNodes(self, root: Optional[TreeNode]) -> int:
        def left_height(node: Optional[TreeNode]) -> int:
            h = 0
            while node:
                h += 1
                node = node.left
            return h

        count = 0
        node = root
        while node:
            lh = left_height(node.left)
            rh = left_height(node.right)
            if lh == rh:
                # Left subtree is perfect with lh levels: 2^lh - 1 nodes, plus this node.
                count += 1 << lh
                node = node.right
            else:
                # Right subtree is perfect with rh levels: 2^rh - 1 nodes, plus this node.
                count += 1 << rh
                node = node.left
        return count
