from typing import List

MOD = 10**9 + 7


class Solution:
    def uniquePaths(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # right[i][j] / down[i][j]: ways to enter (i, j) moving right / down
        right = [[0] * (n + 1) for _ in range(m + 1)]
        down = [[0] * (n + 1) for _ in range(m + 1)]
        right[0][0] = 1
        for i in range(m):
            for j in range(n):
                r, d = right[i][j], down[i][j]
                if r == 0 and d == 0:
                    continue
                if grid[i][j] == 0:
                    t = (r + d) % MOD
                    right[i][j + 1] = (right[i][j + 1] + t) % MOD
                    down[i + 1][j] = (down[i + 1][j] + t) % MOD
                else:
                    # a mirror turns right-moving into down-moving and vice versa
                    down[i + 1][j] = (down[i + 1][j] + r) % MOD
                    right[i][j + 1] = (right[i][j + 1] + d) % MOD
        return (right[m - 1][n - 1] + down[m - 1][n - 1]) % MOD
