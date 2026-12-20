from math import isqrt


class Solution:
    def countTriples(self, n: int) -> int:
        count = 0
        for a in range(1, n + 1):
            for b in range(1, n + 1):
                s = a * a + b * b
                c = isqrt(s)
                if c <= n and c * c == s:
                    count += 1  # ordered pair (a, b): (3,4,5) and (4,3,5) both count
        return count
