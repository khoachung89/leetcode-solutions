from typing import List


class Solution:
    def findMedian(self, n: int, edges: List[List[int]], queries: List[List[int]]) -> List[int]:
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))

        # root the tree at 0: parent, node depth and weighted depth (distance from the root)
        parent = [0] * n
        depth = [0] * n
        dist = [0] * n
        seen = [False] * n
        seen[0] = True
        stack = [0]
        while stack:
            u = stack.pop()
            for v, w in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    depth[v] = depth[u] + 1
                    dist[v] = dist[u] + w
                    stack.append(v)

        # binary lifting table: up[j][v] is the 2^j-th ancestor of v (the root points to itself)
        LOG = max(1, n.bit_length())
        up = [parent]
        for _ in range(1, LOG):
            prev = up[-1]
            up.append([prev[prev[v]] for v in range(n)])

        def lca(a: int, b: int) -> int:
            if depth[a] < depth[b]:
                a, b = b, a
            diff = depth[a] - depth[b]
            j = 0
            while diff:
                if diff & 1:
                    a = up[j][a]
                diff >>= 1
                j += 1
            if a == b:
                return a
            for j in range(LOG - 1, -1, -1):
                if up[j][a] != up[j][b]:
                    a = up[j][a]
                    b = up[j][b]
            return parent[a]

        ans = []
        for u, v in queries:
            if u == v:
                ans.append(u)
                continue
            c = lca(u, v)
            total = dist[u] + dist[v] - 2 * dist[c]
            if 2 * (dist[u] - dist[c]) >= total:
                # the median lies on the way up from u to c: climb while still below half
                cur = u
                for j in range(LOG - 1, -1, -1):
                    nxt = up[j][cur]
                    if depth[nxt] >= depth[c] and 2 * (dist[u] - dist[nxt]) < total:
                        cur = nxt
                ans.append(parent[cur])
            else:
                # the median lies on the way down from c to v: climb from v while still at or above half
                du = dist[u] - dist[c]
                cur = v
                for j in range(LOG - 1, -1, -1):
                    nxt = up[j][cur]
                    if depth[nxt] > depth[c] and 2 * (du + dist[nxt] - dist[c]) >= total:
                        cur = nxt
                ans.append(cur)
        return ans
