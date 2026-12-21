from typing import List


class Solution:
    def createGrid(self, m: int, n: int) -> List[str]:
        # Open the first row and the last column; block everything else.
        # The only route is then: all the way right, then all the way down.
        grid = []
        for i in range(m):
            if i == 0:
                grid.append("." * n)
            else:
                grid.append("#" * (n - 1) + ".")
        return grid
