from math import sqrt
from typing import List


class Solution:
    def bestCoordinate(self, towers: List[List[int]], radius: int) -> List[int]:
        max_x = max(t[0] for t in towers)
        max_y = max(t[1] for t in towers)
        r2 = radius * radius
        best, best_q = [0, 0], 0
        # scanning x then y in increasing order means the first strict improvement
        # is already the lexicographically smallest point with that quality
        for x in range(max_x + 1):
            for y in range(max_y + 1):
                q = 0
                for tx, ty, tq in towers:
                    d2 = (tx - x) ** 2 + (ty - y) ** 2
                    if d2 <= r2:
                        q += int(tq / (1 + sqrt(d2)))
                if q > best_q:
                    best_q, best = q, [x, y]
        return best
