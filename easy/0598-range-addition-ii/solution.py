from typing import List


class Solution:
    def maxCount(self, m: int, n: int, ops: List[List[int]]) -> int:
        # Every operation covers a top-left rectangle, so the cells covered by
        # all of them (the maximum) form the intersection: min rows x min columns.
        rows, cols = m, n
        for a, b in ops:
            rows = min(rows, a)
            cols = min(cols, b)
        return rows * cols
