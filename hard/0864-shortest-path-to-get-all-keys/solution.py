from collections import deque
from typing import List


class Solution:
    def shortestPathAllKeys(self, grid: List[str]) -> int:
        m, n = len(grid), len(grid[0])
        all_keys = 0
        start = (0, 0)
        for r in range(m):
            for c in range(n):
                ch = grid[r][c]
                if ch == "@":
                    start = (r, c)
                elif "a" <= ch <= "f":
                    all_keys |= 1 << (ord(ch) - ord("a"))
        # A state is (row, col, keys held); the same cell with other keys is a different state.
        seen = [[[False] * (all_keys + 1) for _ in range(n)] for _ in range(m)]
        seen[start[0]][start[1]][0] = True
        queue = deque([(start[0], start[1], 0)])
        steps = 0
        while queue:
            for _ in range(len(queue)):
                r, c, keys = queue.popleft()
                if keys == all_keys:
                    return steps
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if not (0 <= nr < m and 0 <= nc < n):
                        continue
                    ch = grid[nr][nc]
                    if ch == "#":
                        continue
                    if "A" <= ch <= "F" and not keys >> (ord(ch) - ord("A")) & 1:
                        continue  # locked and we lack its key
                    nkeys = keys | (1 << (ord(ch) - ord("a"))) if "a" <= ch <= "f" else keys
                    if not seen[nr][nc][nkeys]:
                        seen[nr][nc][nkeys] = True
                        queue.append((nr, nc, nkeys))
            steps += 1
        return -1
