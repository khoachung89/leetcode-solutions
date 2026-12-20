from typing import List


class Solution:
    def orderOfLargestPlusSign(self, n: int, mines: List[List[int]]) -> int:
        # dp[r][c] ends as the shortest of the four arms of ones through (r, c).
        dp = [[n] * n for _ in range(n)]
        for r, c in mines:
            dp[r][c] = 0
        for i in range(n):
            # Four sweeps share one loop: along row i (both ways) and column i (both ways).
            left = right = up = down = 0
            for j in range(n):
                k = n - 1 - j
                left = left + 1 if dp[i][j] else 0  # run of ones ending at (i, j) from the left
                dp[i][j] = min(dp[i][j], left)
                right = right + 1 if dp[i][k] else 0  # from the right
                dp[i][k] = min(dp[i][k], right)
                up = up + 1 if dp[j][i] else 0  # from above
                dp[j][i] = min(dp[j][i], up)
                down = down + 1 if dp[k][i] else 0  # from below
                dp[k][i] = min(dp[k][i], down)
        return max(max(row) for row in dp)
