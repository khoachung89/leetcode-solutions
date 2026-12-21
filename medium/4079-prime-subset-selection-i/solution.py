from typing import List


class Solution:
    def maxPrimes(self, n: int, s: int) -> List[int]:
        # To pick as many primes as possible, pick the smallest ones first.
        if n < 2:
            return []
        sieve = bytearray([1]) * (n + 1)
        sieve[0] = sieve[1] = 0
        i = 2
        while i * i <= n:
            if sieve[i]:
                sieve[i * i :: i] = bytearray(len(range(i * i, n + 1, i)))
            i += 1
        result = []
        total = 0
        for p in range(2, n + 1):
            if sieve[p]:
                if total + p > s:
                    break
                total += p
                result.append(p)
        return result
