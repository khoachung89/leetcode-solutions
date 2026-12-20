from collections import deque
from typing import List


class Solution:
    def findMaxValueOfEquation(self, points: List[List[int]], k: int) -> int:
        # For i < j the value is (yj + xj) + (yi - xi); keep candidates i in a deque
        # with decreasing yi - xi and drop those whose x is more than k behind.
        dq = deque()  # (yi - xi, xi)
        best = float("-inf")
        for x, y in points:
            while dq and x - dq[0][1] > k:
                dq.popleft()
            if dq:
                best = max(best, dq[0][0] + y + x)
            while dq and dq[-1][0] <= y - x:
                dq.pop()
            dq.append((y - x, x))
        return best
