from typing import List


class Solution:
    def palindromePath(self, n: int, edges: List[List[int]], s: str, queries: List[str]) -> List[bool]:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        LOG = max(1, n.bit_length())
        up = [[0] * n for _ in range(LOG)]
        depth = [0] * n
        tin = [0] * n
        tout = [0] * n
        # iterative DFS from root 0: parent, depth, Euler entry/exit times
        timer = 0
        stack = [(0, 0, False)]
        while stack:
            u, p, done = stack.pop()
            if done:
                tout[u] = timer - 1
                continue
            up[0][u] = p
            tin[u] = timer
            timer += 1
            stack.append((u, p, True))
            for v in adj[u]:
                if v != p:
                    depth[v] = depth[u] + 1
                    stack.append((v, u, False))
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

        # Fenwick tree over Euler positions storing XOR differences:
        # point query at tin[x] = XOR of masks on the root -> x path.
        fw = [0] * (n + 2)

        def add(i: int, val: int) -> None:
            i += 1
            while i <= n + 1:
                fw[i] ^= val
                i += i & -i

        def query(i: int) -> int:
            i += 1
            r = 0
            while i > 0:
                r ^= fw[i]
                i -= i & -i
            return r

        chars = list(s)

        def toggle_subtree(u: int, mask: int) -> None:
            add(tin[u], mask)
            add(tout[u] + 1, mask)

        for u in range(n):
            toggle_subtree(u, 1 << (ord(chars[u]) - 97))

        ans = []
        for q in queries:
            parts = q.split()
            if parts[0] == "update":
                u, c = int(parts[1]), parts[2]
                if chars[u] != c:
                    toggle_subtree(u, (1 << (ord(chars[u]) - 97)) ^ (1 << (ord(c) - 97)))
                    chars[u] = c
            else:
                u, v = int(parts[1]), int(parts[2])
                w = lca(u, v)
                mask = query(tin[u]) ^ query(tin[v]) ^ (1 << (ord(chars[w]) - 97))
                ans.append(mask & (mask - 1) == 0)
        return ans
