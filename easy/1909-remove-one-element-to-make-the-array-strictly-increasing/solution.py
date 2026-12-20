from typing import List


class Solution:
    def canBeIncreasing(self, nums: List[int]) -> bool:
        removed = False
        prev = nums[0]  # last kept value
        for i in range(1, len(nums)):
            if nums[i] > prev:
                prev = nums[i]
                continue
            if removed:
                return False
            removed = True
            # Drop nums[i - 1] if nums[i] still fits after nums[i - 2];
            # otherwise drop nums[i] and keep prev as it is.
            if i == 1 or nums[i] > nums[i - 2]:
                prev = nums[i]
        return True
