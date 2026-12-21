from typing import List


class Solution:
    def minimumWeight(self, edges: List[List[int]], queries: List[List[int]]) -> List[int]:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))
        LOG = max(1, n.bit_length())
        up = [[0] * n for _ in range(LOG)]
        depth = [0] * n
        dist = [0] * n  # weighted distance from root 0
        seen = [False] * n
        seen[0] = True
        stack = [0]
        while stack:  # iterative DFS from the root
            u = stack.pop()
            for v, w in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    up[0][v] = u
                    depth[v] = depth[u] + 1
                    dist[v] = dist[u] + w
                    stack.append(v)
        for k in range(1, LOG):
            prev, cur = up[k - 1], up[k]
            for v in range(n):
                cur[v] = prev[prev[v]]

        def lca(a: int, b: int) -> int:
            if depth[a] < depth[b]:
                a, b = b, a
            diff = depth[a] - depth[b]
            k = 0
            while diff:
                if diff & 1:
                    a = up[k][a]
                diff >>= 1
                k += 1
            if a == b:
                return a
            for k in range(LOG - 1, -1, -1):
                if up[k][a] != up[k][b]:
                    a, b = up[k][a], up[k][b]
            return up[0][a]

        def d(a: int, b: int) -> int:
            return dist[a] + dist[b] - 2 * dist[lca(a, b)]

        # The three pairwise paths cover every edge of the connecting subtree exactly twice.
        return [(d(a, b) + d(a, c) + d(b, c)) // 2 for a, b, c in queries]
