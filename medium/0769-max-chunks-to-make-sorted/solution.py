from typing import List


class Solution:
    def maxChunksToSorted(self, arr: List[int]) -> int:
        # arr is a permutation of 0..n-1: a chunk can close after index i exactly
        # when the prefix arr[0..i] holds the values 0..i, i.e. its maximum is i.
        chunks = 0
        best = -1
        for i, x in enumerate(arr):
            best = max(best, x)
            if best == i:
                chunks += 1
        return chunks
