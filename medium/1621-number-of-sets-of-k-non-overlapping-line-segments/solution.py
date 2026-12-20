class Solution:
    def numberOfSets(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        # Answer = C(n + k - 1, 2k): pick 2k positions out of n + k - 1 "stretched" points.
        m, r = n + k - 1, 2 * k
        num = den = 1
        for i in range(r):
            num = num * (m - i) % MOD
            den = den * (i + 1) % MOD
        return num * pow(den, MOD - 2, MOD) % MOD
