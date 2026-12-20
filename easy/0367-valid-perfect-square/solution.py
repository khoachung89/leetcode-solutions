class Solution:
    def isPerfectSquare(self, num: int) -> bool:
        # sqrt(2^31 - 1) < 46341, so the root (if any) is at most 46340.
        lo, hi = 1, min(num, 46340)
        while lo <= hi:
            mid = (lo + hi) // 2
            sq = mid * mid
            if sq == num:
                return True
            if sq < num:
                lo = mid + 1
            else:
                hi = mid - 1
        return False
