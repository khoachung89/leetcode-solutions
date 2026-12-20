from typing import List


class Solution:
    def minimumLines(self, stockPrices: List[List[int]]) -> int:
        pts = sorted(stockPrices)  # by day
        if len(pts) < 2:
            return 0
        lines = 1
        for i in range(2, len(pts)):
            (x0, y0), (x1, y1), (x2, y2) = pts[i - 2], pts[i - 1], pts[i]
            # slopes differ  <=>  cross-multiplied differences differ (no division)
            if (y1 - y0) * (x2 - x1) != (y2 - y1) * (x1 - x0):
                lines += 1
        return lines
