from collections import Counter
from typing import List


class Solution:
    def numTriplets(self, nums1: List[int], nums2: List[int]) -> int:
        def count(squares: List[int], factors: List[int]) -> int:
            freq = Counter(factors)
            total = 0
            for x in squares:
                target = x * x
                for a, ca in freq.items():
                    if target % a:
                        continue
                    b = target // a
                    if b == a:
                        total += ca * (ca - 1) // 2  # two different indexes with the same value
                    elif b > a and b in freq:
                        total += ca * freq[b]  # each unordered value pair counted once
            return total

        return count(nums1, nums2) + count(nums2, nums1)
