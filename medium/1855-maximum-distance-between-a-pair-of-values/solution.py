from typing import List


class Solution:
    def maxDistance(self, nums1: List[int], nums2: List[int]) -> int:
        i = j = best = 0
        while i < len(nums1) and j < len(nums2):
            if nums1[i] > nums2[j]:
                i += 1  # nums2 only gets smaller to the right: give up on this i
            else:
                best = max(best, j - i)
                j += 1  # valid pair: try to stretch it further
        return best
