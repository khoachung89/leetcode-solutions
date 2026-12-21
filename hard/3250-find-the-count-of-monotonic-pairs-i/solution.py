from typing import List


class Solution:
    def countOfPairs(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        top = max(nums)
        # dp[j]: number of valid prefixes whose last arr1 value is j.
        dp = [1 if j <= nums[0] else 0 for j in range(top + 1)]
        for i in range(1, len(nums)):
            prefix = [0] * (top + 1)
            running = 0
            for j in range(top + 1):
                running = (running + dp[j]) % MOD
                prefix[j] = running
            d = max(0, nums[i] - nums[i - 1])  # arr1 must rise by at least d
            new = [0] * (top + 1)
            for j in range(d, nums[i] + 1):
                new[j] = prefix[j - d]
            dp = new
        return sum(dp) % MOD
