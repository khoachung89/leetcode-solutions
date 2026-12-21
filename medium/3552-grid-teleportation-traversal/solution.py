from collections import deque
from typing import List


class Solution:
    def minMoves(self, matrix: List[str]) -> int:
        m, n = len(matrix), len(matrix[0])
        portals = {}  # letter -> list of cells
        for r in range(m):
            for c in range(n):
                ch = matrix[r][c]
                if ch.isupper():
                    portals.setdefault(ch, []).append((r, c))
        INF = float("inf")
        dist = [[INF] * n for _ in range(m)]
        dist[0][0] = 0
        dq = deque([(0, 0)])
        used = set()
        while dq:
            r, c = dq.popleft()
            d = dist[r][c]
            if r == m - 1 and c == n - 1:
                return d
            ch = matrix[r][c]
            # Teleport for free: same distance, so these cells go to the front.
            if ch.isupper() and ch not in used:
                used.add(ch)
                for pr, pc in portals[ch]:
                    if dist[pr][pc] > d:
                        dist[pr][pc] = d
                        dq.appendleft((pr, pc))
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and matrix[nr][nc] != "#" and dist[nr][nc] > d + 1:
                    dist[nr][nc] = d + 1
                    dq.append((nr, nc))
        return -1
