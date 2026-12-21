from typing import List


class Solution:
    def minimumCost(self, nums: List[int]) -> int:
        first = second = float("inf")
        for v in nums[1:]:
            if v < first:
                first, second = v, first
            elif v < second:
                second = v
        return nums[0] + first + second
