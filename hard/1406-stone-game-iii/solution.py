from typing import List


class Solution:
    def stoneGameIII(self, stoneValue: List[int]) -> str:
        n = len(stoneValue)
        # dp[i] = best (own score - opponent score) for the player to move
        # when the stones from i onward remain. Only dp[i+1..i+3] are needed.
        dp = [0] * 4
        for i in range(n - 1, -1, -1):
            best = float("-inf")
            take = 0
            for k in range(3):
                if i + k >= n:
                    break
                take += stoneValue[i + k]
                best = max(best, take - dp[(i + k + 1) % 4])
            dp[i % 4] = best
        diff = dp[0]
        if diff > 0:
            return "Alice"
        if diff < 0:
            return "Bob"
        return "Tie"
