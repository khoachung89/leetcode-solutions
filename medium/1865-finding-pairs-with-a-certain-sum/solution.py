from collections import Counter
from typing import List


class FindSumPairs:
    def __init__(self, nums1: List[int], nums2: List[int]):
        self.nums1 = nums1  # short array: scanned on every count
        self.nums2 = nums2  # long array: kept as value counts, updated on add
        self.freq = Counter(nums2)

    def add(self, index: int, val: int) -> None:
        old = self.nums2[index]
        self.freq[old] -= 1
        self.nums2[index] = old + val
        self.freq[old + val] += 1

    def count(self, tot: int) -> int:
        return sum(self.freq.get(tot - x, 0) for x in self.nums1)
