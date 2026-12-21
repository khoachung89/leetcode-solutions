from typing import List


class Solution:
    def minOperations(self, nums1: List[int], nums2: List[int]) -> int:
        n = len(nums1)

        def count(a: int, b: int) -> int:
            # a, b: the final last elements of nums1 and nums2.
            ops = 0
            for i in range(n - 1):
                x, y = nums1[i], nums2[i]
                if x <= a and y <= b:
                    continue  # fine as it is
                if y <= a and x <= b:
                    ops += 1  # fine only after a swap
                else:
                    return -1
            return ops

        keep = count(nums1[-1], nums2[-1])
        swap = count(nums2[-1], nums1[-1])
        if keep == -1:
            return -1  # swapping the last pair cannot help either (same pair, mirrored)
        return min(keep, swap + 1)
