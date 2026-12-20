from typing import Optional

from structures import TreeNode


class Solution:
    def widthOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        # BFS with heap-style positions: children of position p are 2p and 2p + 1.
        # Positions are re-based on every level (minus the level's first position) so
        # they stay below about twice the width instead of growing like 2^depth.
        best = 0
        level = [(root, 0)] if root else []
        while level:
            first = level[0][1]
            best = max(best, level[-1][1] - first + 1)
            nxt = []
            for node, pos in level:
                p = pos - first
                if node.left:
                    nxt.append((node.left, 2 * p))
                if node.right:
                    nxt.append((node.right, 2 * p + 1))
            level = nxt
        return best
