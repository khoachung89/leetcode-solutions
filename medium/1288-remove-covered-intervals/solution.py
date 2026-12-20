from typing import List


class Solution:
    def removeCoveredIntervals(self, intervals: List[List[int]]) -> int:
        # Start ascending; for equal starts the longest first, so it covers the shorter ones.
        intervals.sort(key=lambda iv: (iv[0], -iv[1]))
        kept = 0
        max_end = -1  # furthest end among the intervals seen so far
        for _, end in intervals:
            if end > max_end:  # not covered by any earlier interval
                kept += 1
                max_end = end
        return kept
