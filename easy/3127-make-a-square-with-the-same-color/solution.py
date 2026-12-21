from typing import List


class Solution:
    def canMakeSquare(self, grid: List[List[str]]) -> bool:
        for i in range(2):
            for j in range(2):
                black = sum(grid[r][c] == "B" for r in (i, i + 1) for c in (j, j + 1))
                if black != 2:  # 0, 1, 3 or 4 black cells: at most one change makes it uniform
                    return True
        return False
