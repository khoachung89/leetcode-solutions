from typing import List


class Solution:
    def numberOfArrays(self, differences: List[int], lower: int, upper: int) -> int:
        # Fix the first value at 0 and track the lowest and highest prefix sums.
        cur = lo = hi = 0
        for d in differences:
            cur += d
            lo = min(lo, cur)
            hi = max(hi, cur)
            if hi - lo > upper - lower:
                return 0
        return (upper - lower) - (hi - lo) + 1
