import heapq
from typing import List


class Solution:
    def mincostToHireWorkers(self, quality: List[int], wage: List[int], k: int) -> float:
        # Process workers by increasing wage/quality ratio: the current worker sets the pay rate.
        workers = sorted(zip(quality, wage), key=lambda w: w[1] / w[0])
        heap = []  # max-heap (negated) of the qualities in the current group
        total = 0
        best = float("inf")
        for q, w in workers:
            heapq.heappush(heap, -q)
            total += q
            if len(heap) > k:
                total += heapq.heappop(heap)  # drop the largest quality
            if len(heap) == k:
                best = min(best, total * w / q)
        return best
