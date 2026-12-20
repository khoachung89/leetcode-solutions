import heapq
from typing import List


class Solution:
    def maxKelements(self, nums: List[int], k: int) -> int:
        heap = [-x for x in nums]  # max-heap via negated values
        heapq.heapify(heap)
        score = 0
        for _ in range(k):
            x = -heapq.heappop(heap)
            score += x
            heapq.heappush(heap, -((x + 2) // 3))  # ceil(x / 3)
        return score
