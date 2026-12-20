from typing import List


class Solution:
    def numMagicSquaresInside(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])

        def is_magic(r: int, c: int) -> bool:
            # In a 3x3 magic square of 1..9 the centre is always 5.
            if grid[r + 1][c + 1] != 5:
                return False
            seen = [False] * 10
            for i in range(r, r + 3):
                for j in range(c, c + 3):
                    v = grid[i][j]
                    if v < 1 or v > 9 or seen[v]:
                        return False
                    seen[v] = True
            for k in range(3):
                if grid[r + k][c] + grid[r + k][c + 1] + grid[r + k][c + 2] != 15:
                    return False
                if grid[r][c + k] + grid[r + 1][c + k] + grid[r + 2][c + k] != 15:
                    return False
            # The centre is 5, so both diagonals sum to 15 exactly when opposite corners sum to 10.
            return grid[r][c] + grid[r + 2][c + 2] == 10 and grid[r][c + 2] + grid[r + 2][c] == 10

        count = 0
        for r in range(rows - 2):
            for c in range(cols - 2):
                if is_magic(r, c):
                    count += 1
        return count
