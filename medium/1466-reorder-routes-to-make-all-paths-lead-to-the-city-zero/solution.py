from collections import deque
from typing import List


class Solution:
    def minReorder(self, n: int, connections: List[List[int]]) -> int:
        # Store each road in both directions; the flag is 1 when the stored direction is the road's own.
        adj = [[] for _ in range(n)]
        for a, b in connections:
            adj[a].append((b, 1))  # a -> b exists: walking away from 0 along it means it must be flipped
            adj[b].append((a, 0))
        seen = [False] * n
        seen[0] = True
        queue = deque([0])
        flips = 0
        while queue:
            u = queue.popleft()
            for v, away in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    flips += away
                    queue.append(v)
        return flips
