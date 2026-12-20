from typing import List, Optional

from structures import ListNode


class Solution:
    def spiralMatrix(self, m: int, n: int, head: Optional[ListNode]) -> List[List[int]]:
        grid = [[-1] * n for _ in range(m)]
        dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]  # right, down, left, up
        r = c = d = 0
        node = head
        while node:
            grid[r][c] = node.val
            node = node.next
            nr, nc = r + dirs[d][0], c + dirs[d][1]
            if not (0 <= nr < m and 0 <= nc < n and grid[nr][nc] == -1):
                d = (d + 1) % 4  # wall or filled cell ahead: turn clockwise
                nr, nc = r + dirs[d][0], c + dirs[d][1]
            r, c = nr, nc
        return grid
