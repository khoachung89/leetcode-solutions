import heapq
from typing import List


class Solution:
    def maximumScore(self, nums: List[int], s: str) -> int:
        heap = []  # max-heap (negated) of values a '1' seen so far could move onto
        score = 0
        for x, c in zip(nums, s):
            heapq.heappush(heap, -x)
            if c == "1":
                score -= heapq.heappop(heap)
        return score
