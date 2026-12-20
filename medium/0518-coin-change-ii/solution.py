from typing import List


class Solution:
    def change(self, amount: int, coins: List[int]) -> int:
        # dp[a] = number of combinations that make amount a with the coins seen so far.
        dp = [0] * (amount + 1)
        dp[0] = 1
        for c in coins:  # coins in the outer loop: each combination is counted once
            for a in range(c, amount + 1):
                dp[a] += dp[a - c]
        return dp[amount]
