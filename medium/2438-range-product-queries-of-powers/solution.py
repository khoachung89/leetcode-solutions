from typing import List


class Solution:
    def productQueries(self, n: int, queries: List[List[int]]) -> List[int]:
        MOD = 1_000_000_007
        # The powers are n's set bits in increasing order; keep their exponents.
        exps = [b for b in range(31) if n >> b & 1]
        prefix = [0]
        for e in exps:
            prefix.append(prefix[-1] + e)
        # A product of powers of two is 2 raised to the sum of their exponents.
        return [pow(2, prefix[r + 1] - prefix[l], MOD) for l, r in queries]
