from typing import List


class Solution:
    def minTime(self, n: int, edges: List[List[int]], hasApple: List[bool]) -> int:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # Order the vertices from the root (edges may point either way), remembering parents.
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        for v in order:
            for w in adj[v]:
                if not seen[w]:
                    seen[w] = True
                    parent[w] = v
                    order.append(w)
        # need[v]: the subtree of v holds an apple, so the edge above v is walked twice.
        need = list(hasApple)
        total = 0
        for v in reversed(order):
            if v != 0 and need[v]:
                total += 2
                need[parent[v]] = True
        return total
