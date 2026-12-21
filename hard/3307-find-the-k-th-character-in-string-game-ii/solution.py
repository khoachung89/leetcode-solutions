from typing import List


class Solution:
    def kthCharacter(self, k: int, operations: List[int]) -> str:
        # Bit i of k - 1 says the character sits in the second half created by operation i.
        x, i, shifts = k - 1, 0, 0
        while x > 0:
            if x & 1 and operations[i] == 1:
                shifts += 1
            x >>= 1
            i += 1
        return chr(ord("a") + shifts % 26)
