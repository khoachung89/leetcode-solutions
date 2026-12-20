from typing import List

MOD = 10**9 + 7
MAX_EXP = 13  # 2^13 = 8192 <= 10^4 < 2^14


class Solution:
    def waysToFillArray(self, queries: List[List[int]]) -> List[int]:
        max_n = max(n for n, _ in queries)
        rows = max_n + MAX_EXP  # need C(n - 1 + e, e) with e <= MAX_EXP
        # Pascal's triangle, only the first MAX_EXP + 1 columns
        comb = [[0] * (MAX_EXP + 1) for _ in range(rows)]
        for i in range(rows):
            comb[i][0] = 1
            for j in range(1, min(i, MAX_EXP) + 1):
                comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD

        answer = []
        for n, k in queries:
            ways = 1
            p = 2
            while p * p <= k:
                e = 0
                while k % p == 0:
                    k //= p
                    e += 1
                if e:
                    # stars and bars: spread e copies of p over n slots
                    ways = ways * comb[n - 1 + e][e] % MOD
                p += 1
            if k > 1:
                ways = ways * n % MOD  # one leftover prime with exponent 1
            answer.append(ways)
        return answer
