from typing import List

MAX_HALVINGS = 14  # coins <= 10^4 < 2^14, so 14 halvings make every value 0


class Solution:
    def maximumPoints(self, edges: List[List[int]], coins: List[int], k: int) -> int:
        n = len(coins)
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
        S = MAX_HALVINGS + 1
        # childSum[u][j] = sum of best[c][j] over the children c of u.
        child_sum = [[0] * S for _ in range(n)]
        best = [None] * n
        for u in reversed(order):
            cs = child_sum[u]
            row = [0] * S
            for j in range(S):
                nj = min(j + 1, MAX_HALVINGS)
                keep = (coins[u] >> j) - k + cs[j]  # first way: lose k
                halve = (coins[u] >> (j + 1)) + cs[nj]  # second way: halve the subtree
                row[j] = max(keep, halve)
            best[u] = row
            p = parent[u]
            if p >= 0:
                ps = child_sum[p]
                for j in range(S):
                    ps[j] += row[j]
        return best[0][0]
