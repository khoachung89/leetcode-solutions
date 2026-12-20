class Solution:
    def beautifulPartitions(self, s: str, k: int, minLength: int) -> int:
        MOD = 10**9 + 7
        n = len(s)
        primes = set("2357")
        if s[0] not in primes or s[-1] in primes:
            return 0

        def can_cut(i: int) -> bool:
            # a cut before index i: the left part ends on a non-prime, the right starts on a prime
            return s[i - 1] not in primes and s[i] in primes

        # prev[p]: ways to split s[:p] into j - 1 parts, p being a legal boundary
        prev = [0] * (n + 1)
        prev[0] = 1
        for _ in range(k):
            cur = [0] * (n + 1)
            acc = 0  # sum of prev[p] over boundaries p <= i - minLength
            for i in range(minLength, n + 1):
                acc = (acc + prev[i - minLength]) % MOD
                if i == n or can_cut(i):
                    cur[i] = acc
            prev = cur
        return prev[n]
