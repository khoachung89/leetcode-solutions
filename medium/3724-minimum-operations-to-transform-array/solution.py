from typing import List


class Solution:
    def minOperations(self, nums1: List[int], nums2: List[int]) -> int:
        target = nums2[-1]
        total = 1  # the single append
        extra = float("inf")
        for a, b in zip(nums1, nums2):
            total += abs(a - b)
            lo, hi = min(a, b), max(a, b)
            if lo <= target <= hi:
                extra = 0
            else:
                extra = min(extra, abs(a - target), abs(b - target))
        return total + extra
