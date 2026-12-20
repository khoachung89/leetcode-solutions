from typing import List


class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        # Track the two largest values in one pass.
        first = second = 0
        for x in nums:
            if x > first:
                first, second = x, first
            elif x > second:
                second = x
        return (first - 1) * (second - 1)
