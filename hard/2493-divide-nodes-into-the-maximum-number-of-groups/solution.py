from collections import deque
from typing import List


class Solution:
    def magnificentSets(self, n: int, edges: List[List[int]]) -> int:
        adj = [[] for _ in range(n + 1)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)

        # label components
        comp = [0] * (n + 1)
        comps = 0
        for s in range(1, n + 1):
            if comp[s]:
                continue
            comps += 1
            comp[s] = comps
            stack = [s]
            while stack:
                u = stack.pop()
                for v in adj[u]:
                    if not comp[v]:
                        comp[v] = comps
                        stack.append(v)

        best = [0] * (comps + 1)
        for s in range(1, n + 1):
            # BFS from s; the number of levels is the group count when s is in group 1
            dist = [-1] * (n + 1)
            dist[s] = 0
            q = deque([s])
            levels = 1
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if dist[v] == -1:
                        dist[v] = dist[u] + 1
                        levels = dist[v] + 1
                        q.append(v)
                    elif dist[v] == dist[u]:
                        return -1  # odd cycle: not bipartite
            best[comp[s]] = max(best[comp[s]], levels)
        return sum(best)
