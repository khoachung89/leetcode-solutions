from typing import List


class Solution:
    def isMonotonic(self, nums: List[int]) -> bool:
        up = down = True
        for i in range(1, len(nums)):
            if nums[i] > nums[i - 1]:
                down = False  # one rise rules out non-increasing
            elif nums[i] < nums[i - 1]:
                up = False  # one fall rules out non-decreasing
        return up or down
