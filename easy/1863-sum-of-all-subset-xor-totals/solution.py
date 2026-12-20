from typing import List


class Solution:
    def subsetXORSum(self, nums: List[int]) -> int:
        # A bit set in any number is set in exactly half of the 2^n subset XORs.
        bits = 0
        for x in nums:
            bits |= x
        return bits << (len(nums) - 1)
