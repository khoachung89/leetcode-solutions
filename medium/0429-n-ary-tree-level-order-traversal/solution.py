from typing import List, Optional

from structures import NaryNode  # LeetCode calls this class Node


class Solution:
    def levelOrder(self, root: Optional[NaryNode]) -> List[List[int]]:
        result: List[List[int]] = []
        level = [root] if root else []
        while level:
            result.append([node.val for node in level])
            # The next level is every child of this level, left to right.
            level = [child for node in level for child in (node.children or [])]
        return result
