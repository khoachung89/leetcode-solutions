from typing import List


class Solution:
    def sumIndicesWithKSetBits(self, nums: List[int], k: int) -> int:
        total = 0
        for i, x in enumerate(nums):
            if bin(i).count("1") == k:  # popcount of the index, not the value
                total += x
        return total
