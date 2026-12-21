from typing import List


class Solution:
    def minSum(self, nums1: List[int], nums2: List[int]) -> int:
        # Smallest reachable sum of each array: every zero becomes 1.
        zeros1 = nums1.count(0)
        zeros2 = nums2.count(0)
        low1 = sum(nums1) + zeros1
        low2 = sum(nums2) + zeros2
        # An array without zeros has a fixed sum and cannot grow.
        if (zeros1 == 0 and low1 < low2) or (zeros2 == 0 and low2 < low1):
            return -1
        return max(low1, low2)
