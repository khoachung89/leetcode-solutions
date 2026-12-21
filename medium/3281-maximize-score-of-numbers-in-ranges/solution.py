from typing import List


class Solution:
    def maxPossibleScore(self, start: List[int], d: int) -> int:
        start = sorted(start)

        def feasible(gap: int) -> bool:
            # place each pick as low as possible while keeping at least `gap` from the previous one
            cur = start[0]
            for s in start[1:]:
                cur = max(cur + gap, s)
                if cur > s + d:
                    return False
            return True

        lo, hi = 0, (start[-1] + d - start[0]) // (len(start) - 1)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if feasible(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
