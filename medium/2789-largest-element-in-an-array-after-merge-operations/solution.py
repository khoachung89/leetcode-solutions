from typing import List


class Solution:
    def maxArrayValue(self, nums: List[int]) -> int:
        # Sweep from the right, absorbing every value that fits into the running block.
        cur = nums[-1]
        best = cur
        for i in range(len(nums) - 2, -1, -1):
            if nums[i] <= cur:
                cur += nums[i]
            else:
                cur = nums[i]
            best = max(best, cur)
        return best
