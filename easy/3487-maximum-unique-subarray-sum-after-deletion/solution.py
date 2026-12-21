from typing import List


class Solution:
    def maxSum(self, nums: List[int]) -> int:
        positives = {x for x in nums if x > 0}
        if not positives:
            return max(nums)  # must keep one element: the largest
        return sum(positives)
