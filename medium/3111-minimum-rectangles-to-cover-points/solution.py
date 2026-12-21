from typing import List


class Solution:
    def minRectanglesToCoverPoints(self, points: List[List[int]], w: int) -> int:
        xs = sorted(x for x, _ in points)
        count = 0
        reach = -1  # right edge of the last rectangle placed
        for x in xs:
            if x > reach:
                count += 1
                reach = x + w  # start a new rectangle at this leftmost uncovered x
        return count
