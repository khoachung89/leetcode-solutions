from math import isqrt


class Solution:
    def largestPalindrome(self, n: int) -> int:
        if n == 1:
            return 9  # 3 * 3; for n >= 2 the best palindrome has 2n digits
        base = 10**n
        for z in range(1, base):
            # Candidate palindromes in decreasing order: left half = base - z.
            left = base - z
            right = 0
            t = left
            while t:
                right = right * 10 + t % 10
                t //= 10
            # Look for factors (base - x)(base - y). Expanding gives
            # x + y = z + k and x * y = right + k * base for some k >= 0,
            # so x and y are the roots of u^2 - (z + k) u + (right + k * base).
            k = 0
            while True:
                s = z + k
                disc = s * s - 4 * (right + k * base)
                if disc < 0:
                    break  # disc only shrinks as k grows
                r = isqrt(disc)
                if r * r == disc:
                    x, y = (s - r) // 2, (s + r) // 2
                    if x >= 1 and base - y >= base // 10:  # both factors have n digits
                        return (left % 1337 * (base % 1337) + right) % 1337
                k += 1
        return -1
