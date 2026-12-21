from collections import Counter
from typing import List


class Solution:
    def countSubMultisets(self, nums: List[int], l: int, r: int) -> int:
        MOD = 10**9 + 7
        cnt = Counter(nums)
        zeros = cnt.pop(0, 0)
        dp = [0] * (r + 1)  # dp[s] = number of sub-multisets with sum s
        dp[0] = 1
        for v, c in cnt.items():
            if v > r:
                continue
            new = [0] * (r + 1)
            window = (c + 1) * v
            for s in range(r + 1):
                # new[s] = dp[s] + dp[s - v] + ... + dp[s - c*v]
                val = dp[s]
                if s >= v:
                    val += new[s - v]
                if s >= window:
                    val -= dp[s - window]
                new[s] = val % MOD
            dp = new
        return (zeros + 1) * sum(dp[l:r + 1]) % MOD
