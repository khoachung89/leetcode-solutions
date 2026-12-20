from typing import List


class Solution:
    def countHillValley(self, nums: List[int]) -> int:
        count = 0
        left = nums[0]  # last value different from the current run
        for i in range(1, len(nums) - 1):
            if nums[i] == nums[i + 1]:
                continue  # judge a run of equal values once, at its last element
            if (nums[i] > left and nums[i] > nums[i + 1]) or (nums[i] < left and nums[i] < nums[i + 1]):
                count += 1
            left = nums[i]
        return count
