from collections import deque
from typing import List


class Solution:
    def checkIfPrerequisite(
        self, numCourses: int, prerequisites: List[List[int]], queries: List[List[int]]
    ) -> List[bool]:
        n = numCourses
        adj = [[] for _ in range(n)]
        indeg = [0] * n
        for a, b in prerequisites:
            adj[a].append(b)
            indeg[b] += 1
        # pre[v][u] is True when u is a (direct or indirect) prerequisite of v.
        pre = [[False] * n for _ in range(n)]
        queue = deque(u for u in range(n) if indeg[u] == 0)
        while queue:
            u = queue.popleft()  # every prerequisite of u is already known
            for v in adj[u]:
                pre[v][u] = True
                row_u, row_v = pre[u], pre[v]
                for w in range(n):
                    if row_u[w]:
                        row_v[w] = True  # u's prerequisites are v's too
                indeg[v] -= 1
                if indeg[v] == 0:
                    queue.append(v)
        return [pre[v][u] for u, v in queries]
