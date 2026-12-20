from typing import List


class Solution:
    def largestSumAfterKNegations(self, nums: List[int], k: int) -> int:
        nums = sorted(nums)
        # Flip the most negative values first: each flip gains the most there.
        for i in range(len(nums)):
            if k == 0 or nums[i] >= 0:
                break
            nums[i] = -nums[i]
            k -= 1
        total = sum(nums)
        # Leftover flips: an even number cancels out; an odd one costs the smallest value.
        if k % 2 == 1:
            total -= 2 * min(nums)
        return total
