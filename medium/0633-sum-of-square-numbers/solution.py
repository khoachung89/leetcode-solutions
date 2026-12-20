from math import isqrt


class Solution:
    def judgeSquareSum(self, c: int) -> bool:
        a, b = 0, isqrt(c)  # a^2 + b^2 must reach c with a <= b
        while a <= b:
            s = a * a + b * b
            if s == c:
                return True
            if s < c:
                a += 1  # sum too small: grow the smaller square
            else:
                b -= 1  # sum too large: shrink the larger square
        return False
