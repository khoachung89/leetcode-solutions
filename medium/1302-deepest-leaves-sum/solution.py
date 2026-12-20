from typing import Optional

from structures import TreeNode


class Solution:
    def deepestLeavesSum(self, root: Optional[TreeNode]) -> int:
        # Level-order traversal; the sum of the last level visited is the answer.
        level = [root] if root else []
        total = 0
        while level:
            total = sum(node.val for node in level)
            level = [child for node in level for child in (node.left, node.right) if child]
        return total
