from bisect import bisect_left
from typing import List


class Solution:
    def minAbsoluteSumDiff(self, nums1: List[int], nums2: List[int]) -> int:
        MOD = 10**9 + 7
        sorted1 = sorted(nums1)
        n = len(sorted1)
        total = 0
        best_gain = 0
        for a, b in zip(nums1, nums2):
            d = abs(a - b)
            total += d
            # Closest value to b among nums1: the neighbours of b's insertion point.
            i = bisect_left(sorted1, b)
            if i < n:
                best_gain = max(best_gain, d - (sorted1[i] - b))
            if i > 0:
                best_gain = max(best_gain, d - (b - sorted1[i - 1]))
        return (total - best_gain) % MOD
