from collections import deque
from typing import List


class Solution:
    def maxTargetNodes(self, edges1: List[List[int]], edges2: List[List[int]], k: int) -> List[int]:
        def within(edges, limit):
            n = len(edges) + 1
            adj = [[] for _ in range(n)]
            for a, b in edges:
                adj[a].append(b)
                adj[b].append(a)
            res = [0] * n
            if limit < 0:
                return res
            for s in range(n):
                dist = [-1] * n
                dist[s] = 0
                q = deque([s])
                cnt = 0
                while q:
                    u = q.popleft()
                    cnt += 1
                    if dist[u] == limit:
                        continue
                    for v in adj[u]:
                        if dist[v] < 0:
                            dist[v] = dist[u] + 1
                            q.append(v)
                res[s] = cnt
            return res

        first = within(edges1, k)
        best2 = max(within(edges2, k - 1))
        return [c + best2 for c in first]
