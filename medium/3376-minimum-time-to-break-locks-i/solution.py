from typing import List


class Solution:
    def findMinimumTime(self, strength: List[int], k: int) -> int:
        n = len(strength)
        full = 1 << n
        INF = float("inf")
        dp = [INF] * full
        dp[0] = 0
        for mask in range(full):
            if dp[mask] == INF:
                continue
            factor = 1 + k * bin(mask).count("1")
            for i in range(n):
                if not mask >> i & 1:
                    t = (strength[i] + factor - 1) // factor
                    nxt = mask | 1 << i
                    if dp[mask] + t < dp[nxt]:
                        dp[nxt] = dp[mask] + t
        return dp[full - 1]
