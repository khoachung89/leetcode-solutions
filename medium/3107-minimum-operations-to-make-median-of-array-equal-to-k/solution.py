from typing import List


class Solution:
    def minOperationsToMakeMedianK(self, nums: List[int], k: int) -> int:
        nums = sorted(nums)
        m = len(nums) // 2  # the larger middle when the length is even
        ops = 0
        if nums[m] > k:
            # the median and every value on its left that is still above k must come down
            i = m
            while i >= 0 and nums[i] > k:
                ops += nums[i] - k
                i -= 1
        else:
            i = m
            while i < len(nums) and nums[i] < k:
                ops += k - nums[i]
                i += 1
        return ops
