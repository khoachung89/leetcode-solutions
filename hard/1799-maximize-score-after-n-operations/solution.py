from math import gcd
from typing import List


class Solution:
    def maxScore(self, nums: List[int]) -> int:
        m = len(nums)
        g = [[gcd(a, b) for b in nums] for a in nums]
        # dp[mask]: best score once exactly the elements in `mask` have been used.
        dp = [-1] * (1 << m)
        dp[0] = 0
        for mask in range(1 << m):
            if dp[mask] < 0:
                continue
            op = bin(mask).count("1") // 2 + 1  # number of the next operation
            free = [i for i in range(m) if not mask >> i & 1]
            # Any pair of unused elements may be the next operation.
            for a in range(len(free)):
                for b in range(a + 1, len(free)):
                    i, j = free[a], free[b]
                    nxt = mask | 1 << i | 1 << j
                    cand = dp[mask] + op * g[i][j]
                    if cand > dp[nxt]:
                        dp[nxt] = cand
        return dp[(1 << m) - 1]
