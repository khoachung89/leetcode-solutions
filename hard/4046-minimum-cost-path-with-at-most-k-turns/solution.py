from typing import List

INF = float("inf")


class Solution:
    def minCost(self, grid: List[List[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        if m == 1 and n == 1:
            return grid[0][0]
        cells = m * n
        flat = [v for row in grid for v in row]
        dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
        # arrive[d][c] = cheapest cost to stand on c after a move in direction d
        arrive = [[INF] * cells for _ in range(4)]
        ready = [[INF] * cells for _ in range(4)]  # ready[d][c] = cheapest cost to leave c in direction d
        for d in range(4):
            ready[d][0] = flat[0]
        for layer in range(k + 1):
            if layer > 0:
                # one more turn: leave c in any direction other than the one we arrived with
                a0, a1, a2, a3 = arrive
                ready = [
                    list(map(min, a1, a2, a3)),
                    list(map(min, a0, a2, a3)),
                    list(map(min, a0, a1, a3)),
                    list(map(min, a0, a1, a2)),
                ]
            for d, (dr, dc) in enumerate(dirs):
                arr, rd = arrive[d], ready[d]
                # sweep straight lines in direction d
                rows = range(m) if dr >= 0 else range(m - 1, -1, -1)
                cols = range(n) if dc >= 0 else range(n - 1, -1, -1)
                if dr == 0:
                    for i in rows:
                        run = INF
                        for j in cols:
                            c = i * n + j
                            if run < INF and run + flat[c] < arr[c]:
                                arr[c] = run + flat[c]
                            run = min(arr[c], rd[c])
                else:
                    for j in cols:
                        run = INF
                        for i in rows:
                            c = i * n + j
                            if run < INF and run + flat[c] < arr[c]:
                                arr[c] = run + flat[c]
                            run = min(arr[c], rd[c])
        t = cells - 1
        best = min(arrive[d][t] for d in range(4))
        return -1 if best == INF else best
