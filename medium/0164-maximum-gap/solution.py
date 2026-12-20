from typing import List


class Solution:
    def maximumGap(self, nums: List[int]) -> int:
        n = len(nums)
        if n < 2:
            return 0
        lo, hi = min(nums), max(nums)
        if lo == hi:
            return 0
        # With n values over [lo, hi] the largest gap is at least (hi - lo) / (n - 1),
        # so buckets of that width never hide the answer inside one bucket.
        size = max(1, (hi - lo) // (n - 1))
        count = (hi - lo) // size + 1
        bmin = [None] * count
        bmax = [None] * count
        for x in nums:
            b = (x - lo) // size
            bmin[b] = x if bmin[b] is None else min(bmin[b], x)
            bmax[b] = x if bmax[b] is None else max(bmax[b], x)
        best = 0
        prev = lo  # largest value seen in earlier buckets
        for b in range(count):
            if bmin[b] is None:
                continue
            best = max(best, bmin[b] - prev)
            prev = bmax[b]
        return best
