from typing import List


class Solution:
    def swimInWater(self, grid: List[List[int]]) -> int:
        # The elevations are a permutation of 0..n*n-1. Flood the cells in order of
        # elevation and join each with its already-flooded neighbours (union-find).
        # The first time the corners share a component is the answer.
        n = len(grid)
        cells = n * n
        pos = [0] * cells  # elevation -> flattened cell index
        for r in range(n):
            for c in range(n):
                pos[grid[r][c]] = r * n + c
        parent = list(range(cells))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        for t in range(cells):
            idx = pos[t]
            r, c = divmod(idx, n)
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] <= t:
                    parent[find(nr * n + nc)] = find(idx)
            if find(0) == find(cells - 1):
                return t
        return cells - 1
