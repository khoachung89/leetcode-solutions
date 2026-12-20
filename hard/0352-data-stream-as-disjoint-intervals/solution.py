from bisect import bisect_right
from typing import List


class SummaryRanges:
    def __init__(self):
        # Disjoint intervals sorted by start; no two of them touch.
        self.starts: List[int] = []
        self.ends: List[int] = []

    def addNum(self, value: int) -> None:
        starts, ends = self.starts, self.ends
        i = bisect_right(starts, value)  # first interval starting after value
        left = i - 1
        if left >= 0 and ends[left] >= value:
            return  # already covered
        join_left = left >= 0 and ends[left] == value - 1
        join_right = i < len(starts) and starts[i] == value + 1
        if join_left and join_right:  # value bridges two intervals
            ends[left] = ends[i]
            del starts[i], ends[i]
        elif join_left:
            ends[left] = value
        elif join_right:
            starts[i] = value
        else:
            starts.insert(i, value)
            ends.insert(i, value)

    def getIntervals(self) -> List[List[int]]:
        return [[s, e] for s, e in zip(self.starts, self.ends)]
