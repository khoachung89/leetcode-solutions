from typing import List


class Solution:
    def numberOfPaths(self, grid: List[List[int]], k: int) -> int:
        MOD = 1_000_000_007
        n = len(grid[0])
        # dp[j][r] = paths reaching (current row, j) whose sum % k == r.
        dp = [[0] * k for _ in range(n)]
        for i, row in enumerate(grid):
            new = [[0] * k for _ in range(n)]
            for j, v in enumerate(row):
                cell = new[j]
                if i == 0 and j == 0:
                    cell[v % k] = 1
                    continue
                up = dp[j] if i > 0 else None
                left = new[j - 1] if j > 0 else None
                for r in range(k):
                    ways = (up[r] if up else 0) + (left[r] if left else 0)
                    if ways:
                        nr = (r + v) % k
                        cell[nr] = (cell[nr] + ways) % MOD
            dp = new
        return dp[n - 1][0]
