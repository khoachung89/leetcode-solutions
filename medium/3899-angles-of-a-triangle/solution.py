import math
from typing import List


class Solution:
    def internalAngles(self, sides: List[int]) -> List[float]:
        a, b, c = sorted(sides)
        if a + b <= c:  # degenerate or impossible
            return []

        def angle(opp, x, y):
            cos = (x * x + y * y - opp * opp) / (2 * x * y)
            return math.degrees(math.acos(max(-1.0, min(1.0, cos))))

        # the smallest side faces the smallest angle, so the order is already sorted
        return [angle(a, b, c), angle(b, a, c), angle(c, a, b)]
