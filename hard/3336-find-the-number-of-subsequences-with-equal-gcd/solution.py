from math import gcd
from typing import List


class Solution:
    def subsequencePairCount(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        m = max(nums)
        # dp[a][b]: ways so far with gcd(seq1) = a and gcd(seq2) = b (0 = still empty)
        dp = [[0] * (m + 1) for _ in range(m + 1)]
        dp[0][0] = 1
        for x in nums:
            g = [gcd(v, x) for v in range(m + 1)]  # gcd(0, x) = x
            nxt = [row[:] for row in dp]  # x skipped
            for a in range(m + 1):
                row = dp[a]
                target = nxt[g[a]]
                own = nxt[a]
                for b in range(m + 1):
                    v = row[b]
                    if v:
                        target[b] += v  # x joins seq1
                        own[g[b]] += v  # x joins seq2
            for row in nxt:
                for b in range(m + 1):
                    row[b] %= MOD
            dp = nxt
        return sum(dp[v][v] for v in range(1, m + 1)) % MOD
