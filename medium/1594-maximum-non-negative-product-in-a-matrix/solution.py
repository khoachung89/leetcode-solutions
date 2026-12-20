from typing import List


class Solution:
    def maxProductPath(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # hi[c] / lo[c]: largest / smallest product of a path to the cell in column c
        hi = [0] * n
        lo = [0] * n
        for r in range(m):
            for c in range(n):
                v = grid[r][c]
                if r == 0 and c == 0:
                    hi[c] = lo[c] = v
                    continue
                cands = []
                if r > 0:  # from above (old value of column c)
                    cands += [hi[c] * v, lo[c] * v]
                if c > 0:  # from the left (already updated this row)
                    cands += [hi[c - 1] * v, lo[c - 1] * v]
                hi[c] = max(cands)
                lo[c] = min(cands)
        best = hi[n - 1]
        return -1 if best < 0 else best % 1_000_000_007
