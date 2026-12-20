from typing import List


class Solution:
    def maxDistance(self, position: List[int], m: int) -> int:
        pos = sorted(position)

        def fits(gap: int) -> bool:
            # greedily place balls as far left as allowed
            placed, last = 1, pos[0]
            for p in pos[1:]:
                if p - last >= gap:
                    placed += 1
                    last = p
                    if placed == m:
                        return True
            return placed >= m

        lo, hi = 1, (pos[-1] - pos[0]) // (m - 1)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if fits(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
