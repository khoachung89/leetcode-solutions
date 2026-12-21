from math import isqrt
from typing import List


class Solution:
    def minNumberOfSeconds(self, mountainHeight: int, workerTimes: List[int]) -> int:
        def height_done(limit: int) -> int:
            # each worker lowers the largest x with t * x(x+1)/2 <= limit
            total = 0
            for t in workerTimes:
                c = limit // t  # need x(x+1)/2 <= c
                x = (isqrt(8 * c + 1) - 1) // 2
                total += x
                if total >= mountainHeight:
                    return total
            return total

        lo, hi = 1, min(workerTimes) * mountainHeight * (mountainHeight + 1) // 2
        while lo < hi:
            mid = (lo + hi) // 2
            if height_done(mid) >= mountainHeight:
                hi = mid
            else:
                lo = mid + 1
        return lo
