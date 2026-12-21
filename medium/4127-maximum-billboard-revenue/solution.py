from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def maxRevenue(self, positions: List[int], revenue: List[int], gap: int, boost: int) -> int:
        n = len(positions)
        # left[i]: best normal plan using only cities 0..i-1; right[i]: only cities i..n-1.
        left = [0] * (n + 1)
        for i in range(n):
            p = bisect_right(positions, positions[i] - gap)  # cities 0..p-1 are far enough to the left
            left[i + 1] = max(left[i], revenue[i] + left[p])
        right = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            q = bisect_left(positions, positions[i] + gap)  # cities q..n-1 are far enough to the right
            right[i] = max(right[i + 1], revenue[i] + right[q])
        best = left[n]
        for d in range(n):
            lo = bisect_right(positions, positions[d] - 2 * gap)
            hi = bisect_left(positions, positions[d] + 2 * gap)
            best = max(best, boost * revenue[d] + left[lo] + right[hi])
        return best
