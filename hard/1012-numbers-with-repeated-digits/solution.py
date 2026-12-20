class Solution:
    def numDupDigitsAtMostN(self, n: int) -> int:
        def perm(m: int, k: int) -> int:
            # ways to fill k positions with distinct digits picked from m choices
            result = 1
            for i in range(k):
                result *= m - i
            return result

        digits = [int(c) for c in str(n + 1)]  # count distinct-digit numbers < n + 1
        length = len(digits)
        unique = 0

        # shorter numbers: first digit 1-9, the rest distinct from 9 remaining digits
        for k in range(1, length):
            unique += 9 * perm(9, k - 1)

        # same length, below n + 1: fix a prefix, put a smaller unused digit at i
        seen = set()
        for i, d in enumerate(digits):
            for x in range(1 if i == 0 else 0, d):
                if x not in seen:
                    unique += perm(9 - i, length - i - 1)
            if d in seen:
                break
            seen.add(d)

        return n - unique
