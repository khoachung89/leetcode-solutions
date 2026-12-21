from typing import List


class Solution:
    def minOperations(self, nums: List[int], sum: int) -> int:
        INF = float("inf")
        dp = [INF] * (sum + 1)  # dp[s] = fewest operations for a chosen subset summing to s
        dp[0] = 0
        for x in nums:
            # doubling then halving collapses to pure doubling or pure halving
            options = {}
            v, c = x, 0
            while v <= sum:
                options[v] = c
                v, c = v * 2, c + 1
            v, c = x // 2, 1
            while v > 0:
                if v <= sum and v not in options:
                    options[v] = c
                v, c = v // 2, c + 1
            new = dp[:]
            for v, c in options.items():
                for s in range(sum, v - 1, -1):
                    cand = dp[s - v] + c
                    if cand < new[s]:
                        new[s] = cand
            dp = new
        return -1 if dp[sum] == INF else dp[sum]
