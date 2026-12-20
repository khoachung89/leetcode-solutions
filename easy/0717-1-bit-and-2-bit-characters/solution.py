from typing import List


class Solution:
    def isOneBitCharacter(self, bits: List[int]) -> bool:
        i, last = 0, len(bits) - 1
        while i < last:
            i += bits[i] + 1  # a 1 starts a 2-bit character, a 0 is a whole 1-bit one
        return i == last  # we landed on the final 0 instead of jumping over it
