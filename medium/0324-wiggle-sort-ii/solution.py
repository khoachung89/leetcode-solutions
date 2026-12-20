from typing import List


class Solution:
    def wiggleSort(self, nums: List[int]) -> None:
        """Do not return anything, modify nums in-place instead."""
        s = sorted(nums)
        half = (len(nums) + 1) // 2
        # Small half goes to even slots, large half to odd slots, both reversed
        # so that equal middle values end up as far apart as possible.
        nums[::2] = s[:half][::-1]
        nums[1::2] = s[half:][::-1]
