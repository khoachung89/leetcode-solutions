from typing import List


class Solution:
    def smallestDivisor(self, nums: List[int], threshold: int) -> int:
        def total(d: int) -> int:
            # sum of ceil(x / d), written with integer arithmetic
            return sum((x + d - 1) // d for x in nums)

        lo, hi = 1, max(nums)  # d = max(nums) gives len(nums) <= threshold
        while lo < hi:
            mid = (lo + hi) // 2
            if total(mid) <= threshold:
                hi = mid  # mid works; a smaller one might too
            else:
                lo = mid + 1  # mid is too small
        return lo
