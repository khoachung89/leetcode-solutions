from typing import List


class Solution:
    def findMaximumXOR(self, nums: List[int]) -> int:
        best = 0
        mask = 0
        for bit in range(30, -1, -1):
            mask |= 1 << bit
            prefixes = {x & mask for x in nums}
            candidate = best | (1 << bit)  # try to also set this bit
            # a ^ b == candidate  <=>  b == a ^ candidate
            if any((p ^ candidate) in prefixes for p in prefixes):
                best = candidate
        return best
