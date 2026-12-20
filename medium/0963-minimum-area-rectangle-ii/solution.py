import math
from collections import defaultdict
from typing import List


class Solution:
    def minAreaFreeRect(self, points: List[List[int]]) -> float:
        # Two segments are the diagonals of a rectangle exactly when they share
        # their midpoint and have the same length. Group point pairs by that.
        groups = defaultdict(list)  # (x1+x2, y1+y2, length^2) -> pairs
        n = len(points)
        for i in range(n):
            x1, y1 = points[i]
            for j in range(i + 1, n):
                x2, y2 = points[j]
                key = (x1 + x2, y1 + y2, (x1 - x2) ** 2 + (y1 - y2) ** 2)
                groups[key].append((i, j))

        best = math.inf
        for pairs in groups.values():
            for a in range(len(pairs)):
                p, q = pairs[a]
                px, py = points[p]
                for b in range(a + 1, len(pairs)):
                    r, s = pairs[b]
                    # Rectangle p, r, q, s: sides p-r and p-s.
                    side1 = math.hypot(points[r][0] - px, points[r][1] - py)
                    side2 = math.hypot(points[s][0] - px, points[s][1] - py)
                    best = min(best, side1 * side2)
        return 0.0 if best == math.inf else best
