class Solution:
    def numSquares(self, n: int) -> int:
        # dp[i] = fewest perfect squares that add up to i (complete knapsack)
        dp = [0] + [n] * n  # n ones always work, so n is a safe upper bound
        for i in range(1, n + 1):
            j = 1
            while j * j <= i:
                if dp[i - j * j] + 1 < dp[i]:
                    dp[i] = dp[i - j * j] + 1
                j += 1
        return dp[n]
