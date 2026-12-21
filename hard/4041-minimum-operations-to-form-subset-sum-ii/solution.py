from typing import List


class Solution:
    def minOperations(self, nums: List[int], sum: int) -> int:
        INF = float("inf")
        dp = [INF] * (sum + 1)  # dp[s] = fewest operations for a chosen subset summing to s
        dp[0] = 0
        for x in nums:
            # any sequence is worth (x >> d) << m for some d halvings and m doublings
            options = {}
            d, base = 0, x
            while base > 0:
                v, m = base, 0
                while v <= sum:
                    if options.get(v, INF) > d + m:
                        options[v] = d + m
                    v, m = v * 2, m + 1
                base, d = base // 2, d + 1
            new = dp[:]
            for v, c in options.items():
                for s in range(sum, v - 1, -1):
                    cand = dp[s - v] + c
                    if cand < new[s]:
                        new[s] = cand
            dp = new
        return -1 if dp[sum] == INF else dp[sum]
