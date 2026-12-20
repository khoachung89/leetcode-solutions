from typing import List


class Solution:
    def minimizedMaximum(self, n: int, quantities: List[int]) -> int:
        def stores_needed(cap: int) -> int:
            return sum((q + cap - 1) // cap for q in quantities)

        lo, hi = 1, max(quantities)
        while lo < hi:
            mid = (lo + hi) // 2
            if stores_needed(mid) <= n:
                hi = mid  # mid works, try smaller
            else:
                lo = mid + 1
        return lo
