from math import gcd


def min_digits(r: int):
    """Smallest sorted list of digits 2..9 whose product is r, or None if r has a prime factor above 7."""
    digits = []
    for d in range(9, 1, -1):
        while r % d == 0:
            digits.append(d)
            r //= d
    if r != 1:
        return None
    digits.reverse()
    return digits


class Solution:
    def smallestNumber(self, num: str, t: int) -> str:
        if min_digits(t) is None:
            return "-1"
        n = len(num)
        # need[i]: what the digits from position i on must still supply, given the prefix num[:i]
        need = [t] * (n + 1)
        zero = n  # first position holding a 0; prefixes may not reach past it
        for i, ch in enumerate(num):
            d = ord(ch) - 48
            if d == 0:
                zero = i
                break
            need[i + 1] = need[i] // gcd(need[i], d)
        if zero == n and need[n] == 1:
            return num
        # keep the longest prefix of num we can, raise the next digit, fill the rest minimally
        for i in range(min(zero, n - 1), -1, -1):
            rest = n - i - 1
            for d in range(ord(num[i]) - 47, 10):
                digits = min_digits(need[i] // gcd(need[i], d))
                if len(digits) <= rest:
                    tail = "1" * (rest - len(digits)) + "".join(map(str, digits))
                    return num[:i] + str(d) + tail
        # no answer with n digits: use the shortest longer one
        digits = min_digits(t)
        length = max(n + 1, len(digits))
        return "1" * (length - len(digits)) + "".join(map(str, digits))
