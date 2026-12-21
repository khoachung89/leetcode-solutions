from typing import List


class Solution:
    def countCoveredBuildings(self, n: int, buildings: List[List[int]]) -> int:
        inf = n + 1
        row_min = [inf] * (n + 1)  # per x: smallest and largest y
        row_max = [0] * (n + 1)
        col_min = [inf] * (n + 1)  # per y: smallest and largest x
        col_max = [0] * (n + 1)
        for x, y in buildings:
            row_min[x] = min(row_min[x], y)
            row_max[x] = max(row_max[x], y)
            col_min[y] = min(col_min[y], x)
            col_max[y] = max(col_max[y], x)
        return sum(
            1
            for x, y in buildings
            if row_min[x] < y < row_max[x] and col_min[y] < x < col_max[y]
        )
