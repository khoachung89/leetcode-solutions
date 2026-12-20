from typing import List


class Solution:
    def numberOfArithmeticSlices(self, nums: List[int]) -> int:
        total = 0
        ending_here = 0  # arithmetic slices that end at the current index
        for i in range(2, len(nums)):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                ending_here += 1
                total += ending_here
            else:
                ending_here = 0
        return total
