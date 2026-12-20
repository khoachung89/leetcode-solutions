import heapq
from typing import List


class Solution:
    def maxScore(self, nums1: List[int], nums2: List[int], k: int) -> int:
        # visit indices by nums2 descending: the current nums2 is the minimum so far
        order = sorted(range(len(nums1)), key=lambda i: -nums2[i])
        heap = []  # min-heap of the k largest nums1 values chosen so far
        total = 0
        best = 0
        for i in order:
            heapq.heappush(heap, nums1[i])
            total += nums1[i]
            if len(heap) > k:
                total -= heapq.heappop(heap)
            if len(heap) == k:
                best = max(best, total * nums2[i])
        return best
