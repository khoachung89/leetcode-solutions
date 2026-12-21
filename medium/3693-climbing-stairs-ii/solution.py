from typing import List


class Solution:
    def climbStairs(self, n: int, costs: List[int]) -> int:
        # dp[j]: cheapest way to stand on step j (step 0 is free)
        dp = [0] * (n + 1)
        for j in range(1, n + 1):
            best = float("inf")
            for jump in range(1, 4):
                i = j - jump
                if i < 0:
                    break
                best = min(best, dp[i] + jump * jump)
            dp[j] = best + costs[j - 1]
        return dp[n]
