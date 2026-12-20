class Solution:
    def countPrimes(self, n: int) -> int:
        if n < 3:
            return 0
        is_prime = bytearray([1]) * n  # is_prime[i] for 0 <= i < n
        is_prime[0] = is_prime[1] = 0
        i = 2
        while i * i < n:
            if is_prime[i]:
                # Smaller multiples of i were already crossed out by smaller primes.
                is_prime[i * i :: i] = bytes(len(range(i * i, n, i)))
            i += 1
        return sum(is_prime)
