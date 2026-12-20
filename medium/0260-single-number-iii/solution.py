from typing import List


class Solution:
    def singleNumber(self, nums: List[int]) -> List[int]:
        xor_all = 0
        for x in nums:
            xor_all ^= x  # pairs cancel, leaving a ^ b
        low_bit = xor_all & -xor_all  # a bit where a and b differ
        a = 0
        for x in nums:
            if x & low_bit:
                a ^= x  # only the group with that bit set
        return [a, xor_all ^ a]
