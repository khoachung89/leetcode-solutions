from typing import List


class Solution:
    def findMissingAndRepeatedValues(self, grid: List[List[int]]) -> List[int]:
        n2 = len(grid) * len(grid)
        seen = [0] * (n2 + 1)  # how many times each value 1..n^2 appears
        for row in grid:
            for v in row:
                seen[v] += 1
        repeated = missing = 0
        for v in range(1, n2 + 1):
            if seen[v] == 2:
                repeated = v
            elif seen[v] == 0:
                missing = v
        return [repeated, missing]
