from typing import List


class Solution:
    def findColumnWidth(self, grid: List[List[int]]) -> List[int]:
        # Width of a number = characters in its decimal form, the minus sign included.
        return [max(len(str(row[j])) for row in grid) for j in range(len(grid[0]))]
