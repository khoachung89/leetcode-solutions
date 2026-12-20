from math import gcd


class Solution:
    def nthMagicalNumber(self, n: int, a: int, b: int) -> int:
        MOD = 10**9 + 7
        lcm = a // gcd(a, b) * b

        def count(x: int) -> int:
            # Magical numbers <= x, by inclusion-exclusion.
            return x // a + x // b - x // lcm

        # count(x) never decreases, so binary search the smallest x with count(x) >= n.
        lo, hi = min(a, b), n * min(a, b)
        while lo < hi:
            mid = (lo + hi) // 2
            if count(mid) >= n:
                hi = mid
            else:
                lo = mid + 1
        return lo % MOD
