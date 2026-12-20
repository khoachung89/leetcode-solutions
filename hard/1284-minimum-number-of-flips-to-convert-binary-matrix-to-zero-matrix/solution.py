from collections import deque
from typing import List


class Solution:
    def minFlips(self, mat: List[List[int]]) -> int:
        m, n = len(mat), len(mat[0])
        # Encode the matrix as a bitmask: cell (r, c) is bit r * n + c.
        start = 0
        for r in range(m):
            for c in range(n):
                if mat[r][c]:
                    start |= 1 << (r * n + c)

        # Flipping cell (r, c) XORs the state with a fixed mask: the cell and its neighbours.
        masks = []
        for r in range(m):
            for c in range(n):
                mask = 0
                for dr, dc in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
                    rr, cc = r + dr, c + dc
                    if 0 <= rr < m and 0 <= cc < n:
                        mask |= 1 << (rr * n + cc)
                masks.append(mask)

        # BFS over the 2^(m*n) states; the first time we reach 0 is the fewest flips.
        dist = {start: 0}
        queue = deque([start])
        while queue:
            state = queue.popleft()
            if state == 0:
                return dist[state]
            for mask in masks:
                nxt = state ^ mask
                if nxt not in dist:
                    dist[nxt] = dist[state] + 1
                    queue.append(nxt)
        return -1
