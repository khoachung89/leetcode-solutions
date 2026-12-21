from typing import List


class Solution:
    def peakValleyDifference(self, nums: List[int]) -> int:
        result = 0
        for i in range(1, len(nums) - 1):
            if nums[i] > nums[i - 1] and nums[i] > nums[i + 1]:
                result += nums[i]
            elif nums[i] < nums[i - 1] and nums[i] < nums[i + 1]:
                result -= nums[i]
        return result
