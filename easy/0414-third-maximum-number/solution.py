from typing import List


class Solution:
    def thirdMax(self, nums: List[int]) -> int:
        first = second = third = None  # three largest distinct values
        for x in nums:
            if x in (first, second, third):
                continue
            if first is None or x > first:
                first, second, third = x, first, second
            elif second is None or x > second:
                second, third = x, second
            elif third is None or x > third:
                third = x
        return first if third is None else third
