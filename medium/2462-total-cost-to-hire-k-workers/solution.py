import heapq
from typing import List


class Solution:
    def totalCost(self, costs: List[int], k: int, candidates: int) -> int:
        n = len(costs)
        heap = []  # (cost, index): ties go to the smaller index, as required
        lo, hi = 0, n - 1  # next unseen index from the left / from the right
        for _ in range(candidates):
            if lo <= hi:
                heapq.heappush(heap, (costs[lo], lo))
                lo += 1
        for _ in range(candidates):
            if lo <= hi:
                heapq.heappush(heap, (costs[hi], hi))
                hi -= 1
        total = 0
        for _ in range(k):
            c, i = heapq.heappop(heap)
            total += c
            if lo <= hi:  # refill from the side the hired worker came from
                if i < lo:
                    heapq.heappush(heap, (costs[lo], lo))
                    lo += 1
                else:
                    heapq.heappush(heap, (costs[hi], hi))
                    hi -= 1
        return total
