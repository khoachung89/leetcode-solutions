from bisect import bisect_left
from typing import List


class Solution:
    def findRightInterval(self, intervals: List[List[int]]) -> List[int]:
        # starts are unique, so sort (start, index) pairs and binary search them
        order = sorted((iv[0], i) for i, iv in enumerate(intervals))
        starts = [s for s, _ in order]
        result = []
        for _, end in intervals:
            pos = bisect_left(starts, end)  # first start >= end
            result.append(order[pos][1] if pos < len(order) else -1)
        return result
