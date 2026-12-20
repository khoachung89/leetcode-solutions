class Solution:
    def arrangeCoins(self, n: int) -> int:
        # largest k with k * (k + 1) / 2 <= n
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi + 1) // 2  # upper middle so the loop always shrinks
            if mid * (mid + 1) // 2 <= n:
                lo = mid
            else:
                hi = mid - 1
        return lo
