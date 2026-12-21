from typing import List


class Solution:
    def minAbsDiff(self, grid: List[List[int]], k: int) -> List[List[int]]:
        m, n = len(grid), len(grid[0])
        ans = [[0] * (n - k + 1) for _ in range(m - k + 1)]
        for i in range(m - k + 1):
            for j in range(n - k + 1):
                vals = sorted({grid[r][c] for r in range(i, i + k) for c in range(j, j + k)})
                best = 0
                if len(vals) > 1:
                    best = min(vals[t + 1] - vals[t] for t in range(len(vals) - 1))
                ans[i][j] = best
        return ans
