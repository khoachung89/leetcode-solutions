from collections import Counter
from typing import List


class Solution:
    def minChanges(self, nums: List[int], k: int) -> int:
        LIMIT = 1 << 10  # every value is below 2^10, so every XOR is too
        INF = float("inf")
        dp = [0] + [INF] * (LIMIT - 1)  # dp[x]: fewest changes so far with XOR x
        for g in range(k):
            group = nums[g::k]
            size = len(group)
            cnt = Counter(group)
            best_prev = min(dp)
            # Option 1: change the whole group to a value that reaches any x.
            new = [best_prev + size] * LIMIT
            # Option 2: set the group to a value v that already appears in it.
            for x in range(LIMIT):
                for v, c in cnt.items():
                    cand = dp[x ^ v] + size - c
                    if cand < new[x]:
                        new[x] = cand
            dp = new
        return dp[0]
