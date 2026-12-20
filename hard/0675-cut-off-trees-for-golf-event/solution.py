from collections import deque
from typing import List


class Solution:
    def cutOffTree(self, forest: List[List[int]]) -> int:
        rows, cols = len(forest), len(forest[0])
        # The cutting order is fixed: trees from shortest to tallest.
        trees = sorted((forest[r][c], r, c) for r in range(rows) for c in range(cols) if forest[r][c] > 1)

        def steps(sr: int, sc: int, tr: int, tc: int) -> int:
            """Fewest moves from (sr, sc) to (tr, tc) avoiding 0 cells, or -1."""
            if (sr, sc) == (tr, tc):
                return 0
            seen = [[False] * cols for _ in range(rows)]
            seen[sr][sc] = True
            queue = deque([(sr, sc, 0)])
            while queue:
                r, c, d = queue.popleft()
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= nr < rows and 0 <= nc < cols and not seen[nr][nc] and forest[nr][nc] != 0:
                        if (nr, nc) == (tr, tc):
                            return d + 1
                        seen[nr][nc] = True
                        queue.append((nr, nc, d + 1))
            return -1

        total = 0
        r, c = 0, 0
        for _, tr, tc in trees:
            d = steps(r, c, tr, tc)
            if d < 0:
                return -1
            total += d
            r, c = tr, tc  # the tree becomes a 1 cell; we can still walk on it
        return total
