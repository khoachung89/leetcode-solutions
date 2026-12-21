import heapq
from typing import List


class Solution:
    def maxTotalValue(self, nums: List[int], k: int) -> int:
        n = len(nums)
        # Sparse tables for range max and range min.
        hi = [nums[:]]
        lo = [nums[:]]
        j = 1
        while (1 << j) <= n:
            ph, pl = hi[-1], lo[-1]
            half = 1 << (j - 1)
            size = n - (1 << j) + 1
            hi.append([max(ph[i], ph[i + half]) for i in range(size)])
            lo.append([min(pl[i], pl[i + half]) for i in range(size)])
            j += 1

        def value(left: int, right: int) -> int:
            b = (right - left + 1).bit_length() - 1
            top = max(hi[b][left], hi[b][right - (1 << b) + 1])
            bottom = min(lo[b][left], lo[b][right - (1 << b) + 1])
            return top - bottom

        # For a fixed left end the value never grows when the right end moves left,
        # so each left end is a sorted list; merge the n lists with a max-heap.
        heap = [(-value(left, n - 1), left, n - 1) for left in range(n)]
        heapq.heapify(heap)
        total = 0
        for _ in range(k):
            neg, left, right = heapq.heappop(heap)
            total -= neg
            if right > left:
                heapq.heappush(heap, (-value(left, right - 1), left, right - 1))
        return total
