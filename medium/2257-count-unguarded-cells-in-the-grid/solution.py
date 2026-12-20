from typing import List


class Solution:
    def countUnguarded(self, m: int, n: int, guards: List[List[int]], walls: List[List[int]]) -> int:
        # 0 = free and unseen, 1 = guard, 2 = wall, 3 = seen by a guard
        grid = [[0] * n for _ in range(m)]
        for r, c in guards:
            grid[r][c] = 1
        for r, c in walls:
            grid[r][c] = 2

        def sweep(cells):
            seeing = False
            for r, c in cells:
                v = grid[r][c]
                if v == 1:
                    seeing = True
                elif v == 2:
                    seeing = False
                elif seeing:
                    grid[r][c] = 3

        for r in range(m):
            sweep((r, c) for c in range(n))
            sweep((r, c) for c in range(n - 1, -1, -1))
        for c in range(n):
            sweep((r, c) for r in range(m))
            sweep((r, c) for r in range(m - 1, -1, -1))
        return sum(row.count(0) for row in grid)
