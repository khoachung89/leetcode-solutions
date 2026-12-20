from typing import List


class Solution:
    def countSubIslands(self, grid1: List[List[int]], grid2: List[List[int]]) -> int:
        m, n = len(grid2), len(grid2[0])
        count = 0
        for r in range(m):
            for c in range(n):
                if grid2[r][c] != 1:
                    continue
                # Flood the whole island of grid2 (iteratively), marking cells 0.
                inside = True
                grid2[r][c] = 0
                stack = [(r, c)]
                while stack:
                    i, j = stack.pop()
                    if grid1[i][j] == 0:
                        inside = False  # keep flooding so the island is consumed
                    for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        x, y = i + di, j + dj
                        if 0 <= x < m and 0 <= y < n and grid2[x][y] == 1:
                            grid2[x][y] = 0
                            stack.append((x, y))
                if inside:
                    count += 1
        return count
