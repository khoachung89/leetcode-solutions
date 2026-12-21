MOD = 10**9 + 7


class Solution:
    def countGoodArrays(self, n: int, m: int, k: int) -> int:
        # choose which k of the n - 1 adjacent pairs are equal, m choices for the first value,
        # and m - 1 choices for every value that starts a new block
        fact = [1] * n
        for i in range(1, n):
            fact[i] = fact[i - 1] * i % MOD
        choose = fact[n - 1] * pow(fact[k] * fact[n - 1 - k] % MOD, MOD - 2, MOD) % MOD
        return choose * m % MOD * pow(m - 1, n - 1 - k, MOD) % MOD
