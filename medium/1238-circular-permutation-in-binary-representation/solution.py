from typing import List


class Solution:
    def circularPermutation(self, n: int, start: int) -> List[int]:
        # The reflected Gray code i ^ (i >> 1) is a cycle in which neighbours differ in one bit.
        # XOR with start keeps that property (it flips the same bits everywhere) and moves 0 to start.
        return [start ^ i ^ (i >> 1) for i in range(1 << n)]
