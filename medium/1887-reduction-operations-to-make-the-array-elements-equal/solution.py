from typing import List


class Solution:
    def reductionOperations(self, nums: List[int]) -> int:
        nums = sorted(nums)
        ops = 0
        level = 0  # number of distinct values below nums[i]
        for i in range(1, len(nums)):
            if nums[i] != nums[i - 1]:
                level += 1
            ops += level  # this element steps down once per smaller distinct value
        return ops
