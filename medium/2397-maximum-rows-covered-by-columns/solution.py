from typing import List


class Solution:
    def maximumRows(self, matrix: List[List[int]], numSelect: int) -> int:
        n = len(matrix[0])
        # each row as a bitmask of the columns holding a 1
        rows = [sum(1 << j for j, v in enumerate(row) if v) for row in matrix]
        best = 0
        for mask in range(1 << n):
            if bin(mask).count("1") != numSelect:
                continue
            # a row is covered when all its 1-columns are inside the chosen mask
            covered = sum(1 for r in rows if r & ~mask == 0)
            best = max(best, covered)
        return best
