from bisect import bisect_left
from typing import List


class Solution:
    def primeSubOperation(self, nums: List[int]) -> bool:
        limit = max(nums) + 1
        sieve = [True] * (limit + 1)
        sieve[0] = sieve[1] = False
        for i in range(2, int(limit ** 0.5) + 1):
            if sieve[i]:
                for j in range(i * i, limit + 1, i):
                    sieve[j] = False
        primes = [i for i in range(2, limit + 1) if sieve[i]]

        prev = 0
        for x in nums:
            # largest prime p with p < x - prev, so that x - p > prev
            idx = bisect_left(primes, x - prev) - 1
            if idx >= 0:
                x -= primes[idx]
            if x <= prev:
                return False
            prev = x
        return True
