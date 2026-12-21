from typing import List


class Solution:
    def maximumScoreAfterOperations(self, edges: List[List[int]], values: List[int]) -> int:
        n = len(values)
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        # BFS order from the root, so children come after their parent.
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        for u in order:
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    order.append(v)
        # keep[u] = smallest total value left untaken in u's subtree
        # so that every root-to-leaf path through u keeps a non-zero value.
        child_keep = [0] * n
        has_child = [False] * n
        keep = [0] * n
        for u in reversed(order):
            keep[u] = min(values[u], child_keep[u]) if has_child[u] else values[u]
            p = parent[u]
            if p >= 0:
                has_child[p] = True
                child_keep[p] += keep[u]
        return sum(values) - keep[0]
