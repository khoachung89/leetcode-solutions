from typing import List


class Solution:
    def maximumLength(self, nums: List[int], k: int) -> int:
        # dp[prev][cur] = longest valid subsequence whose last two remainders are prev, cur
        # (so every neighbour sum is congruent to prev + cur mod k).
        dp = [[0] * k for _ in range(k)]
        best = 0
        for x in nums:
            r = x % k
            for p in range(k):
                # extend a subsequence ending in remainder p whose previous remainder was r
                # (or start a pair p, r from a single value: dp[r][p] is 0 or more, and 1 more covers that)
                dp[p][r] = dp[r][p] + 1
                if dp[p][r] > best:
                    best = dp[p][r]
        return best
