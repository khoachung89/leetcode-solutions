from math import gcd
from typing import List


class Solution:
    def maxPoints(self, points: List[List[int]]) -> int:
        n = len(points)
        if n <= 2:
            return n
        best = 0
        for i in range(n):
            x1, y1 = points[i]
            slopes = {}  # reduced direction -> number of later points in that direction
            for j in range(i + 1, n):
                dx = points[j][0] - x1
                dy = points[j][1] - y1
                g = gcd(dx, dy)
                dx, dy = dx // g, dy // g
                # one canonical sign per direction: dx > 0, or dx == 0 and dy > 0
                if dx < 0 or (dx == 0 and dy < 0):
                    dx, dy = -dx, -dy
                key = (dx, dy)
                slopes[key] = slopes.get(key, 0) + 1
            if slopes:
                best = max(best, max(slopes.values()) + 1)  # + 1 for point i itself
        return best
