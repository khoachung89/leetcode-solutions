from typing import List


class Solution:
    def minSwaps(self, grid: List[List[int]]) -> int:
        n = len(grid)
        # zeros[r] = number of trailing zeros of row r
        zeros = []
        for row in grid:
            z = 0
            for v in reversed(row):
                if v != 0:
                    break
                z += 1
            zeros.append(z)
        swaps = 0
        for i in range(n):
            need = n - 1 - i
            j = i
            while j < n and zeros[j] < need:
                j += 1
            if j == n:
                return -1
            # Bubble row j up to position i with adjacent swaps.
            while j > i:
                zeros[j], zeros[j - 1] = zeros[j - 1], zeros[j]
                j -= 1
                swaps += 1
        return swaps
