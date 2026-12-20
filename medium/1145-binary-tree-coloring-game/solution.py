from typing import Optional

from structures import TreeNode


class Solution:
    def btreeGameWinningMove(self, root: Optional[TreeNode], n: int, x: int) -> bool:
        # Sizes of the left and right subtrees of the node holding x.
        sizes = [0, 0]

        def count(node: Optional[TreeNode]) -> int:
            if node is None:
                return 0
            left = count(node.left)
            right = count(node.right)
            if node.val == x:
                sizes[0], sizes[1] = left, right
            return left + right + 1

        count(root)
        left, right = sizes
        parent_side = n - left - right - 1
        # Blue takes the neighbour of x that opens the largest region;
        # blue wins if that region holds more than half of all nodes.
        return max(left, right, parent_side) * 2 > n
