from typing import List


class Solution:
    def maxOperations(self, nums: List[int]) -> int:
        score = nums[0] + nums[1]
        ops = 0
        i = 0
        while i + 1 < len(nums) and nums[i] + nums[i + 1] == score:
            ops += 1
            i += 2
        return ops
