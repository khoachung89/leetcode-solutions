from typing import List


class Solution:
    def isBoomerang(self, points: List[List[int]]) -> bool:
        (x1, y1), (x2, y2), (x3, y3) = points
        # Cross product of (p2 - p1) and (p3 - p1) is zero exactly when the points are collinear
        # (which includes any two points being equal).
        return (x2 - x1) * (y3 - y1) != (y2 - y1) * (x3 - x1)
