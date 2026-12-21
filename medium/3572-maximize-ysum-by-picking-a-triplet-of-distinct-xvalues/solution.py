from typing import List


class Solution:
    def maxSumDistinctTriplet(self, x: List[int], y: List[int]) -> int:
        best = {}  # x value -> largest y seen with it
        for a, b in zip(x, y):
            if b > best.get(a, -1):
                best[a] = b
        if len(best) < 3:
            return -1
        top = sorted(best.values(), reverse=True)
        return top[0] + top[1] + top[2]
