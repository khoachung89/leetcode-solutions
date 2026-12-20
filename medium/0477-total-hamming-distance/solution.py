from typing import List


class Solution:
    def totalHammingDistance(self, nums: List[int]) -> int:
        n = len(nums)
        total = 0
        for bit in range(32):
            ones = sum((x >> bit) & 1 for x in nums)
            total += ones * (n - ones)  # each (one, zero) pair differs in this bit
        return total
