from typing import List


class Solution:
    def findBall(self, grid: List[List[int]]) -> List[int]:
        cols = len(grid[0])
        result = []
        for start in range(cols):
            c = start
            for row in grid:
                d = row[c]  # 1 sends the ball right, -1 sends it left
                nc = c + d
                # Stuck against a wall, or in a V formed with the neighbour board.
                if nc < 0 or nc >= cols or row[nc] != d:
                    c = -1
                    break
                c = nc
            result.append(c)
        return result
