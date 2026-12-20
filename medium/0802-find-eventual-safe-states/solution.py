from collections import deque
from typing import List


class Solution:
    def eventualSafeNodes(self, graph: List[List[int]]) -> List[int]:
        n = len(graph)
        out_deg = [len(edges) for edges in graph]
        preds = [[] for _ in range(n)]  # reversed edges
        for u, edges in enumerate(graph):
            for v in edges:
                preds[v].append(u)
        # Peel terminal nodes off like a topological sort on the reversed graph.
        queue = deque(u for u in range(n) if out_deg[u] == 0)
        safe = [False] * n
        while queue:
            v = queue.popleft()
            safe[v] = True
            for u in preds[v]:
                out_deg[u] -= 1
                if out_deg[u] == 0:  # every edge of u leads to a safe node
                    queue.append(u)
        return [u for u in range(n) if safe[u]]
