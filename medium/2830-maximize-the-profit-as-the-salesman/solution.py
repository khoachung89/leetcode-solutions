from typing import List


class Solution:
    def maximizeTheProfit(self, n: int, offers: List[List[int]]) -> int:
        by_end = [[] for _ in range(n)]
        for start, end, gold in offers:
            by_end[end].append((start, gold))
        # dp[i]: best gold using only houses 0..i-1.
        dp = [0] * (n + 1)
        for i in range(n):
            best = dp[i]  # house i stays unsold
            for start, gold in by_end[i]:
                best = max(best, dp[start] + gold)
            dp[i + 1] = best
        return dp[n]
