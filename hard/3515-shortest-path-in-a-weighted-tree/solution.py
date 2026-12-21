from typing import List


class Solution:
    def treeQueries(self, n: int, edges: List[List[int]], queries: List[List[int]]) -> List[int]:
        adj = [[] for _ in range(n + 1)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))

        # iterative DFS from the root: Euler entry/exit times and parents
        tin = [0] * (n + 1)
        tout = [0] * (n + 1)
        parent = [0] * (n + 1)
        weight = [0] * (n + 1)  # weight of the edge from a node up to its parent
        timer = 0
        stack = [(1, 0, False)]
        while stack:
            u, p, done = stack.pop()
            if done:
                tout[u] = timer
                continue
            timer += 1
            tin[u] = timer
            parent[u] = p
            stack.append((u, p, True))
            for v, w in adj[u]:
                if v != p:
                    weight[v] = w
                    stack.append((v, u, False))

        # Fenwick tree over Euler positions: range add, point query
        bit = [0] * (n + 2)

        def add(i: int, delta: int) -> None:
            while i <= n:
                bit[i] += delta
                i += i & -i

        def point(i: int) -> int:
            s = 0
            while i > 0:
                s += bit[i]
                i -= i & -i
            return s

        def add_subtree(v: int, delta: int) -> None:
            add(tin[v], delta)
            add(tout[v] + 1, -delta)

        for v in range(2, n + 1):
            add_subtree(v, weight[v])  # every node below v pays this edge

        answer = []
        for q in queries:
            if q[0] == 1:
                u, v, w = q[1], q[2], q[3]
                child = v if parent[v] == u else u
                add_subtree(child, w - weight[child])
                weight[child] = w
            else:
                answer.append(point(tin[q[1]]))
        return answer
