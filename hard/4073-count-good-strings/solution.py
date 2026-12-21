MOD = 10**9 + 7


class Solution:
    def countGoodStrings(self, n: int) -> int:
        # Good strings are exactly the a/b strings whose maximal runs all have odd length.
        # Compositions of n into odd parts are counted by Fibonacci F(n); 2 choices of first letter.
        def fib(m: int):
            # (F(m), F(m + 1)) modulo MOD by fast doubling
            if m == 0:
                return 0, 1
            f, g = fib(m >> 1)
            c = f * ((2 * g - f) % MOD) % MOD
            d = (f * f + g * g) % MOD
            return (d, (c + d) % MOD) if m & 1 else (c, d)

        return 2 * fib(n)[0] % MOD
