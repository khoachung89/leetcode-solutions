from collections import deque
from typing import List


class Solution:
    def shortestPathLength(self, graph: List[List[int]]) -> int:
        n = len(graph)
        full = (1 << n) - 1
        if n == 1:
            return 0
        # state = (current node, set of visited nodes as a bitmask); start from every node at once
        seen = [[False] * (1 << n) for _ in range(n)]
        queue = deque()
        for v in range(n):
            seen[v][1 << v] = True
            queue.append((v, 1 << v))
        steps = 0
        while queue:
            steps += 1
            for _ in range(len(queue)):
                node, mask = queue.popleft()
                for nxt in graph[node]:
                    nmask = mask | (1 << nxt)
                    if nmask == full:
                        return steps
                    if not seen[nxt][nmask]:
                        seen[nxt][nmask] = True
                        queue.append((nxt, nmask))
        return -1  # unreachable for a connected graph
