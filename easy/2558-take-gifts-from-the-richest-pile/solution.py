import heapq
from math import isqrt
from typing import List


class Solution:
    def pickGifts(self, gifts: List[int], k: int) -> int:
        heap = [-g for g in gifts]  # max-heap through negated values
        heapq.heapify(heap)
        for _ in range(k):
            top = -heap[0]
            if top <= 1:
                break  # every pile is 1 (or 0): nothing changes any more
            heapq.heapreplace(heap, -isqrt(top))
        return -sum(heap)
