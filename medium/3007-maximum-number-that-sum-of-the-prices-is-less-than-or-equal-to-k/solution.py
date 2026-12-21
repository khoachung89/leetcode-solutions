class Solution:
    def findMaximumNumber(self, k: int, x: int) -> int:
        def fits(n: int) -> bool:
            # total price of 1..n, counted bit position by bit position
            total, b = 0, x - 1
            while (1 << b) <= n:
                block = 1 << (b + 1)
                ones = (n + 1) // block * (1 << b) + max(0, (n + 1) % block - (1 << b))
                total += ones
                if total > k:
                    return False
                b += x
            return True

        # every number from 2^(x-1) on contributes a bit at position x about half the time,
        # so the answer is below 2k + 2^x
        lo, hi = 0, 2 * k + (1 << x)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if fits(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
