from typing import List


class Solution:
    def findProductsOfElements(self, queries: List[List[int]]) -> List[int]:
        def bits_upto(x: int) -> int:
            """Total number of set bits over 1..x."""
            total, b = 0, 0
            while (1 << b) <= x:
                period = 1 << (b + 1)
                total += (x + 1) // period * (1 << b) + max(0, (x + 1) % period - (1 << b))
                b += 1
            return total

        def exps_upto(x: int) -> int:
            """Sum of bit positions over 1..x (each set bit b adds b)."""
            total, b = 0, 0
            while (1 << b) <= x:
                period = 1 << (b + 1)
                ones = (x + 1) // period * (1 << b) + max(0, (x + 1) % period - (1 << b))
                total += ones * b
                b += 1
            return total

        def prefix(k: int) -> int:
            """Sum of exponents of big_nums[0..k)."""
            if k == 0:
                return 0
            lo, hi = 0, 1
            while bits_upto(hi) <= k:
                hi *= 2
            # largest x with bits_upto(x) <= k
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if bits_upto(mid) <= k:
                    lo = mid
                else:
                    hi = mid - 1
            total = exps_upto(lo)
            rem = k - bits_upto(lo)
            x, b = lo + 1, 0
            while rem > 0:  # the lowest rem set bits of x
                if (x >> b) & 1:
                    total += b
                    rem -= 1
                b += 1
            return total

        return [pow(2, prefix(r + 1) - prefix(l), m) for l, r, m in queries]
