from math import gcd


class Solution:
    def fractionAddition(self, expression: str) -> str:
        num, den = 0, 1  # running sum num/den, kept in lowest terms
        i, n = 0, len(expression)
        while i < n:
            sign = 1
            if expression[i] in "+-":
                sign = -1 if expression[i] == "-" else 1
                i += 1
            a = 0
            while expression[i] != "/":
                a = a * 10 + int(expression[i])
                i += 1
            i += 1  # skip '/'
            b = 0
            while i < n and expression[i].isdigit():
                b = b * 10 + int(expression[i])
                i += 1
            # num/den + sign*a/b, then reduce.
            num = num * b + sign * a * den
            den *= b
            g = gcd(abs(num), den)
            num //= g
            den //= g
        return f"{num}/{den}"
