from typing import Optional

from structures import TreeNode


class Solution:
    def distributeCoins(self, root: Optional[TreeNode]) -> int:
        moves = 0

        def excess(node: Optional[TreeNode]) -> int:
            # Coins the subtree has beyond one per node (negative: coins it still needs).
            nonlocal moves
            if node is None:
                return 0
            left = excess(node.left)
            right = excess(node.right)
            moves += abs(left) + abs(right)  # each surplus/deficit coin crosses that edge once
            return node.val - 1 + left + right

        excess(root)
        return moves
