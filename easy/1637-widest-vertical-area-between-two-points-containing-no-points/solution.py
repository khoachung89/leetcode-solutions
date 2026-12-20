from typing import List


class Solution:
    def maxWidthOfVerticalArea(self, points: List[List[int]]) -> int:
        xs = sorted(x for x, _ in points)  # y never matters: the area is unbounded vertically
        return max(b - a for a, b in zip(xs, xs[1:]))
