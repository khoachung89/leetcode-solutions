from math import gcd
from typing import List


class Solution:
    def minimumTime(self, d: List[int], r: List[int]) -> int:
        d1, d2 = d
        r1, r2 = r
        both = r1 // gcd(r1, r2) * r2

        def ok(t: int) -> bool:
            return (t - t // r1 >= d1
                    and t - t // r2 >= d2
                    and t - t // both >= d1 + d2)

        lo, hi = 1, 2 * (d1 + d2)
        while lo < hi:
            mid = (lo + hi) // 2
            if ok(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
