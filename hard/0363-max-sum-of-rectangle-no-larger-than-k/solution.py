from bisect import bisect_left, insort
from typing import List


class Solution:
    def maxSumSubmatrix(self, matrix: List[List[int]], k: int) -> int:
        rows, cols = len(matrix), len(matrix[0])
        # Fix a band over the shorter dimension, collapse it, scan the longer one.
        if rows > cols:
            matrix = [list(col) for col in zip(*matrix)]
            rows, cols = cols, rows
        best = None
        for top in range(rows):
            sums = [0] * cols  # column sums of rows top..bottom
            for bottom in range(top, rows):
                for c in range(cols):
                    sums[c] += matrix[bottom][c]
                # Largest subarray sum of `sums` that is <= k.
                seen = [0]  # sorted prefix sums met so far
                prefix = 0
                for x in sums:
                    prefix += x
                    i = bisect_left(seen, prefix - k)  # smallest earlier prefix >= prefix - k
                    if i < len(seen):
                        cand = prefix - seen[i]
                        if best is None or cand > best:
                            best = cand
                            if best == k:
                                return k
                    insort(seen, prefix)
        return best
