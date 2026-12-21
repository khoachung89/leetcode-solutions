SMALL = [[1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 2, 1, 0, 0], [1, 3, 3, 1, 0], [1, 4, 6, 4, 1]]


def binom_mod10(m: int, r: int) -> int:
    # C(m, r) mod 2 by Lucas: odd exactly when r's bits are a subset of m's.
    mod2 = 1 if (m & r) == r else 0
    # C(m, r) mod 5 by Lucas: product over base-5 digits.
    mod5 = 1
    while r and mod5:
        mod5 = mod5 * SMALL[m % 5][r % 5] % 5
        m //= 5
        r //= 5
    # Chinese remainder: 5 is 1 mod 2 and 0 mod 5, 6 is 0 mod 2 and 1 mod 5.
    return (5 * mod2 + 6 * mod5) % 10


class Solution:
    def hasSameDigits(self, s: str) -> bool:
        m = len(s) - 2
        first = second = 0
        for i in range(m + 1):
            c = binom_mod10(m, i)
            if c:
                first += c * (ord(s[i]) - 48)
                second += c * (ord(s[i + 1]) - 48)
        return first % 10 == second % 10
