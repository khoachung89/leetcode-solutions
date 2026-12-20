class Solution:
    def numPrimeArrangements(self, n: int) -> int:
        MOD = 10**9 + 7
        # Sieve of Eratosthenes to count the primes in 1..n.
        is_prime = [False, False] + [True] * (n - 1)
        i = 2
        while i * i <= n:
            if is_prime[i]:
                for j in range(i * i, n + 1, i):
                    is_prime[j] = False
            i += 1
        primes = sum(is_prime[: n + 1])

        # Primes permute among the prime positions, the rest among the others.
        ans = 1
        for k in range(2, primes + 1):
            ans = ans * k % MOD
        for k in range(2, n - primes + 1):
            ans = ans * k % MOD
        return ans
