from typing import List


class Solution:
    def maxScore(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        INF = float("inf")
        low = [[INF] * n for _ in range(m)]  # min over the rectangle (0,0)..(i,j)
        best = -INF
        for i in range(m):
            for j in range(n):
                before = min(low[i - 1][j] if i else INF, low[i][j - 1] if j else INF)
                if before < INF:
                    best = max(best, grid[i][j] - before)
                low[i][j] = min(before, grid[i][j])
        return best
