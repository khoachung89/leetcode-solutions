from typing import List


class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        def hours(speed: int) -> int:
            return sum((p + speed - 1) // speed for p in piles)  # ceil(p / speed) per pile

        # The hours needed only shrink as speed grows, so binary search the first speed that fits.
        lo, hi = 1, max(piles)
        while lo < hi:
            mid = (lo + hi) // 2
            if hours(mid) <= h:
                hi = mid
            else:
                lo = mid + 1
        return lo
