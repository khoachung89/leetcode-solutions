from math import gcd


class Solution:
    def repeatedStringMatch(self, a: str, b: str, x: int, y: int) -> bool:
        la, lb = len(a), len(b)
        length = lb * y  # length of b repeated y times
        # Pairs (i mod la, i mod lb) repeat every lcm(la, lb) characters, so checking
        # that many characters (or fewer, if the pattern is shorter) is enough.
        check = min(length, la * lb // gcd(la, lb))
        for offset in range(la):
            if offset + length > la * x:
                break  # the copy would run past the end of a repeated x times
            if all(b[i % lb] == a[(offset + i) % la] for i in range(check)):
                return True
        return False
