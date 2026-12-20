from typing import List


class Solution:
    def containsCycle(self, grid: List[List[str]]) -> bool:
        rows, cols = len(grid), len(grid[0])
        parent = list(range(rows * cols))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        for r in range(rows):
            for c in range(cols):
                cell = r * cols + c
                # Only look right and down, so every edge is seen once.
                for nr, nc in ((r, c + 1), (r + 1, c)):
                    if nr < rows and nc < cols and grid[nr][nc] == grid[r][c]:
                        a, b = find(cell), find(nr * cols + nc)
                        if a == b:
                            return True  # this edge closes a loop
                        parent[a] = b
        return False
