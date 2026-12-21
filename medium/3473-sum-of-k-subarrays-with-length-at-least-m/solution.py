from typing import List


class Solution:
    def maxSum(self, nums: List[int], k: int, m: int) -> int:
        n = len(nums)
        NEG = float("-inf")
        pre = [0] * (n + 1)
        for i, x in enumerate(nums):
            pre[i + 1] = pre[i] + x
        # dp[i]: best sum of t subarrays inside the first i elements
        dp = [0] * (n + 1)  # t = 0
        for _ in range(k):
            ndp = [NEG] * (n + 1)
            best = NEG  # max over j <= i - m of dp[j] - pre[j]
            for i in range(1, n + 1):
                if i >= m and dp[i - m] != NEG:
                    best = max(best, dp[i - m] - pre[i - m])
                take = best + pre[i] if best != NEG else NEG
                ndp[i] = max(ndp[i - 1], take)
            dp = ndp
        return dp[n]
