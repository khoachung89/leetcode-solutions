from typing import List


class Solution:
    def getFinalState(self, nums: List[int], k: int, multiplier: int) -> List[int]:
        # the array is small: find the first minimum each time
        for _ in range(k):
            best = 0
            for i in range(1, len(nums)):
                if nums[i] < nums[best]:
                    best = i
            nums[best] *= multiplier
        return nums
