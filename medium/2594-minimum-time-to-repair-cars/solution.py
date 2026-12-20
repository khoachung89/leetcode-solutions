from math import isqrt
from typing import List


class Solution:
    def repairCars(self, ranks: List[int], cars: int) -> int:
        def repaired(t: int) -> int:
            return sum(isqrt(t // r) for r in ranks)

        lo, hi = 1, min(ranks) * cars * cars
        while lo < hi:
            mid = (lo + hi) // 2
            if repaired(mid) >= cars:
                hi = mid
            else:
                lo = mid + 1
        return lo
