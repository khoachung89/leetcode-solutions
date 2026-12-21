from typing import List


class Solution:
    def countSubmatrices(self, grid: List[List[int]], k: int) -> int:
        cols = len(grid[0])
        colsum = [0] * cols  # column sums of the rows seen so far
        count = 0
        for row in grid:
            prefix = 0
            for j in range(cols):
                colsum[j] += row[j]
                prefix += colsum[j]  # sum of the rectangle (0,0)..(i,j)
                # sums only grow to the right and downward, so later rows stop here too
                if prefix > k:
                    break
                count += 1
        return count
