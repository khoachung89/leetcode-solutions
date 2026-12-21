from typing import List


class Solution:
    def longestGoodSubsequence(self, nums: List[int]) -> int:
        n = len(nums)
        limit = max(nums) - min(nums)
        # sieve of Eratosthenes up to the largest possible difference
        sieve = bytearray([1]) * (limit + 1)
        for x in range(min(2, limit + 1)):
            sieve[x] = 0
        p = 2
        while p * p <= limit:
            if sieve[p]:
                sieve[p * p :: p] = bytearray(len(range(p * p, limit + 1, p)))
            p += 1
        dp = [1] * n  # dp[j] = longest good subsequence ending at index j
        for j in range(n):
            x = nums[j]
            best = 1
            for i in range(j):
                if sieve[abs(x - nums[i])] and dp[i] >= best:
                    best = dp[i] + 1
            dp[j] = best
        return max(dp)
