from math import gcd


class Solution:
    def isRationalEqual(self, s: str, t: str) -> bool:
        return self._fraction(s) == self._fraction(t)

    @staticmethod
    def _fraction(s: str):
        # Turn "I.N(R)" into a reduced fraction (numerator, denominator).
        integer, _, rest = s.partition(".")
        if "(" in rest:
            non_rep, rep = rest[:-1].split("(")
        else:
            non_rep, rep = rest, ""
        a, b = len(non_rep), len(rep)
        # value = I + N / 10^a + R / (10^a * (10^b - 1))
        if b == 0:
            num = int(integer) * 10**a + int(non_rep or "0")
            den = 10**a
        else:
            den = 10**a * (10**b - 1)
            num = (int(integer) * 10**a + int(non_rep or "0")) * (10**b - 1) + int(rep)
        g = gcd(num, den)
        return num // g, den // g
