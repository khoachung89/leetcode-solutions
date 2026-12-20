from typing import List


class Solution:
    def countServers(self, grid: List[List[int]]) -> int:
        rows = [0] * len(grid)
        cols = [0] * len(grid[0])
        for i, row in enumerate(grid):
            for j, cell in enumerate(row):
                if cell:
                    rows[i] += 1
                    cols[j] += 1
        # A server communicates if it shares its row or its column with another one.
        count = 0
        for i, row in enumerate(grid):
            for j, cell in enumerate(row):
                if cell and (rows[i] > 1 or cols[j] > 1):
                    count += 1
        return count
