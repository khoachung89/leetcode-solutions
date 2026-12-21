from typing import List


class Solution:
    def minMaxSums(self, nums: List[int], k: int) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        inv = [1] * (n + 1)
        inv[n] = pow(fact[n], MOD - 2, MOD)
        for i in range(n, 0, -1):
            inv[i - 1] = inv[i] * i % MOD

        def comb(a: int, b: int) -> int:
            return fact[a] * inv[b] % MOD * inv[a - b] % MOD

        # ways[c] = number of ways to pick at most k - 1 of c other elements.
        ways = [0] * n
        for c in range(n):
            s = 0
            for j in range(min(c, k - 1) + 1):
                s += comb(c, j)
            ways[c] = s % MOD

        a = sorted(nums)
        total = 0
        for i, x in enumerate(a):
            # x is the maximum when the others come from the i smaller elements,
            # and the minimum when they come from the n - 1 - i larger ones.
            total += x % MOD * ((ways[i] + ways[n - 1 - i]) % MOD)
        return total % MOD
