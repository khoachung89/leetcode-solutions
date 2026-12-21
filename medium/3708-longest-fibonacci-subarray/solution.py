from typing import List


class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        best = cur = 2  # any two neighbours form a valid subarray
        for i in range(2, len(nums)):
            if nums[i] == nums[i - 1] + nums[i - 2]:
                cur += 1  # the run keeps going
            else:
                cur = 2  # restart with nums[i-1], nums[i]
            best = max(best, cur)
        return best
