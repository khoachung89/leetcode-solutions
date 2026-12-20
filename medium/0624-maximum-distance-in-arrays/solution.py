from typing import List


class Solution:
    def maxDistance(self, arrays: List[List[int]]) -> int:
        lo, hi = arrays[0][0], arrays[0][-1]  # min and max over the arrays seen so far
        best = 0
        for arr in arrays[1:]:
            # Pair this array only with earlier arrays, so the two ends never come from the same one.
            best = max(best, arr[-1] - lo, hi - arr[0])
            lo = min(lo, arr[0])
            hi = max(hi, arr[-1])
        return best
