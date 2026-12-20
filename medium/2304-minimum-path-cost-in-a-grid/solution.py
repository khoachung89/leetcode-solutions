from typing import List


class Solution:
    def minPathCost(self, grid: List[List[int]], moveCost: List[List[int]]) -> int:
        n = len(grid[0])
        dp = grid[0][:]  # dp[j]: cheapest path ending at column j of the current row
        for i in range(1, len(grid)):
            nxt = [0] * n
            for j in range(n):
                best = min(dp[p] + moveCost[grid[i - 1][p]][j] for p in range(n))
                nxt[j] = best + grid[i][j]
            dp = nxt
        return min(dp)
