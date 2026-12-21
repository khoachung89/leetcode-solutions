import heapq
from typing import List


class Solution:
    def findMaxSum(self, nums1: List[int], nums2: List[int], k: int) -> List[int]:
        n = len(nums1)
        order = sorted(range(n), key=lambda i: nums1[i])
        ans = [0] * n
        heap = []  # min-heap of the k largest nums2 values seen so far
        total = 0
        i = 0
        while i < n:
            j = i
            # group equal nums1 values: they share the same answer
            while j < n and nums1[order[j]] == nums1[order[i]]:
                ans[order[j]] = total
                j += 1
            for t in range(i, j):
                v = nums2[order[t]]
                heapq.heappush(heap, v)
                total += v
                if len(heap) > k:
                    total -= heapq.heappop(heap)
            i = j
        return ans
