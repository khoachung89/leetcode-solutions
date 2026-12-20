import math
from typing import List


class Solution:
    def getMinDistSum(self, positions: List[List[int]]) -> float:
        ITER = 100  # each round keeps 2/3 of the range: 100 * (2/3)^100 is far below 1e-9

        def total(x: float, y: float) -> float:
            return sum(math.hypot(x - px, y - py) for px, py in positions)

        def best_y(x: float) -> float:
            # For a fixed x the total distance is convex in y: ternary search it.
            lo, hi = 0.0, 100.0
            for _ in range(ITER):
                m1 = lo + (hi - lo) / 3
                m2 = hi - (hi - lo) / 3
                if total(x, m1) < total(x, m2):
                    hi = m2
                else:
                    lo = m1
            return total(x, (lo + hi) / 2)

        # The minimum over y of a convex function is still convex in x.
        lo, hi = 0.0, 100.0
        for _ in range(ITER):
            m1 = lo + (hi - lo) / 3
            m2 = hi - (hi - lo) / 3
            if best_y(m1) < best_y(m2):
                hi = m2
            else:
                lo = m1
        return best_y((lo + hi) / 2)
