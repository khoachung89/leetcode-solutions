from functools import lru_cache
from typing import List


class Solution:
    def minimumSum(self, grid: List[List[int]]) -> int:
        n, m = len(grid), len(grid[0])

        @lru_cache(maxsize=None)
        def area(r0: int, r1: int, c0: int, c1: int) -> int:
            """Bounding-box area of the ones in rows [r0, r1) and columns [c0, c1); 0 if none."""
            top, bottom, left, right = n, -1, m, -1
            for r in range(r0, r1):
                row = grid[r]
                for c in range(c0, c1):
                    if row[c]:
                        top, bottom = min(top, r), max(bottom, r)
                        left, right = min(left, c), max(right, c)
            return 0 if bottom < 0 else (bottom - top + 1) * (right - left + 1)

        best = float("inf")
        # three horizontal strips / three vertical strips
        for i in range(1, n):
            for j in range(i + 1, n):
                best = min(best, area(0, i, 0, m) + area(i, j, 0, m) + area(j, n, 0, m))
        for i in range(1, m):
            for j in range(i + 1, m):
                best = min(best, area(0, n, 0, i) + area(0, n, i, j) + area(0, n, j, m))
        # one full strip on one side, the other side split in two
        for i in range(1, n):
            for j in range(1, m):
                best = min(best, area(0, i, 0, m) + area(i, n, 0, j) + area(i, n, j, m))  # top whole
                best = min(best, area(i, n, 0, m) + area(0, i, 0, j) + area(0, i, j, m))  # bottom whole
                best = min(best, area(0, n, 0, j) + area(0, i, j, m) + area(i, n, j, m))  # left whole
                best = min(best, area(0, n, j, m) + area(0, i, 0, j) + area(i, n, 0, j))  # right whole
        return best
