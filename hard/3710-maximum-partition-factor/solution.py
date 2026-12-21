from typing import List


class Solution:
    def maxPartitionFactor(self, points: List[List[int]]) -> int:
        n = len(points)
        if n == 2:
            return 0  # two single-point groups have no pair inside a group
        dist = [[abs(p[0] - q[0]) + abs(p[1] - q[1]) for q in points] for p in points]
        cands = sorted({dist[i][j] for i in range(n) for j in range(i + 1, n)})

        def bipartite(d: int) -> bool:
            # can the points be 2-coloured so that every pair closer than d gets different colours?
            color = [-1] * n
            for s in range(n):
                if color[s] != -1:
                    continue
                color[s] = 0
                stack = [s]
                while stack:
                    u = stack.pop()
                    row = dist[u]
                    for v in range(n):
                        if v != u and row[v] < d:
                            if color[v] == -1:
                                color[v] = color[u] ^ 1
                                stack.append(v)
                            elif color[v] == color[u]:
                                return False
            return True

        lo, hi = 0, len(cands) - 1  # cands[0] is always feasible (no edges)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if bipartite(cands[mid]):
                lo = mid
            else:
                hi = mid - 1
        return cands[lo]
