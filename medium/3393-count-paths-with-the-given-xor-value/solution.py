from typing import List


class Solution:
    def countPathsWithXorValue(self, grid: List[List[int]], k: int) -> int:
        MOD = 10**9 + 7
        m, n = len(grid), len(grid[0])
        # dp[j][x] = number of paths reaching (row, j) whose XOR is x
        dp = [[0] * 16 for _ in range(n)]
        for i in range(m):
            for j in range(n):
                v = grid[i][j]
                ways = [0] * 16
                if i == 0 and j == 0:
                    ways[v] = 1
                else:
                    up = dp[j] if i > 0 else None
                    left = dp[j - 1] if j > 0 else None
                    for x in range(16):
                        total = 0
                        if up is not None:
                            total += up[x]
                        if left is not None:
                            total += left[x]
                        if total:
                            ways[x ^ v] = (ways[x ^ v] + total) % MOD
                dp[j] = ways
        return dp[n - 1][k]
