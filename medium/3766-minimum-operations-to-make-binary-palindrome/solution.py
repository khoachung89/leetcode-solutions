from bisect import bisect_left
from typing import List


def _palindromes() -> List[int]:
    """Every binary palindrome below 2^32, in increasing order (0 included)."""
    out = [0]
    for length in range(1, 33):
        half = (length + 1) // 2
        for h in range(1 << (half - 1), 1 << half):  # the leading half starts with a 1
            s = bin(h)[2:]
            tail = s[::-1] if length % 2 == 0 else s[:-1][::-1]
            out.append(int(s + tail, 2))
    return out


_PALS = _palindromes()


class Solution:
    def minOperations(self, nums: List[int]) -> List[int]:
        res = []
        for x in nums:
            i = bisect_left(_PALS, x)  # first palindrome >= x
            best = _PALS[i] - x
            if i > 0:
                best = min(best, x - _PALS[i - 1])
            res.append(best)
        return res
