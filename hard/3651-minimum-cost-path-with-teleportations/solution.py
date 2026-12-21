from typing import List


class Solution:
    def minCost(self, grid: List[List[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        INF = float("inf")
        cells = sorted(((grid[i][j], i, j) for i in range(m) for j in range(n)), reverse=True)
        dp = None
        for t in range(k + 1):
            # tele[i][j]: cheapest way to land on (i, j) by a teleport after round t - 1
            tele = [[INF] * n for _ in range(m)]
            if dp is not None:
                best = INF
                idx = 0
                while idx < len(cells):
                    v = cells[idx][0]
                    j2 = idx
                    while j2 < len(cells) and cells[j2][0] == v:
                        _, i, j = cells[j2]
                        best = min(best, dp[i][j])
                        j2 += 1
                    for p in range(idx, j2):
                        _, i, j = cells[p]
                        tele[i][j] = best
                    idx = j2
            cur = [[INF] * n for _ in range(m)]
            for i in range(m):
                for j in range(n):
                    if i == 0 and j == 0:
                        c = 0
                    else:
                        c = tele[i][j]
                        if i > 0:
                            c = min(c, cur[i - 1][j] + grid[i][j])
                        if j > 0:
                            c = min(c, cur[i][j - 1] + grid[i][j])
                    cur[i][j] = c
            dp = cur
        return dp[m - 1][n - 1]
