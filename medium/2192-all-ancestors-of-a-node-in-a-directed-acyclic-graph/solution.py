from typing import List


class Solution:
    def getAncestors(self, n: int, edges: List[List[int]]) -> List[List[int]]:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
        result = [[] for _ in range(n)]
        # Start a search from each node in increasing order: every node it reaches
        # gets the start node as an ancestor, so each list comes out sorted.
        for src in range(n):
            seen = [False] * n
            seen[src] = True
            stack = [src]
            while stack:
                u = stack.pop()
                for v in adj[u]:
                    if not seen[v]:
                        seen[v] = True
                        result[v].append(src)
                        stack.append(v)
        return result
