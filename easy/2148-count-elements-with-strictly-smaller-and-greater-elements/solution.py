from typing import List


class Solution:
    def countElements(self, nums: List[int]) -> int:
        lo, hi = min(nums), max(nums)
        # An element has something smaller and something larger exactly when
        # it is neither the minimum nor the maximum.
        return sum(1 for x in nums if lo < x < hi)
