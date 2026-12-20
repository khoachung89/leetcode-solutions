from collections import deque
from typing import List


class Solution:
    def minimumMoves(self, grid: List[List[int]]) -> int:
        n = len(grid)
        # A state is the tail cell (r, c) and the orientation:
        # 0 = horizontal (head at (r, c + 1)), 1 = vertical (head at (r + 1, c)).
        start, target = (0, 0, 0), (n - 1, n - 2, 0)
        seen = {start}
        queue = deque([start])
        moves = 0
        while queue:
            for _ in range(len(queue)):
                r, c, o = queue.popleft()
                if (r, c, o) == target:
                    return moves
                nxt = []
                if o == 0:
                    if c + 2 < n and grid[r][c + 2] == 0:
                        nxt.append((r, c + 1, 0))  # slide right
                    if r + 1 < n and grid[r + 1][c] == 0 and grid[r + 1][c + 1] == 0:
                        nxt.append((r + 1, c, 0))  # slide down
                        nxt.append((r, c, 1))  # rotate clockwise
                else:
                    if r + 2 < n and grid[r + 2][c] == 0:
                        nxt.append((r + 1, c, 1))  # slide down
                    if c + 1 < n and grid[r][c + 1] == 0 and grid[r + 1][c + 1] == 0:
                        nxt.append((r, c + 1, 1))  # slide right
                        nxt.append((r, c, 0))  # rotate counterclockwise
                for s in nxt:
                    if s not in seen:
                        seen.add(s)
                        queue.append(s)
            moves += 1
        return -1
