from typing import List


class Solution:
    def maxUncrossedLines(self, nums1: List[int], nums2: List[int]) -> int:
        # This is the longest common subsequence of the two arrays.
        # dp[j] = answer for the current prefix of nums1 and nums2[:j].
        dp = [0] * (len(nums2) + 1)
        for a in nums1:
            diag = 0  # dp value of the previous row at column j - 1
            for j, b in enumerate(nums2, 1):
                above = dp[j]
                dp[j] = diag + 1 if a == b else max(dp[j], dp[j - 1])
                diag = above
        return dp[-1]
