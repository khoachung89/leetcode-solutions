from typing import List


class Solution:
    def nthSuperUglyNumber(self, n: int, primes: List[int]) -> int:
        ugly = [1] * n
        idx = [0] * len(primes)  # idx[j]: next ugly number to multiply by primes[j]
        nxt = primes[:]  # nxt[j] = ugly[idx[j]] * primes[j], the candidate from prime j
        for i in range(1, n):
            smallest = min(nxt)
            ugly[i] = smallest
            for j, p in enumerate(primes):
                if nxt[j] == smallest:  # advance every prime that produced it (no duplicates)
                    idx[j] += 1
                    nxt[j] = ugly[idx[j]] * p
        return ugly[n - 1]
