from typing import List


class Solution:
    def maxArea(self, coords: List[List[int]]) -> int:
        def best_with_side_on(axis: int) -> int:
            # a side lies on a line where coordinate `axis` is constant;
            # the widest such side times the farthest point from that line
            other = 1 - axis
            lo, hi = {}, {}
            far_lo = min(p[axis] for p in coords)
            far_hi = max(p[axis] for p in coords)
            for p in coords:
                key, val = p[axis], p[other]
                if key not in lo or val < lo[key]:
                    lo[key] = val
                if key not in hi or val > hi[key]:
                    hi[key] = val
            best = 0
            for key in lo:
                base = hi[key] - lo[key]
                height = max(key - far_lo, far_hi - key)
                best = max(best, base * height)
            return best

        ans = max(best_with_side_on(0), best_with_side_on(1))
        return ans if ans > 0 else -1
