from typing import List


class Solution:
    def longestGoodSubsequence(self, nums: List[int]) -> int:
        n = len(nums)
        is_prime = [False] * n
        for x in range(2, n):
            is_prime[x] = all(x % p for p in range(2, int(x ** 0.5) + 1))
        # dp[j] = longest good subsequence that ends at index j (values do not matter)
        dp = [1] * n
        for j in range(n):
            for i in range(j):
                if is_prime[j - i] and dp[i] + 1 > dp[j]:
                    dp[j] = dp[i] + 1
        return max(dp)
