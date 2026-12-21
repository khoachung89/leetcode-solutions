from collections import deque
from typing import List

MOVES = ((1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2))


class Solution:
    def maxMoves(self, kx: int, ky: int, positions: List[List[int]]) -> int:
        n = len(positions)
        points = [tuple(p) for p in positions] + [(kx, ky)]  # index n is the knight's start

        # knight distances between every pair of points, one BFS per point
        dist = [[0] * (n + 1) for _ in range(n + 1)]
        for s, (sx, sy) in enumerate(points):
            d = [[-1] * 50 for _ in range(50)]
            d[sx][sy] = 0
            q = deque([(sx, sy)])
            while q:
                x, y = q.popleft()
                for dx, dy in MOVES:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < 50 and 0 <= ny < 50 and d[nx][ny] < 0:
                        d[nx][ny] = d[x][y] + 1
                        q.append((nx, ny))
            for t, (tx, ty) in enumerate(points):
                dist[s][t] = d[tx][ty]

        # dp[mask][i]: total moves still to come when the pawns in mask remain
        # and the knight stands on point i; Alice moves when an even number were taken
        full = (1 << n) - 1
        dp = [[0] * (n + 1) for _ in range(1 << n)]
        for mask in range(1, full + 1):
            alice = (n - bin(mask).count("1")) % 2 == 0
            bits = [j for j in range(n) if mask >> j & 1]
            row = dp[mask]
            for i in range(n + 1):
                if i < n and mask >> i & 1:
                    continue  # the knight cannot stand on a pawn that is still alive
                di = dist[i]
                if alice:
                    best = 0
                    for j in bits:
                        v = di[j] + dp[mask ^ (1 << j)][j]
                        if v > best:
                            best = v
                else:
                    best = float("inf")
                    for j in bits:
                        v = di[j] + dp[mask ^ (1 << j)][j]
                        if v < best:
                            best = v
                row[i] = best
        return dp[full][n]
