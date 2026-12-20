from typing import Optional

from structures import NaryNode  # LeetCode calls this class Node


class Solution:
    def maxDepth(self, root: Optional[NaryNode]) -> int:
        if root is None:
            return 0
        # BFS: count the levels; each round replaces the level by all its children.
        depth, level = 0, [root]
        while level:
            depth += 1
            level = [child for node in level for child in (node.children or [])]
        return depth
