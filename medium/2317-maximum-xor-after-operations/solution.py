from typing import List


class Solution:
    def maximumXOR(self, nums: List[int]) -> int:
        # an operation can only clear bits, so any bit set in some number can be kept
        # in exactly one number; the best XOR is the OR of everything
        result = 0
        for x in nums:
            result |= x
        return result
