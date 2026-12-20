from typing import List


class Solution:
    def uniquePathsWithObstacles(self, obstacleGrid: List[List[int]]) -> int:
        cols = len(obstacleGrid[0])
        # ways[j] = number of paths reaching column j of the current row.
        ways = [0] * cols
        ways[0] = 1
        for row in obstacleGrid:
            for j in range(cols):
                if row[j] == 1:
                    ways[j] = 0  # nothing can pass through a blocked cell
                elif j > 0:
                    ways[j] += ways[j - 1]  # from above (old value) + from the left
        return ways[-1]
