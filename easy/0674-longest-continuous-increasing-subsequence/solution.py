from typing import List


class Solution:
    def findLengthOfLCIS(self, nums: List[int]) -> int:
        best = run = 0
        for i, x in enumerate(nums):
            # Extend the current run if it keeps rising, otherwise start a new run here.
            run = run + 1 if i > 0 and nums[i - 1] < x else 1
            best = max(best, run)
        return best
