from typing import List


class Solution:
    def maxMatrixSum(self, matrix: List[List[int]]) -> int:
        # signs can be moved anywhere in pairs, so only the parity of negatives matters
        total = 0
        negatives = 0
        smallest = float("inf")
        for row in matrix:
            for x in row:
                if x < 0:
                    negatives += 1
                a = abs(x)
                total += a
                smallest = min(smallest, a)
        if negatives % 2 == 1:
            total -= 2 * smallest  # one value must stay negative: pick the smallest magnitude
        return total
