from typing import List


class Solution:
    def countGoodArrays(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        # dp[v] = number of good prefixes ending with value v (index 0 unused)
        dp = [0] + [1] * nums[0]
        for cap in nums[1:]:
            ext = dp + [0] * (cap + 2 - len(dp))  # pad so v - 1, v, v + 1 all exist
            dp = [0] + [(ext[v - 1] + ext[v] + ext[v + 1]) % MOD for v in range(1, cap + 1)]
        return sum(dp) % MOD
