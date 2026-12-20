from typing import List


class Solution:
    def maxDistance(self, colors: List[int]) -> int:
        n = len(colors)
        best = 0
        # One end of an optimal pair is always house 0 or house n - 1.
        for i in range(n):
            if colors[i] != colors[n - 1]:
                best = max(best, n - 1 - i)
            if colors[i] != colors[0]:
                best = max(best, i)
        return best
