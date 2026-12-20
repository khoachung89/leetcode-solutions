from typing import List


class Solution:
    def minDifference(self, nums: List[int]) -> int:
        n = len(nums)
        if n <= 4:
            return 0  # change up to three values to equal the remaining one
        nums = sorted(nums)
        # Remove i of the smallest and 3 - i of the largest values.
        return min(nums[n - 4 + i] - nums[i] for i in range(4))
