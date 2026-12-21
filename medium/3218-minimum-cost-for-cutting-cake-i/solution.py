from typing import List


class Solution:
    def minimumCost(self, m: int, n: int, horizontalCut: List[int], verticalCut: List[int]) -> int:
        h = sorted(horizontalCut, reverse=True)
        v = sorted(verticalCut, reverse=True)
        i = j = 0
        rows = cols = 1  # pieces across each direction so far
        cost = 0
        while i < len(h) or j < len(v):
            if j == len(v) or (i < len(h) and h[i] >= v[j]):
                cost += h[i] * cols  # a horizontal line crosses every column strip
                rows += 1
                i += 1
            else:
                cost += v[j] * rows
                cols += 1
                j += 1
        return cost
