import math
from typing import List


class Solution:
    def numPoints(self, darts: List[List[int]], r: int) -> int:
        n = len(darts)
        eps = 1e-7
        best = 1  # a circle around any single dart holds it

        def count(cx: float, cy: float) -> int:
            return sum(1 for x, y in darts if math.hypot(x - cx, y - cy) <= r + eps)

        for i in range(n):
            x1, y1 = darts[i]
            for j in range(i + 1, n):
                x2, y2 = darts[j]
                dx, dy = x2 - x1, y2 - y1
                d = math.hypot(dx, dy)
                if d == 0 or d > 2 * r:
                    continue
                # The two circles of radius r whose border passes through both darts.
                mx, my = (x1 + x2) / 2, (y1 + y2) / 2
                h = math.sqrt(max(0.0, r * r - (d / 2) ** 2))
                ox, oy = -dy / d * h, dx / d * h
                best = max(best, count(mx + ox, my + oy), count(mx - ox, my - oy))
        return best
