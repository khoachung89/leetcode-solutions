class Solution:
    def coloredCells(self, n: int) -> int:
        # Minute k adds a diamond ring of 4 * (k - 1) cells: 1 + 4 * (1 + 2 + ... + (n - 1)).
        return 1 + 2 * n * (n - 1)
