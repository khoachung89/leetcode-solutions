from collections import Counter
from typing import List


class Solution:
    def mostFrequentPrime(self, mat: List[List[int]]) -> int:
        def is_prime(v: int) -> bool:
            if v % 2 == 0:
                return v == 2
            f = 3
            while f * f <= v:
                if v % f == 0:
                    return False
                f += 2
            return True

        m, n = len(mat), len(mat[0])
        dirs = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
        freq = Counter()
        prime_cache = {}
        for i in range(m):
            for j in range(n):
                for di, dj in dirs:
                    r, c, v = i + di, j + dj, mat[i][j]
                    while 0 <= r < m and 0 <= c < n:
                        v = v * 10 + mat[r][c]  # each extension has at least 2 digits, so v > 10
                        if v not in prime_cache:
                            prime_cache[v] = is_prime(v)
                        if prime_cache[v]:
                            freq[v] += 1
                        r += di
                        c += dj
        best, best_count = -1, 0
        for v, cnt in freq.items():
            if cnt > best_count or (cnt == best_count and v > best):
                best, best_count = v, cnt
        return best
