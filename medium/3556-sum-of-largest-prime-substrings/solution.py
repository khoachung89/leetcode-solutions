class Solution:
    def sumOfLargestPrimes(self, s: str) -> int:
        def is_prime(x: int) -> bool:
            if x < 2:
                return False
            if x % 2 == 0:
                return x == 2
            i = 3
            while i * i <= x:
                if x % i == 0:
                    return False
                i += 2
            return True

        primes = set()
        for i in range(len(s)):
            value = 0
            for j in range(i, len(s)):
                value = value * 10 + int(s[j])  # leading zeros vanish on their own
                if value not in primes and is_prime(value):
                    primes.add(value)
        return sum(sorted(primes, reverse=True)[:3])
