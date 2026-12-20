from typing import List


class Solution:
    def longestNiceSubarray(self, nums: List[int]) -> int:
        used = 0  # OR of the window; bits never overlap inside a nice window
        left = 0
        best = 0
        for right, x in enumerate(nums):
            while used & x:
                used ^= nums[left]
                left += 1
            used |= x
            best = max(best, right - left + 1)
        return best
