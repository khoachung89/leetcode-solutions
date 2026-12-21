from typing import List


class Solution:
    def constructGridLayout(self, n: int, edges: List[List[int]]) -> List[List[int]]:
        graph = [[] for _ in range(n)]
        for a, b in edges:
            graph[a].append(b)
            graph[b].append(a)
        deg = [len(g) for g in graph]
        # A node of smallest degree is a corner (or an end of a path).
        start = min(range(n), key=lambda v: deg[v])
        seen = [False] * n
        seen[start] = True
        row = [start]
        if deg[start] == 1:
            # The grid is a single path: walk it.
            while len(row) < n:
                nxt = next(v for v in graph[row[-1]] if not seen[v])
                seen[nxt] = True
                row.append(nxt)
            return [row]
        # First row: follow the border from this corner to the next corner,
        # always stepping to the unvisited neighbour of smallest degree.
        while len(row) == 1 or deg[row[-1]] != deg[start]:
            nxt = min((v for v in graph[row[-1]] if not seen[v]), key=lambda v: deg[v])
            seen[nxt] = True
            row.append(nxt)
        grid = [row]
        # Every later row: each node's only unvisited neighbour is the one below it.
        for _ in range(n // len(row) - 1):
            below = []
            for u in grid[-1]:
                v = next(w for w in graph[u] if not seen[w])
                seen[v] = True
                below.append(v)
            grid.append(below)
        return grid
