from typing import List


class Solution:
    def nearestValidPoint(self, x: int, y: int, points: List[List[int]]) -> int:
        best_idx, best_dist = -1, float("inf")
        for i, (px, py) in enumerate(points):
            if px == x or py == y:
                d = abs(px - x) + abs(py - y)
                if d < best_dist:  # strict: the earlier index wins ties
                    best_idx, best_dist = i, d
        return best_idx
