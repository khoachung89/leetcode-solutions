from typing import List


class Solution:
    def maxEqualRowsAfterFlips(self, matrix: List[List[int]]) -> int:
        # Two rows can be made uniform by the same column flips exactly when
        # they are equal or complements. Normalise each row so that it starts
        # with 0 (flip it if it starts with 1), then count identical patterns.
        counts = {}
        best = 0
        for row in matrix:
            first = row[0]
            key = "".join("0" if v == first else "1" for v in row)
            counts[key] = counts.get(key, 0) + 1
            best = max(best, counts[key])
        return best
