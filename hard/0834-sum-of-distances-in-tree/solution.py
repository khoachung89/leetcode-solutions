from typing import List


class Solution:
    def sumOfDistancesInTree(self, n: int, edges: List[List[int]]) -> List[int]:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # Iterative DFS from node 0: order lists every node after its parent.
        parent = [-1] * n
        order = []
        seen = [False] * n
        stack = [0]
        seen[0] = True
        while stack:
            u = stack.pop()
            order.append(u)
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    stack.append(v)
        # Pass 1 (children before parents): subtree sizes and the answer for root 0.
        size = [1] * n
        down = [0] * n  # sum of distances from u to the nodes in its subtree
        for u in reversed(order):
            p = parent[u]
            if p != -1:
                size[p] += size[u]
                down[p] += down[u] + size[u]
        # Pass 2 (parents before children): move the root across each edge.
        ans = [0] * n
        ans[0] = down[0]
        for u in order:
            p = parent[u]
            if p != -1:
                # size[u] nodes get 1 closer, the other n - size[u] get 1 farther.
                ans[u] = ans[p] - size[u] + (n - size[u])
        return ans
