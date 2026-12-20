from typing import List


class Solution:
    def minSumSquareDiff(self, nums1: List[int], nums2: List[int], k1: int, k2: int) -> int:
        diffs = [abs(a - b) for a, b in zip(nums1, nums2)]
        k = k1 + k2  # a step on either array shrinks one gap by 1, so the budgets merge
        if sum(diffs) <= k:
            return 0

        def cost(x: int) -> int:  # steps needed to cap every gap at x
            return sum(d - x for d in diffs if d > x)

        lo, hi = 0, max(diffs)  # smallest cap x with cost(x) <= k
        while lo < hi:
            mid = (lo + hi) // 2
            if cost(mid) <= k:
                hi = mid
            else:
                lo = mid + 1
        x = lo
        rem = k - cost(x)  # leftover steps: lower `rem` gaps from x to x - 1
        total = sum(min(d, x) ** 2 for d in diffs)
        return total - rem * (2 * x - 1)
