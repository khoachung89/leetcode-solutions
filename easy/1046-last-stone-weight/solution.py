import heapq
from typing import List


class Solution:
    def lastStoneWeight(self, stones: List[int]) -> int:
        heap = [-w for w in stones]  # max-heap through negated weights
        heapq.heapify(heap)
        while len(heap) > 1:
            a = -heapq.heappop(heap)  # heaviest
            b = -heapq.heappop(heap)  # second heaviest
            if a != b:
                heapq.heappush(heap, -(a - b))
        return -heap[0] if heap else 0
