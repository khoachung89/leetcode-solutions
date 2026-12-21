class Solution:
    def numberOfWays(self, n: int, x: int, y: int) -> int:
        MOD = 10**9 + 7
        # f[j]: ways to send the performers seen so far onto j chosen (ordered) stages,
        # every one of those j stages getting at least one performer.
        f = [0] * (x + 1)
        f[0] = 1
        for _ in range(n):
            for j in range(x, 0, -1):
                # the new performer joins one of j used stages, or opens one of j "new" slots
                f[j] = (f[j] + f[j - 1]) * j % MOD
            f[0] = 0
        ans = 0
        comb = 1  # C(x, j)
        powy = 1  # y^j
        for j in range(1, x + 1):
            comb = comb * (x - j + 1) % MOD * pow(j, MOD - 2, MOD) % MOD
            powy = powy * y % MOD
            ans = (ans + comb * f[j] % MOD * powy) % MOD
        return ans
