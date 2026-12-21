from bisect import bisect_left
from typing import List


def _palindromes_by_parity():
    # All positive palindromes with 1..10 digits, generated in increasing order from their
    # first half. Ten digits are enough: 1000000001 (odd) and 2000000002 (even) lie above 10^9.
    even, odd = [], []
    for length in range(1, 11):
        half = (length + 1) // 2
        for first in range(10 ** (half - 1), 10 ** half):
            s = str(first)
            p = int(s + s[::-1][length % 2:])
            (odd if p & 1 else even).append(p)
    return even, odd


_EVEN, _ODD = _palindromes_by_parity()


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        total = 0
        for x in nums:
            # +-2 keeps the parity, so only palindromes of x's parity are reachable.
            pals = _ODD if x & 1 else _EVEN
            i = bisect_left(pals, x)
            best = pals[i] - x  # nearest one at or above x
            if i > 0:
                best = min(best, x - pals[i - 1])  # nearest one below x
            total += best // 2
        return total
