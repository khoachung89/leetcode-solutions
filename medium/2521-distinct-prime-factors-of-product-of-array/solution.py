from typing import List


class Solution:
    def distinctPrimeFactors(self, nums: List[int]) -> int:
        primes = set()
        for x in nums:
            p = 2
            while p * p <= x:
                if x % p == 0:
                    primes.add(p)
                    while x % p == 0:
                        x //= p
                p += 1
            if x > 1:
                primes.add(x)  # what is left is a prime itself
        return len(primes)
