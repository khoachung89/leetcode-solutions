from typing import List


class Solution:
    def largestPerimeter(self, nums: List[int]) -> int:
        nums.sort()
        best = -1
        prefix = 0  # sum of all values before index i
        for i, x in enumerate(nums):
            # x is the longest side; all smaller sides together must beat it
            if i >= 2 and prefix > x:
                best = prefix + x
            prefix += x
        return best
