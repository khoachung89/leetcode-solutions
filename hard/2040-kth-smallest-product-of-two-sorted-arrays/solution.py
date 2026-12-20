from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def kthSmallestProduct(self, nums1: List[int], nums2: List[int], k: int) -> int:
        m = len(nums2)

        def count_at_most(x: int) -> int:
            # number of pairs (a, b) with a * b <= x
            total = 0
            for a in nums1:
                if a > 0:
                    total += bisect_right(nums2, x // a)  # b <= floor(x / a)
                elif a < 0:
                    total += m - bisect_left(nums2, -(-x // a))  # b >= ceil(x / a)
                elif x >= 0:
                    total += m  # a == 0: every product is 0
            return total

        lo, hi = -10**10, 10**10
        while lo < hi:
            mid = (lo + hi) // 2
            if count_at_most(mid) >= k:
                hi = mid
            else:
                lo = mid + 1
        return lo
