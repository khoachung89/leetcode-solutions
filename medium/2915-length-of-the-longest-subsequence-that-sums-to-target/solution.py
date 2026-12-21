from typing import List


class Solution:
    def lengthOfLongestSubsequence(self, nums: List[int], target: int) -> int:
        NEG = -1  # marks a sum that cannot be reached yet
        dp = [NEG] * (target + 1)  # dp[s] = longest subsequence with sum s
        dp[0] = 0
        for x in nums:
            for s in range(target, x - 1, -1):  # downwards: each element used once
                if dp[s - x] != NEG and dp[s - x] + 1 > dp[s]:
                    dp[s] = dp[s - x] + 1
        return dp[target]
