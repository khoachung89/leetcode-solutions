from typing import List


class Solution:
    def maxConsistentColumns(self, grid: List[List[int]], limit: int) -> int:
        m, n = len(grid), len(grid[0])
        cols = [[grid[r][c] for r in range(m)] for c in range(n)]

        def fits(a: int, b: int) -> bool:
            ca, cb = cols[a], cols[b]
            return all(abs(x - y) <= limit for x, y in zip(ca, cb))

        # best[j] = most columns kept when column j is the last kept one.
        best = [1] * n
        for j in range(n):
            for i in range(j):
                if best[i] + 1 > best[j] and fits(i, j):
                    best[j] = best[i] + 1
        return max(best)
