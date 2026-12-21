from math import gcd
from typing import List


class Solution:
    def countCoprime(self, mat: List[List[int]]) -> int:
        MOD = 10**9 + 7
        top = max(max(row) for row in mat)
        # dp[g] = ways to pick from the rows so far with gcd g (dp[0] = nothing picked)
        dp = [0] * (top + 1)
        dp[0] = 1
        for row in mat:
            cnt = [0] * (top + 1)
            for x in row:
                cnt[x] += 1
            ndp = [0] * (top + 1)
            for g in range(top + 1):
                if dp[g] == 0:
                    continue
                for x in range(1, top + 1):
                    if cnt[x]:
                        ng = gcd(g, x)
                        ndp[ng] = (ndp[ng] + dp[g] * cnt[x]) % MOD
            dp = ndp
        return dp[1]
