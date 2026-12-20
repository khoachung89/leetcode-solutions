from typing import List


class Solution:
    def minSpeedOnTime(self, dist: List[int], hour: float) -> int:
        limit = round(hour * 100)  # hour has at most two decimals: work in hundredths
        n = len(dist)

        def on_time(v: int) -> bool:
            whole = 0  # every train but the last waits for the next whole hour
            for d in dist[:-1]:
                whole += (d + v - 1) // v
                if whole * 100 >= limit:
                    return False
            rem = limit - whole * 100  # hundredths of an hour left for the last train
            return dist[-1] * 100 <= rem * v  # dist[-1] / v <= rem / 100

        lo, hi = 1, 10**7
        if not on_time(hi):
            return -1
        while lo < hi:
            mid = (lo + hi) // 2
            if on_time(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
