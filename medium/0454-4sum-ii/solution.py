from typing import List


class Solution:
    def fourSumCount(self, nums1: List[int], nums2: List[int], nums3: List[int], nums4: List[int]) -> int:
        # Count every sum a + b from the first two arrays.
        pair_sums = {}
        for a in nums1:
            for b in nums2:
                pair_sums[a + b] = pair_sums.get(a + b, 0) + 1
        # Each c + d needs the partner sum -(c + d) from the first half.
        total = 0
        for c in nums3:
            for d in nums4:
                total += pair_sums.get(-(c + d), 0)
        return total
