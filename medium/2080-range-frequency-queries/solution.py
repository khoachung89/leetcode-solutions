from bisect import bisect_left, bisect_right
from collections import defaultdict
from typing import List


class RangeFreqQuery:
    def __init__(self, arr: List[int]):
        # value -> sorted list of the indexes where it occurs
        self.pos = defaultdict(list)
        for i, x in enumerate(arr):
            self.pos[x].append(i)

    def query(self, left: int, right: int, value: int) -> int:
        idx = self.pos.get(value)
        if not idx:
            return 0
        return bisect_right(idx, right) - bisect_left(idx, left)
