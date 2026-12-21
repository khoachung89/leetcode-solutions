from itertools import permutations
from typing import List


class Solution:
    def maxGoodNumber(self, nums: List[int]) -> int:
        best = 0
        for order in permutations(nums):
            value = 0
            for x in order:
                # shift left by the bit length of x, then append x's bits
                value = (value << x.bit_length()) | x
            best = max(best, value)
        return best
