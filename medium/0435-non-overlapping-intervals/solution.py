from typing import List


class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda iv: iv[1])  # earliest end first
        kept = 0
        last_end = float("-inf")
        for start, end in intervals:
            if start >= last_end:  # touching at a point is allowed
                kept += 1
                last_end = end
        return len(intervals) - kept
