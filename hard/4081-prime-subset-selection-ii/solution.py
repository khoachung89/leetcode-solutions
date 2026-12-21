from typing import List


class Solution:
    def maxPrimeSubset(self, n: int, s: int) -> List[int]:
        primes = [p for p in range(2, n + 1) if all(p % d for d in range(2, int(p ** 0.5) + 1))]
        m = len(primes)
        INF = float("inf")
        # f[i][t] = fewest primes from primes[i:] with sum exactly t
        f = [[INF] * (s + 1) for _ in range(m + 1)]
        f[m][0] = 0
        for i in range(m - 1, -1, -1):
            p = primes[i]
            nxt, cur = f[i + 1], f[i]
            for t in range(s + 1):
                best = nxt[t]
                if t >= p and nxt[t - p] + 1 < best:
                    best = nxt[t - p] + 1
                cur[t] = best
        best_sum = 0
        for t in range(s, 0, -1):
            if f[0][t] < INF:
                best_sum = t
                break
        if best_sum == 0:
            return []
        # rebuild: take the smallest next prime that still allows an optimal finish
        result = []
        need = f[0][best_sum]
        rem = best_sum
        i = 0
        while need > 0:
            while not (primes[i] <= rem and f[i + 1][rem - primes[i]] == need - 1):
                i += 1
            result.append(primes[i])
            rem -= primes[i]
            need -= 1
            i += 1
        return result
