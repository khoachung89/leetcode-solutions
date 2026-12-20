from typing import List


class Solution:
    def maxHeight(self, cuboids: List[List[int]]) -> int:
        # Rotate every cuboid so its largest side is the height, then sort.
        boxes = sorted(sorted(c) for c in cuboids)
        n = len(boxes)
        dp = [0] * n  # dp[i] = tallest stack whose top box is boxes[i]
        best = 0
        for i in range(n):
            a, b, c = boxes[i]
            dp[i] = c
            for j in range(i):
                x, y, z = boxes[j]
                if x <= a and y <= b and z <= c:
                    dp[i] = max(dp[i], dp[j] + c)
            best = max(best, dp[i])
        return best
