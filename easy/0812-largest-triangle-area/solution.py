from typing import List


class Solution:
    def largestTriangleArea(self, points: List[List[int]]) -> float:
        best = 0
        n = len(points)
        for i in range(n):
            x1, y1 = points[i]
            for j in range(i + 1, n):
                x2, y2 = points[j]
                for k in range(j + 1, n):
                    x3, y3 = points[k]
                    # twice the area, from the cross product (shoelace formula)
                    twice = abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1))
                    best = max(best, twice)
        return best / 2
