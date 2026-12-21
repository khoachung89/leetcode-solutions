from typing import List

MOD = 10**9 + 7


class Solution:
    def numberOfSequence(self, n: int, sick: List[int]) -> int:
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        healthy = n - len(sick)
        ans = fact[healthy]
        denom = 1
        # Gaps at both ends: infection spreads from one side only.
        for g in (sick[0], n - 1 - sick[-1]):
            denom = denom * fact[g] % MOD
        # Inner gaps: each step picks the left or the right end, except the last.
        for a, b in zip(sick, sick[1:]):
            g = b - a - 1
            if g > 0:
                denom = denom * fact[g] % MOD
                ans = ans * pow(2, g - 1, MOD) % MOD
        return ans * pow(denom, MOD - 2, MOD) % MOD
