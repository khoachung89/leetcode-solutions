from typing import List


class Solution:
    def cyclicShift(self, n: int, grid: List[List[int]], rowShift: List[int], colShift: List[int]) -> List[List[int]]:
        # Left shift of row i by k: the new cell (i, j) holds the old cell (i, (j + k) % n).
        rows = [[grid[i][(j + rowShift[i]) % n] for j in range(n)] for i in range(n)]
        # Upward shift of column j by k: the new cell (i, j) holds the old cell ((i + k) % n, j).
        return [[rows[(i + colShift[j]) % n][j] for j in range(n)] for i in range(n)]
