from typing import List


class Solution:
    def minDays(self, bloomDay: List[int], m: int, k: int) -> int:
        if m * k > len(bloomDay):
            return -1  # not enough flowers in the whole garden

        def bouquets_by(day: int) -> int:
            made = run = 0
            for b in bloomDay:
                if b <= day:
                    run += 1
                    if run == k:  # k adjacent bloomed flowers make one bouquet
                        made += 1
                        run = 0
                else:
                    run = 0
            return made

        lo, hi = min(bloomDay), max(bloomDay)
        while lo < hi:  # find the first day on which m bouquets are possible
            mid = (lo + hi) // 2
            if bouquets_by(mid) >= m:
                hi = mid
            else:
                lo = mid + 1
        return lo
