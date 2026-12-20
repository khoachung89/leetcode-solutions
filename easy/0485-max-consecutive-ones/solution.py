from typing import List


class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        best = run = 0
        for x in nums:
            run = run + 1 if x == 1 else 0  # extend the run or reset it
            best = max(best, run)
        return best
