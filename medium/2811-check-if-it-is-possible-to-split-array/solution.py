from typing import List


class Solution:
    def canSplitArray(self, nums: List[int], m: int) -> bool:
        # Arrays of length 1 or 2 always split into single elements.
        if len(nums) <= 2:
            return True
        # Otherwise some adjacent pair must survive as the last piece of length 2.
        return any(nums[i] + nums[i + 1] >= m for i in range(len(nums) - 1))
