from typing import Optional

from structures import TreeNode


class Solution:
    def isCousins(self, root: Optional[TreeNode], x: int, y: int) -> bool:
        # BFS one level at a time, remembering the parent of each node in the level.
        level = [(root, None)] if root else []
        while level:
            parents = {}
            next_level = []
            for node, parent in level:
                if node.val in (x, y):
                    parents[node.val] = parent
                for child in (node.left, node.right):
                    if child:
                        next_level.append((child, node))
            if len(parents) == 2:  # same depth: cousins only with different parents
                return parents[x] is not parents[y]
            if parents:  # only one of them on this level: depths differ
                return False
            level = next_level
        return False
