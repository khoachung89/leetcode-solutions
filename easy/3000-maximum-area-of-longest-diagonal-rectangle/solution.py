from typing import List


class Solution:
    def areaOfMaxDiagonal(self, dimensions: List[List[int]]) -> int:
        best_diag = best_area = 0
        for l, w in dimensions:
            diag = l * l + w * w  # compare squared diagonals, no square roots
            area = l * w
            if diag > best_diag or (diag == best_diag and area > best_area):
                best_diag, best_area = diag, area
        return best_area
