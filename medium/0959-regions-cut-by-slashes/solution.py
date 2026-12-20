from typing import List


class Solution:
    def regionsBySlashes(self, grid: List[str]) -> int:
        # Split each cell into 4 triangles: 0 top, 1 right, 2 bottom, 3 left.
        n = len(grid)
        parent = list(range(4 * n * n))
        regions = 4 * n * n

        def find(a: int) -> int:
            while parent[a] != a:
                parent[a] = parent[parent[a]]
                a = parent[a]
            return a

        def union(a: int, b: int) -> None:
            nonlocal regions
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb
                regions -= 1

        for r in range(n):
            for c in range(n):
                base = 4 * (r * n + c)
                ch = grid[r][c]
                if ch == " ":
                    union(base, base + 1)
                    union(base + 1, base + 2)
                    union(base + 2, base + 3)
                elif ch == "/":
                    union(base, base + 3)  # top joins left
                    union(base + 1, base + 2)  # right joins bottom
                else:
                    union(base, base + 1)  # top joins right
                    union(base + 2, base + 3)  # bottom joins left
                if c + 1 < n:  # my right triangle touches the next cell's left one
                    union(base + 1, base + 4 + 3)
                if r + 1 < n:  # my bottom triangle touches the lower cell's top one
                    union(base + 2, base + 4 * n)
        return regions
