import heapq
from typing import List


class Solution:
    def maxAverageRatio(self, classes: List[List[int]], extraStudents: int) -> float:
        def gain(p: int, t: int) -> float:
            # How much the ratio of this class rises if one passing student joins.
            return (t - p) / (t * (t + 1))

        heap = [(-gain(p, t), p, t) for p, t in classes]  # max-heap by gain
        heapq.heapify(heap)
        for _ in range(extraStudents):
            _, p, t = heapq.heappop(heap)
            p, t = p + 1, t + 1
            heapq.heappush(heap, (-gain(p, t), p, t))
        return sum(p / t for _, p, t in heap) / len(classes)
