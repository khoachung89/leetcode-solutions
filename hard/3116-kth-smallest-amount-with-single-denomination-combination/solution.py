from math import gcd
from typing import List


class Solution:
    def findKthSmallest(self, coins: List[int], k: int) -> int:
        hi = min(coins) * k  # the k-th multiple of the smallest coin is always enough
        # inclusion-exclusion terms: (lcm of a non-empty subset, sign)
        terms = []
        n = len(coins)
        lcm_of = [1] * (1 << n)
        for mask in range(1, 1 << n):
            low = mask & -mask
            i = low.bit_length() - 1
            prev = lcm_of[mask ^ low]
            if prev > hi:
                lcm_of[mask] = hi + 1  # already too big: no multiple fits below hi
            else:
                lcm_of[mask] = prev // gcd(prev, coins[i]) * coins[i]
            if lcm_of[mask] <= hi:
                terms.append((lcm_of[mask], 1 if bin(mask).count("1") % 2 else -1))

        def count(x: int) -> int:
            """How many positive amounts <= x are multiples of at least one coin."""
            return sum(sign * (x // l) for l, sign in terms)

        lo = 1
        while lo < hi:
            mid = (lo + hi) // 2
            if count(mid) >= k:
                hi = mid
            else:
                lo = mid + 1
        return lo
