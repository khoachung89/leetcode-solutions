class Solution:
    def minimumPerimeter(self, neededApples: int) -> int:
        # a square with corners (+-k, +-k) holds 2k(k+1)(2k+1) apples
        lo, hi = 1, 100000
        while lo < hi:
            mid = (lo + hi) // 2
            if 2 * mid * (mid + 1) * (2 * mid + 1) >= neededApples:
                hi = mid
            else:
                lo = mid + 1
        return 8 * lo
