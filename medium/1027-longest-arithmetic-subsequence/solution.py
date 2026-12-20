from typing import List


class Solution:
    def longestArithSeqLength(self, nums: List[int]) -> int:
        n = len(nums)
        # dp[i][d] = length of the longest arithmetic subsequence ending at i with difference d
        dp = [dict() for _ in range(n)]
        best = min(n, 2)
        for i in range(n):
            for j in range(i):
                d = nums[i] - nums[j]
                length = dp[j].get(d, 1) + 1  # extend the run ending at j, or start a pair
                if length > dp[i].get(d, 0):
                    dp[i][d] = length
                    if length > best:
                        best = length
        return best
