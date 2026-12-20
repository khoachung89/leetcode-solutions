from typing import List


class Solution:
    def largestSumOfAverages(self, nums: List[int], k: int) -> float:
        n = len(nums)
        prefix = [0] * (n + 1)
        for i, x in enumerate(nums):
            prefix[i + 1] = prefix[i] + x

        def avg(i: int, j: int) -> float:  # average of nums[i:j]
            return (prefix[j] - prefix[i]) / (j - i)

        # dp[i]: best score for the suffix nums[i:] split into at most `groups` parts
        dp = [avg(i, n) for i in range(n)]  # one group
        for _ in range(k - 1):
            for i in range(n):  # left to right: dp[j] for j > i still holds one group fewer
                for j in range(i + 1, n):
                    dp[i] = max(dp[i], avg(i, j) + dp[j])
        return dp[0]
