from collections import defaultdict
from math import gcd
from typing import List


class Solution:
    def countTrapezoids(self, points: List[List[int]]) -> int:
        by_slope = defaultdict(int)       # direction -> segments
        by_line = defaultdict(int)        # (direction, line) -> segments
        by_mid = defaultdict(int)         # midpoint -> segments
        by_mid_slope = defaultdict(int)   # (midpoint, direction) -> segments
        pairs_parallel = 0    # pairs of parallel segments on different lines
        pairs_same_mid = 0    # pairs of segments sharing a midpoint, not collinear
        n = len(points)
        for i in range(n):
            x1, y1 = points[i]
            for j in range(i + 1, n):
                x2, y2 = points[j]
                dx, dy = x2 - x1, y2 - y1
                g = gcd(dx, dy)
                dx //= g
                dy //= g
                if dx < 0 or (dx == 0 and dy < 0):
                    dx, dy = -dx, -dy
                slope = (dx, dy)
                line = (dx, dy, dy * x1 - dx * y1)
                mid = (x1 + x2, y1 + y2)
                ms = (x1 + x2, y1 + y2, dx, dy)
                # count pairs as we go: new segment pairs with every earlier one
                pairs_parallel += by_slope[slope] - by_line[line]
                pairs_same_mid += by_mid[mid] - by_mid_slope[ms]
                by_slope[slope] += 1
                by_line[line] += 1
                by_mid[mid] += 1
                by_mid_slope[ms] += 1
        # every parallelogram was counted twice among parallel pairs
        return pairs_parallel - pairs_same_mid
