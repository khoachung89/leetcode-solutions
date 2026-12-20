import heapq
from typing import List


class Solution:
    def findMaximizedCapital(self, k: int, w: int, profits: List[int], capital: List[int]) -> int:
        # Projects sorted by the capital they need; a max-heap holds the profits of
        # every project we can already afford.
        projects = sorted(zip(capital, profits))
        heap: List[int] = []
        i = 0
        for _ in range(k):
            while i < len(projects) and projects[i][0] <= w:
                heapq.heappush(heap, -projects[i][1])
                i += 1
            if not heap:
                break  # nothing affordable, capital can no longer grow
            w -= heapq.heappop(heap)
        return w
