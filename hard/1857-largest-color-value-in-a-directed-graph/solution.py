from collections import deque
from typing import List


class Solution:
    def largestPathValue(self, colors: str, edges: List[List[int]]) -> int:
        n = len(colors)
        adj = [[] for _ in range(n)]
        indeg = [0] * n
        for u, v in edges:
            adj[u].append(v)
            indeg[v] += 1
        # best[u][c]: most nodes of color c on a path that ends at u
        best = [[0] * 26 for _ in range(n)]
        queue = deque(u for u in range(n) if indeg[u] == 0)
        seen = answer = 0
        while queue:
            u = queue.popleft()
            seen += 1
            c = ord(colors[u]) - 97
            best[u][c] += 1  # count u itself; every parent is already done
            answer = max(answer, best[u][c])
            for v in adj[u]:
                bv, bu = best[v], best[u]
                for k in range(26):
                    if bu[k] > bv[k]:
                        bv[k] = bu[k]
                indeg[v] -= 1
                if indeg[v] == 0:
                    queue.append(v)
        return answer if seen == n else -1  # unseen nodes lie on or behind a cycle
