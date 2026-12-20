from typing import List


class Solution:
    def minCost(self, n: int, cuts: List[int]) -> int:
        pts = [0] + sorted(cuts) + [n]
        m = len(pts)
        # dp[i][j] = cheapest way to make every cut strictly between pts[i] and pts[j]
        dp = [[0] * m for _ in range(m)]
        for gap in range(2, m):
            for i in range(m - gap):
                j = i + gap
                dp[i][j] = pts[j] - pts[i] + min(dp[i][k] + dp[k][j] for k in range(i + 1, j))
        return dp[0][m - 1]
