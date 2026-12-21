from typing import List


class Solution:
    def maxPathScore(self, grid: List[List[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        # a path visits m + n - 1 cells, so a larger budget changes nothing
        k = min(k, m + n - 1)
        NEG = -1
        # dp[j][c]: best score reaching (row, j) with total cost exactly c, -1 if impossible
        dp = [[NEG] * (k + 1) for _ in range(n)]
        for i in range(m):
            row = grid[i]
            for j in range(n):
                v = row[j]
                c = 1 if v else 0
                cur = [NEG] * (k + 1)
                if i == 0 and j == 0:
                    if c <= k:
                        cur[c] = v
                else:
                    up = dp[j] if i > 0 else None
                    lf = dp[j - 1] if j > 0 else None
                    for t in range(c, k + 1):
                        b = NEG
                        if up is not None and up[t - c] > b:
                            b = up[t - c]
                        if lf is not None and lf[t - c] > b:
                            b = lf[t - c]
                        if b >= 0:
                            cur[t] = b + v
                dp[j] = cur
        return max(dp[n - 1])
