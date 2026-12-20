from typing import List


class Solution:
    def findLength(self, nums1: List[int], nums2: List[int]) -> int:
        m = len(nums2)
        # dp[j]: length of the longest common run ending at the current nums1[i] and at nums2[j - 1]
        dp = [0] * (m + 1)
        best = 0
        for a in nums1:
            # right to left, so dp[j - 1] still holds the previous row's value
            for j in range(m, 0, -1):
                if a == nums2[j - 1]:
                    dp[j] = dp[j - 1] + 1  # extend the run that ended one step earlier in both
                    if dp[j] > best:
                        best = dp[j]
                else:
                    dp[j] = 0  # a mismatch breaks the run
        return best
