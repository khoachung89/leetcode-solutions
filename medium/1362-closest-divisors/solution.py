import math
from typing import List


class Solution:
    def closestDivisors(self, num: int) -> List[int]:
        # Walk divisors down from sqrt(num + 2): the first hit is the closest pair.
        # For the same d, num + 1 gives the smaller gap, so it is checked first.
        for d in range(math.isqrt(num + 2), 0, -1):
            if (num + 1) % d == 0:
                return [d, (num + 1) // d]
            if (num + 2) % d == 0:
                return [d, (num + 2) // d]
        return []
