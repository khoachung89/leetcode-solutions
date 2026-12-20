from typing import List


class Solution:
    def findUnsortedSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        # Right edge: last index smaller than the maximum seen before it.
        hi, run_max = -1, float("-inf")
        for i in range(n):
            if nums[i] < run_max:
                hi = i
            else:
                run_max = nums[i]
        if hi == -1:
            return 0  # already sorted
        # Left edge: last index (scanning leftwards) larger than the minimum after it.
        lo, run_min = 0, float("inf")
        for i in range(n - 1, -1, -1):
            if nums[i] > run_min:
                lo = i
            else:
                run_min = nums[i]
        return hi - lo + 1
