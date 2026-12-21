from math import isqrt
from typing import List

MOD = 10**9 + 7


class Solution:
    def numberOfRoutes(self, grid: List[str], d: int) -> int:
        n, m = len(grid), len(grid[0])
        up = isqrt(d * d - 1)  # max column shift when moving one row up

        def window(vals: List[int], r: int, radius: int) -> List[int]:
            # out[c] = sum of vals[c - radius .. c + radius] for open cells of row r
            pre = [0] * (m + 1)
            for c in range(m):
                pre[c + 1] = (pre[c] + vals[c]) % MOD
            out = [0] * m
            for c in range(m):
                if grid[r][c] == '.':
                    lo, hi = max(0, c - radius), min(m - 1, c + radius)
                    out[c] = (pre[hi + 1] - pre[lo]) % MOD
            return out

        # enter[c]: ways to arrive in cell c of the current row (start or move up)
        enter = [1 if ch == '.' else 0 for ch in grid[n - 1]]
        for r in range(n - 1, -1, -1):
            # ready[c]: ways to stand on c after at most one sideways move in this row
            ready = window(enter, r, d)
            if r == 0:
                return sum(ready) % MOD
            enter = window(ready, r - 1, up)
        return 0
