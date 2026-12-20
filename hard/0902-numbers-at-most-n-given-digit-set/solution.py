from typing import List


class Solution:
    def atMostNGivenDigitSet(self, digits: List[str], n: int) -> int:
        s = str(n)
        L, k = len(s), len(digits)
        # every number with fewer digits than n
        total = sum(k ** length for length in range(1, L))
        # numbers with exactly L digits, built from the left
        for i, c in enumerate(s):
            smaller = sum(1 for d in digits if d < c)
            total += smaller * k ** (L - i - 1)  # any digit may follow a smaller one
            if c not in digits:
                return total  # cannot match this digit, so no tie continues
        return total + 1  # n itself is made of allowed digits
