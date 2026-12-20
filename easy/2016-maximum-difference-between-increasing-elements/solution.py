from typing import List


class Solution:
    def maximumDifference(self, nums: List[int]) -> int:
        best = -1
        lowest = nums[0]  # smallest value seen to the left
        for x in nums[1:]:
            if x > lowest:
                best = max(best, x - lowest)
            else:
                lowest = x
        return best
