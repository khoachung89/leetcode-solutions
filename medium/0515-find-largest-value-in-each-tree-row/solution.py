from typing import List, Optional

from structures import TreeNode


class Solution:
    def largestValues(self, root: Optional[TreeNode]) -> List[int]:
        result: List[int] = []
        level = [root] if root else []
        while level:
            # One whole row at a time: record its maximum, then build the next row.
            result.append(max(node.val for node in level))
            level = [child for node in level for child in (node.left, node.right) if child]
        return result
