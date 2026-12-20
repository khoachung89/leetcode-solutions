from typing import Optional

from structures import TreeNode


class Solution:
    def kthLargestLevelSum(self, root: Optional[TreeNode], k: int) -> int:
        # Breadth-first search: one sum per level.
        sums = []
        level = [root]
        while level:
            sums.append(sum(node.val for node in level))
            level = [child for node in level for child in (node.left, node.right) if child]
        if len(sums) < k:
            return -1
        sums.sort(reverse=True)
        return sums[k - 1]
