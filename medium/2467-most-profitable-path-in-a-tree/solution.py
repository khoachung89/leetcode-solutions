from collections import deque
from typing import List


class Solution:
    def mostProfitablePath(self, edges: List[List[int]], bob: int, amount: List[int]) -> int:
        n = len(amount)
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)

        # BFS from the root: parent and depth (= the second Alice reaches the node).
        parent = [-1] * n
        depth = [0] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        queue = deque([0])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    depth[v] = depth[u] + 1
                    order.append(v)
                    queue.append(v)

        # Bob walks straight up to the root; record when he reaches each node.
        INF = n + 1
        bob_time = [INF] * n
        node, t = bob, 0
        while node != -1:
            bob_time[node] = t
            node = parent[node]
            t += 1

        # Alice's income at each node, in BFS order so the parent is done first.
        income = [0] * n
        best = float("-inf")
        for u in order:
            if depth[u] < bob_time[u]:
                gain = amount[u]  # Alice arrives first
            elif depth[u] == bob_time[u]:
                gain = amount[u] // 2  # same second: split (amounts are even)
            else:
                gain = 0  # Bob already opened the gate
            income[u] = gain + (income[parent[u]] if u != 0 else 0)
            if u != 0 and len(adj[u]) == 1:  # a leaf
                best = max(best, income[u])
        return best
