from typing import Optional

from structures import TreeNode


class Solution:
    def maxLevelSum(self, root: Optional[TreeNode]) -> int:
        best_sum, best_level = float("-inf"), 0
        level = 0
        queue = [root]
        while queue:
            level += 1
            s = sum(node.val for node in queue)
            if s > best_sum:  # strict: keep the smallest level on ties
                best_sum, best_level = s, level
            nxt = []
            for node in queue:
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            queue = nxt
        return best_level
