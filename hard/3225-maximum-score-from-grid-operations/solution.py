from typing import List


class Solution:
    def maximumScore(self, grid: List[List[int]]) -> int:
        n = len(grid)
        NEG = -(10 ** 18)
        # g[p][a]: best score of the columns already closed, when the previous
        # column has black height p and the current column has black height a
        g = [[NEG] * (n + 1) for _ in range(n + 1)]
        g[0] = [0] * (n + 1)  # no column before column 0: height 0
        for j in range(n):
            pre = [0] * (n + 1)
            for r in range(n):
                pre[r + 1] = pre[r] + grid[r][j]
            ng = [[NEG] * (n + 1) for _ in range(n + 1)]
            for a in range(n + 1):
                # column j has height a; it scores rows a .. max(p, b) - 1
                pm = [NEG] * (n + 1)  # max over p <= b of g[p][a]
                best = NEG
                for p in range(n + 1):
                    best = max(best, g[p][a])
                    pm[p] = best
                sm = [NEG] * (n + 2)  # max over p >= q of g[p][a] + score(a, p)
                for p in range(n, -1, -1):
                    sm[p] = max(sm[p + 1], g[p][a] + max(0, pre[p] - pre[a]))
                row = ng[a]
                for b in range(n + 1):
                    row[b] = max(pm[b] + max(0, pre[b] - pre[a]), sm[b + 1])
            g = ng
        # no column after the last one: its right neighbour has height 0
        return max(g[a][0] for a in range(n + 1))
