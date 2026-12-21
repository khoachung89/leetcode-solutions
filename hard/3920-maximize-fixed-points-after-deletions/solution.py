from bisect import bisect_left
from typing import List


class Solution:
    def maxFixedPoints(self, nums: List[int]) -> int:
        # an element can become a fixed point only if v <= i; it then needs d = i - v
        # deletions before it, and a chain needs v strictly increasing, d non-decreasing
        items = sorted((i - v, v) for i, v in enumerate(nums) if v <= i)
        tails = []  # tails[k]: smallest last value of a strictly increasing chain of length k + 1
        for _, v in items:
            k = bisect_left(tails, v)
            if k == len(tails):
                tails.append(v)
            else:
                tails[k] = v
        return len(tails)
