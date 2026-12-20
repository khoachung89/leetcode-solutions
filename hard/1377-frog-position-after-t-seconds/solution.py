from collections import deque
from typing import List


class Solution:
    def frogPosition(self, n: int, edges: List[List[int]], t: int, target: int) -> float:
        adj = [[] for _ in range(n + 1)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # BFS from vertex 1 records each vertex's depth and the probability of reaching it.
        prob = [0.0] * (n + 1)
        depth = [-1] * (n + 1)
        prob[1] = 1.0
        depth[1] = 0
        queue = deque([1])
        while queue:
            u = queue.popleft()
            kids = [v for v in adj[u] if depth[v] == -1]
            for v in kids:
                depth[v] = depth[u] + 1
                prob[v] = prob[u] / len(kids)
                queue.append(v)
        d = depth[target]
        if d > t:
            return 0.0
        if d == t:
            return prob[target]
        # Arrived early: the frog stays only if it has nowhere new to jump.
        has_child = any(depth[v] > d for v in adj[target])
        return 0.0 if has_child else prob[target]
