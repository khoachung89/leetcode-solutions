from functools import lru_cache
from typing import List, Optional

from structures import TreeNode


class Solution:
    def generateTrees(self, n: int) -> List[Optional[TreeNode]]:
        @lru_cache(maxsize=None)
        def build(lo: int, hi: int) -> List[Optional[TreeNode]]:
            """All BSTs holding exactly the values lo..hi (one empty tree if lo > hi)."""
            if lo > hi:
                return [None]
            trees = []
            for root in range(lo, hi + 1):
                for left in build(lo, root - 1):
                    for right in build(root + 1, hi):
                        # Subtrees are shared between results; they are never modified.
                        trees.append(TreeNode(root, left, right))
            return trees

        return build(1, n) if n > 0 else []
