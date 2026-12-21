from typing import List


class Solution:
    def minEdgeReversals(self, n: int, edges: List[List[int]]) -> List[int]:
        # adj[u] holds (v, w): w = 0 if the edge already points u -> v, 1 if it must be reversed.
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append((v, 0))
            adj[v].append((u, 1))

        # Pass 1: reversals needed with node 0 as the root, plus a BFS order.
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        base = 0
        for u in order:
            for v, w in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    base += w
                    order.append(v)

        # Pass 2: move the root across one edge at a time (rerooting).
        ans = [0] * n
        ans[0] = base
        for u in order:
            for v, w in adj[u]:
                if parent[v] == u:
                    # Edge u -> v costs w from u's side and 1 - w from v's side.
                    ans[v] = ans[u] + (1 if w == 0 else -1)
        return ans
