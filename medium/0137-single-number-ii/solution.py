from typing import List


class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        # For every bit, count how often it is set, modulo 3, with two bit masks:
        # a bit in `ones` means count % 3 == 1, a bit in `twos` means count % 3 == 2.
        ones = twos = 0
        for x in nums:
            ones = (ones ^ x) & ~twos
            twos = (twos ^ x) & ~ones
        return ones
