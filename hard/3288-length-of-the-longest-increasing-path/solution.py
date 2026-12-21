from bisect import bisect_left
from typing import List


class Solution:
    def maxPathLength(self, coordinates: List[List[int]], k: int) -> int:
        xk, yk = coordinates[k]

        def lis(points):
            # x ascending, y descending on equal x, so equal x never chain
            points.sort(key=lambda p: (p[0], -p[1]))
            tails = []  # tails[len-1] = smallest last y of a chain of that length
            for _, y in points:
                i = bisect_left(tails, y)
                if i == len(tails):
                    tails.append(y)
                else:
                    tails[i] = y
            return len(tails)

        below = [p for p in coordinates if p[0] < xk and p[1] < yk]
        above = [p for p in coordinates if p[0] > xk and p[1] > yk]
        return lis(below) + 1 + lis(above)
