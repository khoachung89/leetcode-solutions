class Solution:
    def countKthRoots(self, l: int, r: int, k: int) -> int:
        def at_most(limit: int) -> int:
            """Number of x >= 0 with x^k <= limit."""
            if limit < 0:
                return 0
            lo, hi = 0, limit  # largest x with x^k <= limit lies in [0, limit] (limit >= 1 when it matters)
            if hi < 1:
                hi = 1
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if power_at_most(mid, k, limit):
                    lo = mid
                else:
                    hi = mid - 1
            return lo + 1

        def power_at_most(x: int, e: int, limit: int) -> bool:
            p = 1
            for _ in range(e):
                p *= x
                if p > limit:
                    return False
            return True

        return at_most(r) - at_most(l - 1)
