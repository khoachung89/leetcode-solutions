from typing import List


class Solution:
    def latestDayToCross(self, row: int, col: int, cells: List[List[int]]) -> int:
        # replay the days backwards, turning water back into land, and union land cells;
        # two virtual nodes stand for the top row and the bottom row
        n = row * col
        top, bottom = n, n + 1
        parent = list(range(n + 2))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        def union(a: int, b: int) -> None:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb

        land = [False] * n
        for day in range(len(cells) - 1, -1, -1):
            # before this cell floods (on day `day + 1`), the grid looks like this at day `day`
            r, c = cells[day][0] - 1, cells[day][1] - 1
            idx = r * col + c
            land[idx] = True
            if r == 0:
                union(idx, top)
            if r == row - 1:
                union(idx, bottom)
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < row and 0 <= nc < col and land[nr * col + nc]:
                    union(idx, nr * col + nc)
            if find(top) == find(bottom):
                return day
        return 0
