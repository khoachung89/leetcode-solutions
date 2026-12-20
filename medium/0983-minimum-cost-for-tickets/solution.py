from typing import List


class Solution:
    def mincostTickets(self, days: List[int], costs: List[int]) -> int:
        last = days[-1]
        travel = set(days)
        # dp[d] = cheapest way to cover every travel day up to and including day d.
        dp = [0] * (last + 1)
        for d in range(1, last + 1):
            if d not in travel:
                dp[d] = dp[d - 1]  # nothing to cover today
                continue
            dp[d] = min(
                dp[d - 1] + costs[0],  # 1-day pass bought for today
                dp[max(0, d - 7)] + costs[1],  # 7-day pass covering d-6..d
                dp[max(0, d - 30)] + costs[2],  # 30-day pass covering d-29..d
            )
        return dp[last]
