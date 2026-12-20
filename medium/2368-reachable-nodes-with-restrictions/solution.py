from collections import deque
from typing import List


class Solution:
    def reachableNodes(self, n: int, edges: List[List[int]], restricted: List[int]) -> int:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        blocked = [False] * n  # restricted or already visited
        for r in restricted:
            blocked[r] = True
        blocked[0] = True
        queue = deque([0])
        count = 0
        while queue:
            u = queue.popleft()
            count += 1
            for v in adj[u]:
                if not blocked[v]:
                    blocked[v] = True
                    queue.append(v)
        return count
