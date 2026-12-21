from typing import List


class Solution:
    def countIntersectingIntervals(self, intervals: List[List[int]]) -> int:
        n = len(intervals)
        count = 0
        for i in range(n):
            a, b = intervals[i]
            for j in range(i + 1, n):
                c, d = intervals[j]
                # closed intervals share a point iff the later start is not after the earlier end
                if max(a, c) <= min(b, d):
                    count += 1
        return count
