from typing import List


class Solution:
    def checkStraightLine(self, coordinates: List[List[int]]) -> bool:
        (x0, y0), (x1, y1) = coordinates[0], coordinates[1]
        dx, dy = x1 - x0, y1 - y0
        for x, y in coordinates[2:]:
            # cross product of (dx, dy) and (x - x0, y - y0) must be zero
            if dx * (y - y0) != dy * (x - x0):
                return False
        return True
