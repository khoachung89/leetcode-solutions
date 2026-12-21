from typing import List


class Solution:
    def minimumFlips(self, n: int, edges: List[List[int]], start: str, target: str) -> List[int]:
        need = [int(start[i] != target[i]) for i in range(n)]  # node must flip an odd number of times
        if sum(need) % 2:
            return [-1]  # every toggle flips two nodes, so the parity can never change
        adj = [[] for _ in range(n)]
        for i, (a, b) in enumerate(edges):
            adj[a].append((b, i))
            adj[b].append((a, i))
        parent = [-1] * n
        parent_edge = [-1] * n
        order = [0]  # DFS preorder from node 0
        visited = [False] * n
        visited[0] = True
        stack = [0]
        while stack:
            u = stack.pop()
            for v, i in adj[u]:
                if not visited[v]:
                    visited[v] = True
                    parent[v] = u
                    parent_edge[v] = i
                    order.append(v)
                    stack.append(v)
        chosen = []
        for u in reversed(order):  # children before parents
            if u != 0 and need[u]:
                chosen.append(parent_edge[u])  # only the edge to the parent can still fix u
                need[parent[u]] ^= 1
        chosen.sort()
        return chosen
