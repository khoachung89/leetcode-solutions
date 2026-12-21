from typing import List


class Solution:
    def countArrays(self, original: List[int], bounds: List[List[int]]) -> int:
        # copy[i] = copy[0] + (original[i] - original[0]); intersect the ranges for copy[0].
        lo, hi = bounds[0]
        for i in range(1, len(original)):
            shift = original[i] - original[0]
            lo = max(lo, bounds[i][0] - shift)
            hi = min(hi, bounds[i][1] - shift)
        return max(0, hi - lo + 1)
