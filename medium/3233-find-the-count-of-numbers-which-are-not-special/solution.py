from math import isqrt


class Solution:
    def nonSpecialCount(self, l: int, r: int) -> int:
        # special numbers (exactly two proper divisors) are the squares of primes
        lim = isqrt(r)
        is_prime = [True] * (lim + 1)
        special = 0
        for p in range(2, lim + 1):
            if is_prime[p]:
                if p * p >= l:
                    special += 1
                for q in range(p * p, lim + 1, p):
                    is_prime[q] = False
        return (r - l + 1) - special
