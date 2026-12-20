from typing import List


class Solution:
    def advantageCount(self, nums1: List[int], nums2: List[int]) -> List[int]:
        a = sorted(nums1)
        order = sorted(range(len(nums2)), key=lambda i: nums2[i], reverse=True)
        lo, hi = 0, len(a) - 1
        res = [0] * len(nums2)
        for i in order:  # strongest opponent first
            if a[hi] > nums2[i]:
                res[i] = a[hi]  # our strongest wins this one
                hi -= 1
            else:
                res[i] = a[lo]  # nothing wins: sacrifice our weakest
                lo += 1
        return res
