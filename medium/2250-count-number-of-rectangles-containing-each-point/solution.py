from bisect import bisect_left
from typing import List


class Solution:
    def countRectangles(self, rectangles: List[List[int]], points: List[List[int]]) -> List[int]:
        max_h = 100  # heights are at most 100
        by_height = [[] for _ in range(max_h + 1)]
        for l, h in rectangles:
            by_height[h].append(l)
        for lengths in by_height:
            lengths.sort()

        result = []
        for x, y in points:
            total = 0
            for h in range(y, max_h + 1):
                lengths = by_height[h]
                total += len(lengths) - bisect_left(lengths, x)  # lengths >= x
            result.append(total)
        return result
