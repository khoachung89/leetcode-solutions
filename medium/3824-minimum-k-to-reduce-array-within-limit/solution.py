from typing import List


class Solution:
    def minimumK(self, nums: List[int]) -> int:
        def ok(k: int) -> bool:
            ops = sum((x + k - 1) // k for x in nums)  # ceil(x / k) each
            return ops <= k * k

        # ops(k) shrinks and k*k grows as k grows, so ok() is monotone.
        # k = 10^5 always works: every element needs one step and n <= 10^5 <= k*k.
        lo, hi = 1, 100000
        while lo < hi:
            mid = (lo + hi) // 2
            if ok(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
