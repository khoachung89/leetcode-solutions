from typing import List


class Solution:
    def minimumAddedInteger(self, nums1: List[int], nums2: List[int]) -> int:
        a, b = sorted(nums1), sorted(nums2)
        # the smallest kept value of a is a[0], a[1] or a[2]; a larger one gives a smaller x
        for start in (2, 1, 0):
            x = b[0] - a[start]
            j = 0  # matched prefix of b
            for v in a:
                if j < len(b) and v + x == b[j]:
                    j += 1
            if j == len(b):  # b + (-x) is a subsequence of a: at most two items skipped
                return x
        return b[0] - a[0]
