from typing import List


class Solution:
    def minScoreTriangulation(self, values: List[int]) -> int:
        n = len(values)
        # dp[i][j]: cheapest triangulation of the sub-polygon with vertices i..j.
        dp = [[0] * n for _ in range(n)]
        for length in range(2, n):  # j - i
            for i in range(n - length):
                j = i + length
                best = float("inf")
                for k in range(i + 1, j):  # k: third vertex of the triangle on edge (i, j)
                    cost = dp[i][k] + dp[k][j] + values[i] * values[k] * values[j]
                    if cost < best:
                        best = cost
                dp[i][j] = best
        return dp[0][n - 1]
