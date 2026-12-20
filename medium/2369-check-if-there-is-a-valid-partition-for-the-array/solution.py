from typing import List


class Solution:
    def validPartition(self, nums: List[int]) -> bool:
        n = len(nums)
        dp = [False] * (n + 1)  # dp[i]: the first i elements can be split validly
        dp[0] = True
        for i in range(2, n + 1):
            a, b = nums[i - 2], nums[i - 1]
            if dp[i - 2] and a == b:
                dp[i] = True
            elif i >= 3 and dp[i - 3]:
                c = nums[i - 3]
                if c == a == b or (a == c + 1 and b == a + 1):
                    dp[i] = True
        return dp[n]
