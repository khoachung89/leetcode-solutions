from typing import List


class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        """Merge nums2 into nums1 in place; nums1 has room for both."""
        i, j = m - 1, n - 1
        # Fill nums1 from the back, always taking the larger of the two tails.
        for write in range(m + n - 1, -1, -1):
            if j < 0:
                break  # what is left of nums1 is already in place
            if i >= 0 and nums1[i] > nums2[j]:
                nums1[write] = nums1[i]
                i -= 1
            else:
                nums1[write] = nums2[j]
                j -= 1
