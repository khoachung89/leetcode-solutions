from typing import List


class Solution:
    def countGoodRectangles(self, rectangles: List[List[int]]) -> int:
        best = 0
        count = 0
        for length, width in rectangles:
            side = min(length, width)  # largest square this rectangle can give
            if side > best:
                best, count = side, 1
            elif side == best:
                count += 1
        return count
