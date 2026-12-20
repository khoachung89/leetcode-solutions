from typing import List


class Solution:
    def hitBricks(self, grid: List[List[int]], hits: List[List[int]]) -> List[int]:
        rows, cols = len(grid), len(grid[0])
        roof = rows * cols  # virtual node every top-row brick hangs from
        parent = list(range(roof + 1))
        size = [1] * (roof + 1)

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        def union(a: int, b: int) -> None:
            ra, rb = find(a), find(b)
            if ra == rb:
                return
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]

        g = [row[:] for row in grid]
        for r, c in hits:
            g[r][c] = 0  # remove every hit brick first

        def connect(r: int, c: int) -> None:
            idx = r * cols + c
            if r == 0:
                union(idx, roof)
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == 1:
                    union(idx, nr * cols + nc)

        for r in range(rows):
            for c in range(cols):
                if g[r][c] == 1:
                    connect(r, c)

        result = [0] * len(hits)
        # Put the bricks back in reverse order; the roof component's growth is what fell.
        for i in range(len(hits) - 1, -1, -1):
            r, c = hits[i]
            if grid[r][c] == 0:
                continue  # the hit struck empty space
            before = size[find(roof)]
            g[r][c] = 1
            connect(r, c)
            after = size[find(roof)]
            result[i] = max(0, after - before - 1)  # minus the restored brick itself
        return result
