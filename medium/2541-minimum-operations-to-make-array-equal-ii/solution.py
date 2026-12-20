from typing import List


class Solution:
    def minOperations(self, nums1: List[int], nums2: List[int], k: int) -> int:
        if k == 0:
            return 0 if nums1 == nums2 else -1
        up = down = 0  # total amount to add / to remove
        for a, b in zip(nums1, nums2):
            d = a - b
            if d % k != 0:
                return -1
            if d > 0:
                down += d
            else:
                up -= d
        # every operation moves k from one index to another
        return down // k if up == down else -1
