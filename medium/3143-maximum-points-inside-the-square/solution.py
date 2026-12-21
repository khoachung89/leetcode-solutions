from typing import List


class Solution:
    def maxPointsInsideSquare(self, points: List[List[int]], s: str) -> int:
        INF = float("inf")
        first = [INF] * 26  # smallest distance per tag
        limit = INF         # smallest "second smallest" over all tags
        for (x, y), ch in zip(points, s):
            d = max(abs(x), abs(y))
            c = ord(ch) - 97
            if d < first[c]:
                limit = min(limit, first[c])
                first[c] = d
            else:
                limit = min(limit, d)
        return sum(1 for d in first if d < limit)
