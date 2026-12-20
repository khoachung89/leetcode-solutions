import heapq
from typing import List


class Solution:
    def halveArray(self, nums: List[int]) -> int:
        heap = [-float(x) for x in nums]  # max-heap through negation
        heapq.heapify(heap)
        target = sum(nums) / 2
        removed = 0.0
        ops = 0
        while removed < target:
            half = -heapq.heappop(heap) / 2  # always halve the largest number
            removed += half
            heapq.heappush(heap, -half)
            ops += 1
        return ops
