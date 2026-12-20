from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def fullBloomFlowers(self, flowers: List[List[int]], people: List[int]) -> List[int]:
        starts = sorted(s for s, _ in flowers)
        ends = sorted(e for _, e in flowers)
        # blooming at t = (flowers started at or before t) - (flowers ended strictly before t)
        return [bisect_right(starts, t) - bisect_left(ends, t) for t in people]
