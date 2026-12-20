import heapq
from typing import List


class Solution:
    def minimumDeviation(self, nums: List[int]) -> int:
        # Raise every odd number to its only larger form (x * 2). From here on,
        # values can only go down, by halving even numbers.
        heap = []  # max-heap through negated values
        low = float("inf")
        for x in nums:
            if x % 2:
                x *= 2
            heap.append(-x)
            low = min(low, x)
        heapq.heapify(heap)

        best = -heap[0] - low
        # Only shrinking the current maximum can reduce the spread.
        while -heap[0] % 2 == 0:
            top = -heapq.heappop(heap) // 2
            low = min(low, top)
            heapq.heappush(heap, -top)
            best = min(best, -heap[0] - low)
        return best
