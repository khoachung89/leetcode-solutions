from typing import List


class Solution:
    def maximizeExpressionOfThree(self, nums: List[int]) -> int:
        # a + b - c is largest with a, b the two largest values and c the smallest
        s = sorted(nums)
        return s[-1] + s[-2] - s[0]
