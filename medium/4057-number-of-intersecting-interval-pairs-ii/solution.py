from bisect import bisect_right
from typing import List


class Solution:
    def countIntersectingIntervals(self, intervals: List[List[int]]) -> int:
        n = len(intervals)
        starts = sorted(s for s, _ in intervals)
        # A pair is disjoint exactly when one interval ends before the other starts;
        # count it once, from the interval that ends first.
        disjoint = 0
        for _, e in intervals:
            disjoint += n - bisect_right(starts, e)
        return n * (n - 1) // 2 - disjoint
