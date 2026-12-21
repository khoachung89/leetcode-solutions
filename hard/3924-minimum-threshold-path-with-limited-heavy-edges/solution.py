from collections import deque
from typing import List


class Solution:
    def minimumThreshold(self, n: int, edges: List[List[int]], source: int, target: int, k: int) -> int:
        if source == target:
            return 0
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))

        def heavy_needed(threshold: int) -> int:
            # 0-1 BFS: light edges cost 0, heavy edges cost 1
            inf = float("inf")
            dist = [inf] * n
            dist[source] = 0
            dq = deque([source])
            while dq:
                u = dq.popleft()
                d = dist[u]
                for v, w in adj[u]:
                    nd = d + (1 if w > threshold else 0)
                    if nd < dist[v]:
                        dist[v] = nd
                        if w > threshold:
                            dq.append(v)
                        else:
                            dq.appendleft(v)
            return dist[target]

        cands = sorted({0} | {w for _, _, w in edges})
        if heavy_needed(cands[-1]) > k:  # target unreachable
            return -1
        lo, hi = 0, len(cands) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if heavy_needed(cands[mid]) <= k:
                hi = mid
            else:
                lo = mid + 1
        return cands[lo]
