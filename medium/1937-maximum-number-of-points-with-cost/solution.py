from typing import List


class Solution:
    def maxPoints(self, points: List[List[int]]) -> int:
        n = len(points[0])
        prev = points[0][:]  # best total ending at each column of the current row
        for row in points[1:]:
            # left[c] = max over k <= c of prev[k] - (c - k); right[c] the same for k >= c.
            left = [0] * n
            left[0] = prev[0]
            for c in range(1, n):
                left[c] = max(left[c - 1] - 1, prev[c])
            right = [0] * n
            right[-1] = prev[-1]
            for c in range(n - 2, -1, -1):
                right[c] = max(right[c + 1] - 1, prev[c])
            prev = [row[c] + max(left[c], right[c]) for c in range(n)]
        return max(prev)
