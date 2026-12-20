from typing import List


class Solution:
    def maxAbsValExpr(self, arr1: List[int], arr2: List[int]) -> int:
        best = 0
        for p, q in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
            hi = lo = p * arr1[0] + q * arr2[0]
            for i in range(1, len(arr1)):
                v = p * arr1[i] + q * arr2[i] + i
                hi = max(hi, v)
                lo = min(lo, v)
            best = max(best, hi - lo)
        return best
