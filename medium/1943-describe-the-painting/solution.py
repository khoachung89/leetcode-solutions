from typing import List


class Solution:
    def splitPainting(self, segments: List[List[int]]) -> List[List[int]]:
        delta = {}  # point -> change of the colour sum; every endpoint is a boundary
        for start, stop, color in segments:
            delta[start] = delta.get(start, 0) + color
            delta[stop] = delta.get(stop, 0) - color
        result = []
        prev, total = 0, 0
        for point in sorted(delta):
            if total > 0:
                result.append([prev, point, total])
            total += delta[point]
            prev = point
        return result
