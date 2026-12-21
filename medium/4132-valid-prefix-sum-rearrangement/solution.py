from typing import List


class Solution:
    def rearrangeArray(self, nums: List[int], k: int) -> List[int]:
        a = sorted(nums)
        n = len(a)
        prefix = 0
        for i, v in enumerate(a):
            prefix += v
            if prefix != k:
                continue
            # The sorted order hits k exactly at index i.
            if i == n - 1:
                return []  # the whole sum is k: every order ends there
            if a[-1] != a[i]:
                # Put a larger value at i: this prefix jumps past k and stays above it.
                a[i], a[-1] = a[-1], a[i]
                return a
            if a[0] == a[i]:
                return []  # all values equal and k is a multiple reached on the way
            # a[i..] are all equal to v > a[0]: moving the smallest value to the end
            # makes the prefixes skip over k (k - a[0], then k - a[0] + v, ...).
            return a[1:] + a[:1]
        return a
