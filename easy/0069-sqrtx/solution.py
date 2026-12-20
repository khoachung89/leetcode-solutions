class Solution:
    def mySqrt(self, x: int) -> int:
        # Largest r with r * r <= x lies in [0, x]; for x >= 2 it is at most x // 2.
        lo, hi = 0, x
        while lo < hi:
            mid = (lo + hi + 1) // 2  # round up so lo = mid always makes progress
            if mid * mid <= x:
                lo = mid
            else:
                hi = mid - 1
        return lo
