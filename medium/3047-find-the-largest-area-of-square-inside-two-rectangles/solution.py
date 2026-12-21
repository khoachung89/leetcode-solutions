from typing import List


class Solution:
    def largestSquareArea(self, bottomLeft: List[List[int]], topRight: List[List[int]]) -> int:
        n = len(bottomLeft)
        best = 0
        for i in range(n):
            ax1, ay1 = bottomLeft[i]
            ax2, ay2 = topRight[i]
            for j in range(i + 1, n):
                bx1, by1 = bottomLeft[j]
                bx2, by2 = topRight[j]
                # overlap width and height of the two rectangles
                w = min(ax2, bx2) - max(ax1, bx1)
                h = min(ay2, by2) - max(ay1, by1)
                best = max(best, min(w, h))  # negative when they do not overlap
        return best * best
