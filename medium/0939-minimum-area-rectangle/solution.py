from typing import List


class Solution:
    def minAreaRect(self, points: List[List[int]]) -> int:
        KEY = 40001  # coordinates are below this, so x * KEY + y is unique
        seen = {x * KEY + y for x, y in points}
        best = 0
        n = len(points)
        for i in range(n):
            x1, y1 = points[i]
            for j in range(i + 1, n):
                x2, y2 = points[j]
                if x1 == x2 or y1 == y2:
                    continue  # not opposite corners of an axis-aligned rectangle
                area = abs(x1 - x2) * abs(y1 - y2)
                if (best == 0 or area < best) and x1 * KEY + y2 in seen and x2 * KEY + y1 in seen:
                    best = area
        return best
