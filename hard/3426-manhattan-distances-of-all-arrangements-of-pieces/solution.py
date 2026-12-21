class Solution:
    def distanceSum(self, m: int, n: int, k: int) -> int:
        MOD = 10**9 + 7
        cells = m * n

        # Sum of Manhattan distances over all unordered pairs of cells.
        pair_sum = 0
        for d in range(1, m):  # row gap d: (m - d) row pairs, n * n column choices
            pair_sum += d * (m - d) % MOD * n % MOD * n
        for d in range(1, n):  # column gap d: (n - d) column pairs, m * m row choices
            pair_sum += d * (n - d) % MOD * m % MOD * m
        pair_sum %= MOD

        # Each pair appears in C(cells - 2, k - 2) arrangements.
        top, bottom = cells - 2, k - 2
        fact = [1] * (top + 1)
        for i in range(1, top + 1):
            fact[i] = fact[i - 1] * i % MOD
        ways = fact[top] * pow(fact[bottom] * fact[top - bottom] % MOD, MOD - 2, MOD) % MOD
        return pair_sum * ways % MOD
