MOD = 10**9 + 7


class Solution:
    def stringCount(self, n: int) -> int:
        # Count the strings that miss the multiset {l, e, e, t} and subtract.
        # Bad events: A = no 'l', B = fewer than two 'e', C = no 't'.
        def p(base: int, exp: int) -> int:
            return pow(base, exp, MOD)

        total = p(26, n)
        # |A| + |B| + |C|
        single = 3 * p(25, n) + n * p(25, n - 1)
        # |A∩B| + |A∩C| + |B∩C|
        double = 3 * p(24, n) + 2 * n * p(24, n - 1)
        # |A∩B∩C|
        triple = p(23, n) + n * p(23, n - 1)
        return (total - single + double - triple) % MOD
