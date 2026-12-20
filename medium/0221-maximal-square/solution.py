from typing import List


class Solution:
    def maximalSquare(self, matrix: List[List[str]]) -> int:
        cols = len(matrix[0])
        # dp[j] = side of the largest all-'1' square whose bottom-right corner is (row, j).
        dp = [0] * (cols + 1)
        best = 0
        for row in matrix:
            diag = 0  # dp value of (row - 1, j - 1)
            for j in range(1, cols + 1):
                above = dp[j]
                if row[j - 1] == "1":
                    dp[j] = min(dp[j], dp[j - 1], diag) + 1
                    best = max(best, dp[j])
                else:
                    dp[j] = 0
                diag = above
        return best * best
