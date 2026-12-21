from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        # Each drop nums[i-1] > nums[i] must be paid for once; an operation on
        # nums[i..n-1] closes the drop at i and opens no new one.
        total = 0
        for i in range(1, len(nums)):
            if nums[i - 1] > nums[i]:
                total += nums[i - 1] - nums[i]
        return total
