from collections import deque
from typing import List


class Solution:
    def possibleBipartition(self, n: int, dislikes: List[List[int]]) -> bool:
        adj = [[] for _ in range(n + 1)]
        for a, b in dislikes:
            adj[a].append(b)
            adj[b].append(a)
        color = [0] * (n + 1)  # 0 = not placed yet, 1 / -1 = the two groups
        for start in range(1, n + 1):
            if color[start]:
                continue
            color[start] = 1
            queue = deque([start])
            while queue:
                u = queue.popleft()
                for v in adj[u]:
                    if color[v] == color[u]:
                        return False  # two people who dislike each other in one group
                    if color[v] == 0:
                        color[v] = -color[u]
                        queue.append(v)
        return True
