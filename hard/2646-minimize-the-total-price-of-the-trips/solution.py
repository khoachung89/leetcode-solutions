from typing import List


class Solution:
    def minimumTotalPrice(self, n: int, edges: List[List[int]], price: List[int], trips: List[List[int]]) -> int:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)

        # 1) How many times each node is used over all trips.
        count = [0] * n
        for start, end in trips:
            parent = [-1] * n
            parent[start] = start
            stack = [start]
            while stack:  # DFS from start until the whole tree has a parent pointer
                u = stack.pop()
                for v in adj[u]:
                    if parent[v] == -1:
                        parent[v] = u
                        stack.append(v)
            node = end
            while True:  # walk the unique path back from end to start
                count[node] += 1
                if node == start:
                    break
                node = parent[node]

        # 2) Tree DP rooted at 0: full[u] / half[u] = cheapest cost of u's subtree
        #    when u keeps its price / u is halved (then no child may be halved).
        order, par = [0], [-1] * n
        par[0] = 0
        for u in order:  # BFS order: parents before children
            for v in adj[u]:
                if par[v] == -1:
                    par[v] = u
                    order.append(v)
        full = [count[u] * price[u] for u in range(n)]
        half = [count[u] * price[u] // 2 for u in range(n)]
        for u in reversed(order):
            if u == 0:
                continue
            p = par[u]
            full[p] += min(full[u], half[u])
            half[p] += full[u]
        return min(full[0], half[0])
