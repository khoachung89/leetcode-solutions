from typing import List


class Solution:
    def findMaximumScore(self, nums: List[int]) -> int:
        # each step from i pays nums[i]; the best value to pay with is the largest seen so far
        total = 0
        best = 0
        for x in nums[:-1]:
            best = max(best, x)
            total += best
        return total
