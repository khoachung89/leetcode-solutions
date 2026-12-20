from math import gcd


class Solution:
    def commonFactors(self, a: int, b: int) -> int:
        g = gcd(a, b)
        count = 0
        i = 1
        while i * i <= g:
            if g % i == 0:
                count += 1 if i * i == g else 2
            i += 1
        return count
