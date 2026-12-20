from typing import List


class Solution:
    def rotateTheBox(self, boxGrid: List[List[str]]) -> List[List[str]]:
        m, n = len(boxGrid), len(boxGrid[0])
        result = [["."] * m for _ in range(n)]
        for i in range(m):
            col = m - 1 - i  # row i of the box becomes this column
            land = n - 1     # lowest free cell a falling stone can reach
            for j in range(n - 1, -1, -1):
                cell = boxGrid[i][j]
                if cell == "*":
                    result[j][col] = "*"
                    land = j - 1  # stones to the left stop on this obstacle
                elif cell == "#":
                    result[land][col] = "#"
                    land -= 1
        return result
