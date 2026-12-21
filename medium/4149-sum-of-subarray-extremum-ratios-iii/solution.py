from typing import List


class Solution:
    def extremumRatioSum(self, nums: List[int]) -> int:
        # floor(min / max) is 1 when min == max (all elements equal) and 0 otherwise,
        # so count the subarrays that lie inside runs of equal values.
        total = 0
        run = 0
        for i, x in enumerate(nums):
            run = run + 1 if i > 0 and nums[i - 1] == x else 1
            total += run  # subarrays of the current run that end at i
        return total
