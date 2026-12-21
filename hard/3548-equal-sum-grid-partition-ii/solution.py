from collections import Counter
from typing import List


class Solution:
    def canPartitionGrid(self, grid: List[List[int]]) -> bool:
        transposed = [list(col) for col in zip(*grid)]
        return self._horizontal(grid) or self._horizontal(transposed)

    def _horizontal(self, g: List[List[int]]) -> bool:
        m, n = len(g), len(g[0])
        row_sum = [sum(r) for r in g]
        total = sum(row_sum)
        top_cnt, bot_cnt = Counter(), Counter()
        for r in g:
            bot_cnt.update(r)
        top = 0

        def removable(r1: int, r2: int, cnt: Counter, diff: int) -> bool:
            # Can a cell worth diff leave rows r1..r2 (all columns) connected?
            h = r2 - r1 + 1
            if h >= 2 and n >= 2:
                return cnt[diff] > 0
            if h == 1:
                return g[r1][0] == diff or g[r1][n - 1] == diff
            return g[r1][0] == diff or g[r2][0] == diff  # a single column

        for i in range(m - 1):  # cut below row i
            top += row_sum[i]
            top_cnt.update(g[i])
            bot_cnt.subtract(g[i])
            bottom = total - top
            if top == bottom:
                return True
            if top > bottom and removable(0, i, top_cnt, top - bottom):
                return True
            if bottom > top and removable(i + 1, m - 1, bot_cnt, bottom - top):
                return True
        return False
