from typing import List


class Solution:
    def minOperationsQueries(self, n: int, edges: List[List[int]], queries: List[List[int]]) -> List[int]:
        W = 27  # weights are 1..26
        LOG = max(1, n.bit_length())
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))
        # cnt[v][w]: edges of weight w on the path root -> v
        cnt = [[0] * W for _ in range(n)]
        depth = [0] * n
        up = [[0] * n for _ in range(LOG)]
        seen = [False] * n
        seen[0] = True
        stack = [0]
        while stack:  # iterative DFS from root 0
            u = stack.pop()
            for v, w in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    depth[v] = depth[u] + 1
                    up[0][v] = u
                    row = cnt[u][:]
                    row[w] += 1
                    cnt[v] = row
                    stack.append(v)
        for j in range(1, LOG):
            prev, cur = up[j - 1], up[j]
            for v in range(n):
                cur[v] = prev[prev[v]]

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
                    a, b = up[j][a], up[j][b]
            return up[0][a]

        ans = []
        for a, b in queries:
            c = lca(a, b)
            length = depth[a] + depth[b] - 2 * depth[c]
            best = 0
            ca, cb, cc = cnt[a], cnt[b], cnt[c]
            for w in range(1, W):
                best = max(best, ca[w] + cb[w] - 2 * cc[w])
            ans.append(length - best)
        return ans
