from typing import List


class Solution:
    def maximumCandies(self, candies: List[int], k: int) -> int:
        def enough(size: int) -> bool:
            # How many children can get a pile of `size` candies?
            return sum(c // size for c in candies) >= k

        lo, hi = 0, max(candies)  # answer lies in [lo, hi]; lo = 0 is always feasible
        while lo < hi:
            mid = (lo + hi + 1) // 2  # round up so the loop always shrinks
            if enough(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
