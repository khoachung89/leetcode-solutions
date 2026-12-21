from typing import List


class Solution:
    def zigzagTraversal(self, grid: List[List[int]]) -> List[int]:
        result = []
        take = True  # the skip pattern runs across row boundaries
        for r, row in enumerate(grid):
            cells = row if r % 2 == 0 else reversed(row)
            for v in cells:
                if take:
                    result.append(v)
                take = not take
        return result
