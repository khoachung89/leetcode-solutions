from typing import List


class Solution:
    def waysToReachTarget(self, target: int, types: List[List[int]]) -> int:
        MOD = 10**9 + 7
        # dp[s] = ways to score exactly s using the types processed so far.
        dp = [1] + [0] * target
        for count, marks in types:
            # Go from high to low so dp[s - c * marks] still holds the previous types' value.
            for s in range(target, 0, -1):
                total = dp[s]
                for c in range(1, count + 1):
                    if c * marks > s:
                        break
                    total += dp[s - c * marks]
                dp[s] = total % MOD
        return dp[target]
