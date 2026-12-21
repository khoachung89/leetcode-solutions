import heapq
from typing import List


class Solution:
    def sortArray(self, nums: List[int], pre: List[int], cost: List[int]) -> int:
        start = tuple(nums)
        goal = tuple(sorted(nums))
        dist = {start: 0}
        heap = [(0, start)]
        while heap:
            d, state = heapq.heappop(heap)
            if state == goal:
                return d
            if d > dist[state]:
                continue
            for p, c in zip(pre, cost):
                nxt = state[:p][::-1] + state[p:]
                nd = d + c
                if nd < dist.get(nxt, float("inf")):
                    dist[nxt] = nd
                    heapq.heappush(heap, (nd, nxt))
        return -1
