from typing import List


class Solution:
    def maxXorSubsequences(self, nums: List[int]) -> int:
        # X ^ Y over two subsequences ranges over the XOR of every subset: build a linear basis
        basis = [0] * 31  # basis[b] has highest bit b, or is 0
        for x in nums:
            for b in range(30, -1, -1):
                if not (x >> b) & 1:
                    continue
                if basis[b] == 0:
                    basis[b] = x
                    break
                x ^= basis[b]
        best = 0
        for b in range(30, -1, -1):
            if (best ^ basis[b]) > best:
                best ^= basis[b]
        return best
