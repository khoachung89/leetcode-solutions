from typing import List, Optional

from structures import TreeNode


class Solution:
    def minimumOperations(self, root: Optional[TreeNode]) -> int:
        total = 0
        level = [root] if root else []
        while level:
            total += self._min_swaps([node.val for node in level])
            level = [c for node in level for c in (node.left, node.right) if c]
        return total

    @staticmethod
    def _min_swaps(vals: List[int]) -> int:
        # target[i]: where vals[i] must go in sorted order (values are distinct).
        order = sorted(range(len(vals)), key=lambda i: vals[i])
        target = [0] * len(vals)
        for pos, i in enumerate(order):
            target[i] = pos
        # A cycle of length L in the permutation needs L - 1 swaps.
        seen = [False] * len(vals)
        swaps = 0
        for i in range(len(vals)):
            length = 0
            while not seen[i]:
                seen[i] = True
                i = target[i]
                length += 1
            if length > 0:
                swaps += length - 1
        return swaps
