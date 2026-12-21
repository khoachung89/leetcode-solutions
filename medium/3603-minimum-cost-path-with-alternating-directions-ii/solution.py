from typing import List


class Solution:
    def minCost(self, m: int, n: int, waitCost: List[List[int]]) -> int:
        # Moves and waits alternate, so every cell on the path except the first
        # and the last costs its entry price plus one wait.
        inf = float("inf")
        dp = [inf] * n  # dp[j] = cheapest cost to stand on (i, j), wait included
        for i in range(m):
            for j in range(n):
                if i == 0 and j == 0:
                    dp[0] = 1
                    continue
                best = dp[j]  # from above
                if j > 0 and dp[j - 1] < best:
                    best = dp[j - 1]  # from the left
                cell = (i + 1) * (j + 1)
                if not (i == m - 1 and j == n - 1):
                    cell += waitCost[i][j]
                dp[j] = best + cell
        return dp[n - 1]
