from typing import List


class Solution:
    def minimumTime(self, time: List[int], totalTrips: int) -> int:
        def enough(t: int) -> bool:
            trips = 0
            for x in time:
                trips += t // x
                if trips >= totalTrips:
                    return True
            return False

        lo, hi = 1, min(time) * totalTrips  # the fastest bus alone finishes by hi
        while lo < hi:
            mid = (lo + hi) // 2
            if enough(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
