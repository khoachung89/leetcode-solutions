from typing import List


class Solution:
    def largestIsland(self, grid: List[List[int]]) -> int:
        n = len(grid)
        label = [[0] * n for _ in range(n)]  # island id per land cell (ids start at 1)
        sizes = [0]  # sizes[id] = number of cells of that island
        dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))

        # 1) Label every island with an iterative flood fill and record its size.
        for r in range(n):
            for c in range(n):
                if grid[r][c] == 1 and label[r][c] == 0:
                    island = len(sizes)
                    label[r][c] = island
                    stack = [(r, c)]
                    size = 0
                    while stack:
                        x, y = stack.pop()
                        size += 1
                        for dx, dy in dirs:
                            nx, ny = x + dx, y + dy
                            if 0 <= nx < n and 0 <= ny < n and grid[nx][ny] == 1 and label[nx][ny] == 0:
                                label[nx][ny] = island
                                stack.append((nx, ny))
                    sizes.append(size)

        # 2) Try flipping each water cell: 1 + sizes of the distinct islands around it.
        best = max(sizes)  # no flip helps if there is no water (all land)
        for r in range(n):
            for c in range(n):
                if grid[r][c] == 0:
                    seen = set()
                    for dx, dy in dirs:
                        nx, ny = r + dx, c + dy
                        if 0 <= nx < n and 0 <= ny < n and label[nx][ny]:
                            seen.add(label[nx][ny])
                    best = max(best, 1 + sum(sizes[i] for i in seen))
        return best
