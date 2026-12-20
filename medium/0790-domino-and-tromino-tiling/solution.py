class Solution:
    def numTilings(self, n: int) -> int:
        MOD = 10**9 + 7
        # f(i) = ways to tile a full 2 x i board; f(i) = 2 f(i-1) + f(i-3)
        a, b, c = 1, 1, 2  # f(0), f(1), f(2)
        if n <= 2:
            return [1, 1, 2][n]
        for _ in range(3, n + 1):
            a, b, c = b, c, (2 * c + a) % MOD
        return c
