import heapq
from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        heap = list(nums)
        heapq.heapify(heap)
        ops = 0
        while heap[0] < k:
            x = heapq.heappop(heap)
            y = heapq.heappop(heap)
            heapq.heappush(heap, x * 2 + y)  # x <= y, so min*2 + max
            ops += 1
        return ops
