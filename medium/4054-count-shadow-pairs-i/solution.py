from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def shadowPairs(self, nums: List[int]) -> int:
        n = len(nums)
        # next_smaller[i]: first index after i holding a strictly smaller value (n if none)
        next_smaller = [n] * n
        stack = []
        for i, x in enumerate(nums):
            while stack and nums[stack[-1]] > x:
                next_smaller[stack.pop()] = i
            stack.append(i)
        positions = {}
        for i, x in enumerate(nums):
            positions.setdefault(x, []).append(i)
        total = 0
        for i, x in enumerate(nums):
            stop = next_smaller[i]
            # every index strictly between i and stop holds a value >= x;
            # the valid partners are those holding a value > x
            same = positions[x]
            equal = bisect_left(same, stop) - bisect_right(same, i)
            total += stop - i - 1 - equal
        return total
